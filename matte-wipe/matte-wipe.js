const tag = "cinder-matte-wipe";
const min = 0, max = 100;
const caption = (v) => v+"% WARM";
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const reduce = "(prefers-reduced-motion: reduce)";

class CinderControl extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;min-width:0;color:#fff1dc;font:500 1rem/1.48 system-ui,sans-serif}
  article{overflow:hidden;background:#172a31;border:1px solid #597981;border-radius:13px}
  canvas{display:block;width:100%;height:auto;aspect-ratio:2/1;background:#172a31}
  .details{padding:1rem 1.15rem;background:linear-gradient(135deg,#233a43,#1c2c37)}
  h2{font:600 1.42rem/1.1 Georgia,serif;margin:0}
  p{color:#daeedf;margin:.45rem 0 .8rem;font-size:.91rem}
  .bar{display:flex;align-items:center;justify-content:space-between;gap:.35rem 1rem;flex-wrap:wrap}
  input{accent-color:#ffad80;min-height:44px;min-width:0;width:min(100%,13rem);margin:0}
  input:focus-visible{outline:3px solid #ffcc8c;outline-offset:3px}
  output{color:#ffdbab;font:600 .8rem/1.4 system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:.06em}
  </style><article><canvas width="720" height="360" aria-hidden="true"></canvas>
  <div class="details"><h2>Matte Wipe</h2><p id="hint">Slide the comparison edge across the same observatory print to reveal the warm grade.</p>
  <div class="bar"><input type="range" min="${min}" max="${max}" step="1" value="30" aria-label="Warm exposure percentage" aria-describedby="hint"><output aria-hidden="true"></output></div></div></article>`;
  this.canvas=this.shadowRoot.querySelector("canvas");
  this.ctx=this.canvas.getContext("2d");
  this.control=this.shadowRoot.querySelector("input");
  this.out=this.shadowRoot.querySelector("output");
  this._value=30;this.frame=this._value;this.raf=0;
  this.media=matchMedia(reduce);
  this.onMedia=()=>this.settle();
  this.control.addEventListener("input",()=>this.setValue(this.control.valueAsNumber,true));
 }
 connectedCallback(){this.media.addEventListener("change",this.onMedia);this.sync();this.settle()}
 disconnectedCallback(){this.media.removeEventListener("change",this.onMedia);cancelAnimationFrame(this.raf);this.raf=0}
 get value(){return this._value}
 set value(next){this.setValue(next)}
 settle(){
  cancelAnimationFrame(this.raf);this.raf=0;this.frame=this._value;this.draw(0);
 }
 sync(){
  this.control.value=String(this._value);
  this.control.setAttribute("aria-valuetext",caption(this._value));
  this.out.value=caption(this._value);
 }
 setValue(raw,emit=false){
  const value=Number(raw);
  if(!Number.isFinite(value))return;
  const next=clamp(Math.round(value),min,max),previous=this._value;
  if(next===previous)return;
  this._value=next;
  if(!this.isConnected)return;
  this.sync();
  if(this.media.matches){this.settle()}
  else{
   cancelAnimationFrame(this.raf);
   const from=this.frame,start=performance.now();
   const duration=540;
   const tick=(now)=>{
    const progress=clamp((now-start)/duration,0,1);
    const stepped=Math.floor(progress*12)/12;
    const easing=stepped*stepped*(3-2*stepped);
    this.frame=progress===1?next:clamp(from+(next-from)*easing,min,max);
    const crest=Math.sin(stepped*Math.PI);
    this.draw(crest);
    this.raf=progress===1?0:requestAnimationFrame(tick);
   };
   this.raf=requestAnimationFrame(tick);
  }
  if(emit)this.dispatchEvent(new CustomEvent("cinder-change",{detail:{value:next},bubbles:true,composed:true}));
 }
 draw(crest){
  const g=this.ctx;if(!g)return;
  const v=this.frame, x=74,y=43,w=572,h=260,edge=x+w*v/100;
  const paint=(d,fill,stroke,width=1)=>{
   const p=new Path2D(d);
   if(fill){g.fillStyle=fill;g.fill(p)}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=width;g.stroke(p)}
  };
  const linear=(x,y,u,z,stops)=>{const h=g.createLinearGradient(x,y,u,z);stops.forEach(([t,c])=>h.addColorStop(t,c));return h};
  const radial=(x,y,r,stops)=>{const h=g.createRadialGradient(x,y,0,x,y,r);stops.forEach(([t,c])=>h.addColorStop(t,c));return h};
  const dot=(x,y,r,fill)=>{g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=fill;g.fill()};
  const gate="M 74 43 H 646 V 303 H 74 Z";
  g.fillStyle=linear(0,0,720,360,[[0,"#34454b"],[.5,"#203241"],[1,"#17222d"]]);g.fillRect(0,0,720,360);
  paint("M 47 25 H 674 L 689 43 V 310 L 671 331 H 48 L 32 311 V 44 Z","#111a21","#718084",1.5);
  paint(gate,"#14222b","#0c111b",11);
  const room=warm=>{
   const [wall,tint,shine,shadow,beam,water]=warm?
    ["#4a2d36","#9c5e57","#ffce9c","#382a38","#c87e63","#814f61"]:
    ["#203549","#32607c","#bae0dd","#1a344a","#589baf","#305973"];
   g.fillStyle=linear(0,40,640,305,[[0,wall],[.61,tint],[1,shadow]]);
   g.fillRect(x,y,w,h);
   for(let i=0;i<11;i++){
    const xx=76+i*55;
    paint("M "+xx+" 44 L "+(155+i*40)+" 299",null,shine+"25",1);
   }
   paint("M 175 265 V 158 Q 177 85 257 77 H 465 Q 548 87 548 156 V 265 Z",shadow,beam,3);
   paint("M 197 259 V 158 Q 197 106 260 96 H 463 Q 525 108 526 158 V 259 Z",water,shine+"70",1.5);
   g.save();g.clip(new Path2D("M 197 259 V 158 Q 197 106 260 96 H 463 Q 525 108 526 158 V 259 Z"));
   dot(406,156,139,radial(406,156,139,[[0,shine+"ad"],[1,tint+"00"]]));
   dot(405,150,32,shine);
   paint("M 178 223 Q 252 185 312 207 Q 376 222 436 193 Q 501 178 554 205 L 555 264 H 179 Z",wall);
   for(let i=0;i<9;i++){
    const yy=224+i*4;
    paint("M 202 "+yy+" Q 288 "+(yy-3)+" 342 "+yy+" T 520 "+yy,null,shine+(i%4===0?"88":"49"),.95);
   }
   for(const bx of [267,455]){
    paint("M "+bx+" 100 V 260",null,shadow,8);
    paint("M "+(bx+2)+" 100 V 260",null,shine+"60",1);
   }
   paint("M 198 189 H 526",null,shadow,7);g.restore();
   paint("M 86 276 H 635 L 658 306 H 62 Z",shadow,beam,1);
   paint("M 509 274 H 597 L 613 295 H 495 Z",wall,shine+"8c",1);
   paint("M 535 295 L 551 213 L 565 216 L 553 295 Z",shadow,beam,1.1);
   g.save();g.translate(556,214);g.rotate(-.43);
   paint("M -53 -13 H 42 L 51 -7 V 8 L 41 13 H -53 Z",wall,shine,1.4);
   paint("M -35 -10 H 29 M -32 8 H 27",null,beam,2);
   paint("M 36 -15 H 50 L 54 -10 V 10 L 50 15 H 36 Z",shadow,beam,1);
   g.restore();
  };
  g.save();g.clip(new Path2D(gate));
  room(false);
  if(v>0){
   g.save();g.beginPath();g.rect(x,y,edge-x,h);g.clip();
   room(true);g.restore();
  }
  if(v>0&&v<100){
   const glow=linear(edge-19,0,edge+16,0,[[0,"#ffe2a400"],[.47,"rgba(255,230,183,"+(.25+.18*crest)+")"],[1,"#ffeeaf00"]]);
   g.fillStyle=glow;g.fillRect(edge-19,y,35,h);
   paint("M "+edge+" "+y+" V "+(y+h),null,"#f8dfae",1.7);
   paint("M "+(edge-7)+" 167 H "+(edge+7)+" V 180 H "+(edge-7)+" Z","#24333a","#f1ce9e");
   paint("M "+(edge-2)+" 171 V 176 M "+(edge+2)+" 171 V 176",null,"#e9d3ad");
  }
  g.restore();
  paint(gate,null,"#bfc6b98c",1.5);
  for(let i=0;i<=20;i++){
   const xx=x+w*i/20;
   paint("M "+xx+" 313 v "+(i%5?4:8),null,i*5<=v?"#f4c58c":"#a3c5c580",1.05);
  }
  paint("M "+(edge-5)+" 324 H "+(edge+5)+" L "+edge+" 318 Z","#ffe0aa");
  g.fillStyle="#e4d6be";g.font="11px monospace";g.fillText("OBSERVATORY / DUAL PRINT",74,345);
  g.textAlign="right";g.fillText(Math.round(v)+"% WARM",647,345);g.textAlign="left";
 }
}
if(typeof customElements!=="undefined"&&!customElements.get(tag))customElements.define(tag,CinderControl);
export {CinderControl};
