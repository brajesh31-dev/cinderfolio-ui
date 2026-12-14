const mode="storyboard";
const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const title="Cel Sequencer";
const hint="Choose a lighting cel and watch it advance through the film gate.";
const field='<select aria-label="Storyboard cel"><option>01 Dawn</option><option>02 Dusk</option><option>03 Rain</option><option>04 Dream</option></select>';
const palettes=[
 ["#754c60","#e6ab88","#f5d59a","#5c6667","#343745","#f1c782"],
 ["#201d37","#8f4969","#ec9584","#635175","#302643","#e0a0a6"],
 ["#1a303e","#698b90","#b2c7b7","#496e78","#182d40","#b7d7ca"],
 ["#323050","#956e9d","#d2a4c4","#62678d","#292a45","#e9bdd9"]
];
function paintCel(c,index){
 const [top,sky,halo,haze,ink,accent]=palettes[index];
 function path(d,fill,stroke,width=1){
  const p=new Path2D(d);
  if(fill){c.fillStyle=fill;c.fill(p)}
  if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p)}
 }
 function disc(x,y,r,fill){
  c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill();
 }
 const backdrop=c.createLinearGradient(0,41,0,293);
 backdrop.addColorStop(0,top);backdrop.addColorStop(.66,sky);backdrop.addColorStop(1,halo);
 c.fillStyle=backdrop;c.fillRect(98,42,524,253);
 const x=[230,466,514,360][index], y=[113,130,94,112][index], r=[98,121,115,133][index];
 const light=c.createRadialGradient(x,y,0,x,y,r);
 light.addColorStop(0,halo);light.addColorStop(1,halo+"00");disc(x,y,r,light);
 if(index!==2){
  disc(x,y,[34,49,0,35][index],halo);
  if(index===3)disc(x+10,y-7,31,"#7e5d8c");
 }
 path("M 87 220 Q 144 186 199 190 Q 250 155 291 190 Q 362 209 402 174 Q 461 147 502 184 Q 560 174 642 208 L 642 301 H 87 Z",haze);
 path("M 95 248 Q 165 202 234 227 Q 299 229 359 217 Q 415 202 491 225 Q 547 218 625 197 L 625 296 H 95 Z",ink);
 for(let j=0;j<11;j++){
  const yy=248+j*5, left=125+(j*43)%100, right=614-(j*29)%95;
  path("M "+left+" "+yy+" Q 365 "+(yy-7)+" "+right+" "+yy,null,accent+(j%3?"29":"68"));
 }
 // The footbridge remains frozen in registration across all four lighting cels.
 path("M 106 241 C 214 199 254 193 360 191 C 463 190 517 208 614 242",null,"#261f31",5);
 path("M 106 255 C 213 213 263 206 360 205 C 463 204 527 223 614 257",null,"#261f31",5);
 for(let j=0;j<24;j++){
  const xx=110+j*22, t=(xx-360)/256, yy=191+50*t*t;
  path("M "+xx+" "+yy+" v "+(t*t*7+14),null,"#282335",2);
 }
 if(index===0){
  for(let j=0;j<6;j++){const xx=330+j*12,yy=124-(j%3)*7;
   path("M "+xx+" "+yy+" q 4 -4 8 0 q 4 -3 7 -1",null,"#624659",1.3);}
 }else if(index===1){
  for(let j=0;j<9;j++)disc(182+j*43,215+((j-4)**2)*.85,2.1,accent);
 }else if(index===2){
  for(let j=0;j<52;j++){const xx=97+(j*79)%529,yy=52+(j*53)%224;
   path("M "+xx+" "+yy+" l -13 19",null,accent+(j%4?"4a":"92"),j%4?.7:1.25);}
 }else{
  for(let j=0;j<24;j++){const xx=114+(j*73)%484,yy=52+(j*37)%122;
   disc(xx,yy,j%4===0?1.9:.8,accent+(j%4?"8a":"e0"));}
 }
}

