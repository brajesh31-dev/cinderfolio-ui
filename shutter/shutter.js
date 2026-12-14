const clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
const smooth=x=>{const q=clamp(x);return q*q*(3-2*q)};
const spring=x=>smooth(x)+.043*Math.sin(Math.PI*clamp((x-.69)/.31));
const aperture="M 122 49 H 597 L 634 85 V 273 L 596 309 H 123 L 86 273 V 85 Z";

class CinderControl extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:"open"}).innerHTML=`<style>
   :host{display:block;color:#f7e4cb;font:500 1rem/1.45 system-ui,sans-serif}
   article{overflow:hidden;background:#181923;border:1px solid #63545f;border-radius:13px}
   canvas{display:block;width:100%;height:auto;aspect-ratio:2/1;background:#1f1924}
   .details{padding:1rem 1.15rem;background:linear-gradient(133deg,#282130,#191a25)}
   h2{font:600 1.42rem/1.1 Georgia,serif;margin:0}p{color:#d5c2c3;margin:.45rem 0 .85rem;font-size:.91rem}
   .bar{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}
   button{min-height:44px;border:1px solid #a47c74;border-radius:6px;background:#382630;color:#ffdebb;padding:.55rem .7rem;font:inherit}
   button:focus-visible{outline:3px solid #ffcc8c;outline-offset:4px}
   output{color:#efd3a7;font-variant-numeric:tabular-nums;font-size:.83rem;letter-spacing:.07em}
  </style><article><canvas width="720" height="360" aria-hidden="true"></canvas><div class="details"><h2>Ink Shutter</h2><p>Slide the lacquer leaves apart to reveal the projection.</p><div class="bar"><button type="button" aria-pressed="false">Open shutters</button><output aria-hidden="true"></output></div></div></article>`;
  this.canvas=this.shadowRoot.querySelector("canvas");
  this.ctx=this.canvas.getContext("2d");
  this.control=this.shadowRoot.querySelector("button");
  this.out=this.shadowRoot.querySelector("output");
  this._value=this.frame=this.latch=this.raf=0;
  this.media=matchMedia("(prefers-reduced-motion: reduce)");
  this.onMedia=()=>this.rest();
  this.control.addEventListener("click",()=>this.setValue(1-this.value,true));
 }
 connectedCallback(){this.media.addEventListener("change",this.onMedia);this.sync();this.rest()}
 disconnectedCallback(){this.media.removeEventListener("change",this.onMedia);cancelAnimationFrame(this.raf);this.raf=0}
 get value(){return this._value} set value(v){this.setValue(v)}
 setValue(v,emit=false){
  if(!Number.isFinite(Number(v)))return;
  const next=clamp(Math.round(+v)),prev=this._value;
  this._value=next;
  if(!this.isConnected)return;
  this.sync();
  if(next!==prev){
   if(this.media.matches)this.rest();
   else{
    cancelAnimationFrame(this.raf);
    const from=this.frame,pin=this.latch,start=performance.now(),duration=next?650:560;
    const tick=now=>{
     const p=clamp((now-start)/duration);
     const travel=next?spring((p-.18)/.66):smooth((p-.06)/.72);
     this.frame=from+(next-from)*travel;
     this.latch=next?pin+(1-pin)*smooth(p/.2):(pin+(1-pin)*smooth(p/.1))*(1-smooth((p-.77)/.23));
     if(p>=1){this.rest();return}
     this.draw(p);this.raf=requestAnimationFrame(tick);
    };
    this.raf=requestAnimationFrame(tick);
   }
  }
  if(emit&&prev!==next)this.dispatchEvent(new CustomEvent("cinder-change",{detail:{value:next},bubbles:true,composed:true}));
 }
 sync(){
  this.control.setAttribute("aria-pressed",String(!!this.value));
  this.control.textContent=this.value?"Close shutters":"Open shutters";
  this.out.value=this.value?"OPEN":"CLOSED";
 }
 rest(){cancelAnimationFrame(this.raf);this.raf=0;this.frame=this.latch=this.value;this.draw(1)}
 draw(progress){
  const c=this.ctx;if(!c)return;
  const paint=(d,fill,stroke,w=1)=>{
   const p=new Path2D(d);
   if(fill){c.fillStyle=fill;c.fill(p)}
   if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
  };
  const lin=(x,y,u,v,stops)=>{const g=c.createLinearGradient(x,y,u,v);stops.forEach(([t,s])=>g.addColorStop(t,s));return g};
  const rad=(x,y,r,stops)=>{const g=c.createRadialGradient(x,y,0,x,y,r);stops.forEach(([t,s])=>g.addColorStop(t,s));return g};
  const dot=(x,y,r,fill)=>{c.beginPath();c.arc(x,y,r,0,7);c.fillStyle=fill;c.fill()};
  const v=this.frame,light=smooth((v-.02)/.84);
  c.fillStyle=lin(0,0,720,360,[[0,"#282332"],[.49,"#3b2735"],[1,"#121723"]]);c.fillRect(0,0,720,360);
  paint("M 89 28 H 631 L 658 62 V 301 L 629 334 H 90 L 62 301 V 62 Z","#191920","#645163",2);
  paint(aperture,"#0c1019","#080b13",18);
  c.save();c.clip(new Path2D(aperture));
  c.fillStyle=rad(359,178,283,[[0,"#765267"],[.44,"#3b3455"],[1,"#14192c"]]);c.fillRect(80,45,560,270);
  const orbit=rad(360,175,157,[[0,`rgba(255,220,171,${.42*light})`],[.46,`rgba(244,146,143,${.35*light})`],[1,"#fd927900"]]);
  dot(360,175,157,orbit);
  c.globalAlpha=.17+.83*light;
  dot(360,173,53,lin(322,110,395,230,[[0,"#ffe0a8"],[.64,"#eca897"],[1,"#9f607c"]]));
  // Engraved crane silhouette: asymmetric wing cuts, long beak and split tail.
  paint("M 288 196 Q 305 184 331 169 Q 295 140 275 114 Q 315 127 349 151 Q 370 162 375 160 Q 392 163 410 149 Q 421 137 431 141 L 451 143 L 428 149 Q 425 164 409 177 Q 389 197 364 193 Q 342 200 313 218 L 323 201 L 302 207 L 313 195 Z","#241d32","#ecc6aa80",1.2);
  paint("M 284 118 Q 328 164 363 172 Q 387 177 407 156",null,"#d7a8ab9e");
  for(let j=0;j<8;j++){
   const y=227+j*7,x=128+j*4;
   paint(`M ${x} ${y} Q 358 ${y-10} ${720-x} ${y}`,null,j%2?"#c299be50":"#fac8995e");
  }
  c.globalAlpha=1;
  if(progress<1&&light>0&&this.value){
   c.globalAlpha=Math.sin(Math.PI*progress)*light*.78;
   for(let i=0;i<13;i++){
    const x=245+(i*67)%230,y=128+(i*23)%102-progress*(11+i%7);
    dot(x,y,i%4===0?1.4:.7,"#ffe8b5");
   }
   c.globalAlpha=1;
  }
  for(const side of [0,1]){
   c.save();if(side){c.translate(720,0);c.scale(-1,1)}
   c.translate(-252*v,0);
   const edge="M 72 45 H 333 L 359 69 V 285 L 335 316 H 72 Z";
   paint(edge,lin(82,80,354,288,[[0,"#201c2a"],[.53,"#4f2c3e"],[.8,"#723b46"],[1,"#302230"]]),"#121520",10);
   paint("M 105 65 H 323 L 342 84 V 272 L 321 296 H 105 Z",
    lin(102,100,341,266,[[0,"#333045"],[.46,"#60394a"],[1,"#3d2738"]]),"#af746467",2);
   for(let i=0;i<23;i++){
    const y=78+i*9;
    paint(`M 109 ${y} C 184 ${y-17} 233 ${y+13} 335 ${y-4}`,null,i%4===0?"#d0a0923f":"#161b2638",i%4===0?1.25:.7);
   }
   paint("M 129 88 H 310 L 321 101 V 253 L 306 271 H 129 Z",null,"#e0a47b49");
   paint("M 192 175 L 215 150 L 257 147 L 283 171 L 263 197 L 218 200 Z","#402b3c","#dfaa7c",1);
   paint("M 205 175 L 221 160 L 253 157 L 267 172 L 250 187 L 221 189 Z",null,"#ca8a76");
   paint("M 229 173 H 244 M 236 166 V 180",null,"#ecc4a4",1.5);
   for(const yy of [79,276])dot(338,yy,2,"#e1b489");
   paint("M 335 57 L 352 73 V 282 L 331 305",null,"#d4a17a98",2.5);
   c.restore();
  }
  c.restore();
  paint(aperture,null,"#bf8c76a3",2);
  paint("M 96 62 H 624 M 100 296 H 620",null,"#191823",5);
  paint("M 108 61 H 612 M 108 297 H 612",null,"#e9b88a69",1);
  for(const x of [76,644])for(const y of [66,294]){dot(x,y,5,"#110f19");dot(x,y-1,2.7,"#a4776e")}
  // Release the transport latch before either leaf can move; it seats after close.
  c.save();c.translate(360,32);c.rotate(-.86*this.latch);
  paint("M -33 -7 H 34 L 40 -2 V 4 L 34 9 H -33 L -40 3 Z","#1b1b24","#c59577",1.4);
  paint("M -29 -4 H 27",null,"#ffdeb1",1.7);dot(0,1,4,"#b1836a");c.restore();
  c.textBaseline="middle";c.font="11px monospace";c.fillStyle="#e6c5ad";c.fillText("CRANE / OPTICAL GATE",94,320);
  c.textAlign="right";c.fillText(v>=.98?"LUMEN / OPEN":"LUMEN / MASK",626,320);c.textAlign="left";
 }
}
if(typeof customElements!=="undefined"&&!customElements.get("cinder-shutter"))customElements.define("cinder-shutter",CinderControl);
export {CinderControl};