class CinderControl extends HTMLElement {
 constructor(){
  super(); this.attachShadow({mode:"open"}); this.shadowRoot.innerHTML=`<style>
  :host{display:block;color:#fff2de;font:500 1rem/1.45 system-ui,sans-serif}
  article{overflow:hidden;background:#211f29;border:1px solid #716475;border-radius:13px}
  canvas{display:block;width:100%;height:auto;aspect-ratio:2/1;background:#272135}
  .details{padding:1rem 1.15rem;background:linear-gradient(135deg,#352b3b,#231f2d)}
  h2{font:600 1.42rem/1.1 Georgia,serif;margin:0}p{color:#e3cbd4;margin:.45rem 0 .85rem;font-size:.91rem}
  .bar{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}
  button,select{border:1px solid #d68666;border-radius:6px;background:#281719;color:#ffdab5;padding:.55rem .7rem;font:inherit}
  input{accent-color:#ff9d72;min-height:44px;max-width:100%}button,select{min-height:44px}
  :is(input,button,select):focus-visible{outline:3px solid #ffcc8c;outline-offset:4px}
  output{color:#ffdbab;font-variant-numeric:tabular-nums;font-size:.83rem;letter-spacing:.07em}
  </style><article><canvas width="720" height="360" aria-hidden="true"></canvas><div class="details"><h2>${title}</h2><p>${hint}</p><div class="bar">${field}<output aria-hidden="true"></output></div></div></article>`;
  this.canvas=this.shadowRoot.querySelector("canvas"); this.ctx=this.canvas.getContext("2d"); this.control=this.shadowRoot.querySelector("input,button,select"); this.out=this.shadowRoot.querySelector("output");
  this._value=mode==="lantern"?62:0; this.frame=this.target=this._value; this.raf=0; this.media=matchMedia("(prefers-reduced-motion: reduce)");
  this.onMedia=()=>{cancelAnimationFrame(this.raf);this.raf=0;this.frame=this.target;this.draw(1)};
  this.control.addEventListener(mode==="shutter"?"click":mode==="lantern"?"input":"change",()=>{
   this.setValue(this.control.selectedIndex,true);
  });
 }
 connectedCallback(){this.frame=this.target=this.value;this.media.addEventListener("change",this.onMedia);this.sync();this.draw(1)}
 disconnectedCallback(){this.frame=this.target=this.value;this.media.removeEventListener("change",this.onMedia);cancelAnimationFrame(this.raf);this.raf=0}
 get value(){return this._value} set value(v){this.setValue(v)}
 setValue(v,emit=false){
  if(!Number.isFinite(Number(v)))return;
  const next=clamp(Math.round(+v),0,3), previous=this._value;
  this._value=next;
  if(!this.isConnected)return;
  this.sync(); this.target=next;
  if(this.media.matches)this.onMedia();
  else if(previous!==next){
   cancelAnimationFrame(this.raf);
   const start=performance.now(),from=this.frame,direction=next>=from?1:-1;
   const tick=(now)=>{
    const p=clamp((now-start)/485,0,1);
    const phase=Math.floor(p*24)/24;
    this.frame=phase<.46?from:next;
    this.draw(phase,direction);
    this.raf=p<1?requestAnimationFrame(tick):0;
   };
   this.raf=requestAnimationFrame(tick);
  }
  if(emit&&previous!==next)this.dispatchEvent(new CustomEvent("cinder-change",{detail:{value:next},bubbles:true,composed:true}));
 }
 sync(){
  this.control.selectedIndex=this.value;
  this.out.value="CEL "+String(this.value+1).padStart(2,"0");
 }
 draw(progress,direction=1){
  const c=this.ctx;if(!c)return;
  const outer=c.createLinearGradient(0,0,700,360);
  outer.addColorStop(0,"#372c41");outer.addColorStop(.56,"#201c2c");outer.addColorStop(1,"#151521");
  c.fillStyle=outer;c.fillRect(0,0,720,360);
  c.fillStyle="#100e1a";c.fillRect(69,27,582,288);
  c.strokeStyle="#ad8771";c.lineWidth=1.3;c.strokeRect(69.5,27.5,581,287);
  c.strokeStyle="#be93803a";c.strokeRect(61.5,20.5,597,301);
  const advance=progress<.18?0:progress<.46?Math.pow((progress-.18)/.28,2):Math.pow(Math.max(0,1-(progress-.46)/.31),3);
  const offset=direction*(progress<.46?-1:1)*61*advance;
  const exposure=progress<.17?0:Math.max(0,1-Math.abs(progress-.46)/.25);
  c.fillStyle="#11101e";c.fillRect(98,42,524,253);
  c.save();c.beginPath();c.rect(98,42,524,253);c.clip();
  c.translate(offset,0);paintCel(c,this.frame);
  c.fillStyle="rgba(17,11,26,"+exposure*.63+")";c.fillRect(98,42,524,253);
  if(exposure>.02){
   const leak=c.createLinearGradient(0,0,620,0);
   leak.addColorStop(0,"#e7631c00");leak.addColorStop(.79,"#e7631c00");
   leak.addColorStop(1,"rgba(255,177,116,"+exposure*.5+")");
   c.fillStyle=leak;c.fillRect(98,42,524,253);
  }
  c.restore();
  c.strokeStyle="#e4bb9181";c.strokeRect(98.5,42.5,523,252);
  for(let j=0;j<16;j++){
   const xx=108+j*33;
   c.fillStyle="#53445d";c.fillRect(xx,34,13,3);c.fillRect(xx,303,13,3);
   c.fillStyle="#ad89715a";c.fillRect(xx,34,13,1);c.fillRect(xx,303,13,1);
  }
  c.font="11px monospace";c.fillStyle="#e0bda6";
  c.fillText("FOOTBRIDGE / EXPOSURE STUDY",70,341);
  c.textAlign="right";c.fillText("FRAME "+(this.frame+1)+" / 4",650,341);c.textAlign="left";
 }
}
if(typeof customElements!=="undefined"&&!customElements.get("cinder-"+mode))customElements.define("cinder-"+mode,CinderControl);
export {CinderControl};

