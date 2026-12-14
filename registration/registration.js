const tag = "cinder-registration";
const min = -16, max = 16;
const caption = (v) => v===0?"ON THE PINS":(v>0?"+":"")+v+" PX";
const clamp = (value, low, high) => Math.min(high, Math.max(low, value));
const reduce = "(prefers-reduced-motion: reduce)";

class CinderControl extends HTMLElement {
 constructor(){
  super();
  this.attachShadow({mode:"open"});
  this.shadowRoot.innerHTML=`<style>
  :host{display:block;min-width:0;color:#fff1dc;font:500 1rem/1.48 system-ui,sans-serif}
  article{overflow:hidden;background:#253632;border:1px solid #6e8071;border-radius:13px}
  canvas{display:block;width:100%;height:auto;aspect-ratio:2/1;background:#253632}
  .details{padding:1rem 1.15rem;background:linear-gradient(135deg,#33433a,#26332c)}
  h2{font:600 1.42rem/1.1 Georgia,serif;margin:0}
  p{color:#deceb1;margin:.45rem 0 .8rem;font-size:.91rem}
  .bar{display:flex;align-items:center;justify-content:space-between;gap:.35rem 1rem;flex-wrap:wrap}
  input{accent-color:#ffad80;min-height:44px;min-width:0;width:min(100%,13rem);margin:0}
  input:focus-visible{outline:3px solid #ffcc8c;outline-offset:3px}
  output{color:#ffdbab;font:600 .8rem/1.4 system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:.06em}
  </style><article><canvas width="720" height="360" aria-hidden="true"></canvas>
  <div class="details"><h2>Registration Table</h2><p id="hint">Slide the blue film over the rust print. Zero seats both holes on the brass pins.</p>
  <div class="bar"><input type="range" min="${min}" max="${max}" step="1" value="9" aria-label="Film alignment offset" aria-describedby="hint"><output aria-hidden="true"></output></div></div></article>`;
  this.canvas=this.shadowRoot.querySelector("canvas");
  this.ctx=this.canvas.getContext("2d");
  this.control=this.shadowRoot.querySelector("input");
  this.out=this.shadowRoot.querySelector("output");
  this._value=9;this.frame=this._value;this.raf=0;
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
   const duration=410;
   const tick=(now)=>{
    const progress=clamp((now-start)/duration,0,1);
    const stepped=Math.floor(progress*12)/12;
    const easing=1-(1-stepped)**2*Math.cos(stepped*4.2);
    this.frame=progress===1?next:clamp(from+(next-from)*easing,min,max);
    const crest=next===0?Math.max(0,1-Math.abs((stepped-.72)/.25)):0;
    this.draw(crest);
    this.raf=progress===1?0:requestAnimationFrame(tick);
   };
   this.raf=requestAnimationFrame(tick);
  }
  if(emit)this.dispatchEvent(new CustomEvent("cinder-change",{detail:{value:next},bubbles:true,composed:true}));
 }
 draw(crest){
  const g=this.ctx;if(!g)return;
  const v=this.frame,alignment=1-clamp(Math.abs(v)/11,0,1);
  const paint=(d,fill,stroke,w=1)=>{
   const p=new Path2D(d);
   if(fill){g.fillStyle=fill;g.fill(p)}
   if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
  };
  const dot=(x,y,r,fill)=>{
   g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=fill;g.fill()
  };
  const bed=g.createLinearGradient(0,0,720,360);
  bed.addColorStop(0,"#364840");bed.addColorStop(.65,"#2b3b36");bed.addColorStop(1,"#1d302c");
  g.fillStyle=bed;g.fillRect(0,0,720,360);
  for(let i=0;i<31;i++){
   paint("M "+i*25+" 0 L "+i*25+" 360 M 0 "+i*25+" H 720",null,i%4===0?"#e4d3a328":"#e4d3a314",.8);
  }
  paint("M 103 69 H 624 L 640 299 H 107 Z","#182624");
  const stock=g.createLinearGradient(100,56,620,296);
  stock.addColorStop(0,"#faf0ce");stock.addColorStop(.63,"#e8d3a6");stock.addColorStop(1,"#b69e75");
  paint("M 100 59 H 620 L 632 287 H 98 Z",stock,"#e1c7a3",2);
  for(let j=0;j<82;j++){
   const x=110+(j*93)%491,y=74+(j*59)%201;
   paint("M "+x+" "+y+" q 9 -1 14 1",null,j%7===0?"#9d78544f":"#ab895520",.55);
  }
  const plate=(ink,opacity,offset)=>{
   g.save();g.translate(offset,0);g.globalAlpha=opacity;
   for(const sign of [-1,1]){
    g.save();g.translate(361,166);g.scale(sign,1);
    paint("M 4 4 C 29 -49 60 -62 109 -47 C 132 -37 149 -42 160 -53 C 152 -8 132 12 90 25 C 112 39 99 76 70 68 C 45 59 21 32 4 4 Z",ink,ink,1.4);
    for(const j of [9,19,30,42,52]){
     paint("M 11 6 C "+(28+j)+" "+(-22-j*.42)+" "+(78+j)+" "+(j*.21-44)+" "+(85+j)+" "+(-46+j*.7),null,"#fbe7b495",1.25);
     paint("M 20 16 Q "+(51+j*.42)+" "+(25+j*.55)+" "+(53+j*.81)+" "+(35+j*.37),null,"#fbe7b476",1);
    }
    for(let j=0;j<7;j++)dot(47+j*10,17-Math.sin(j*.54)*18,1.4+j%3*.45,"#f9deb0c7");
    g.restore();
   }
   paint("M 354 150 Q 361 136 368 150 L 365 201 L 361 211 L 357 201 Z",ink);
   paint("M 358 149 Q 348 134 335 135 M 364 149 Q 374 134 387 135",null,ink,1.7);
   for(const x of [154,568])paint("M "+(x-10)+" 254 H "+(x+10)+" M "+x+" 244 V 264",null,ink,1.2);
   g.restore();
  };
  plate("#b34f37",.76,0);
  const shift=v*3.4;
  g.save();g.translate(shift,0);
  paint("M 118 67 H 599 L 611 274 H 104 Z","#bbe6da29","#d0e6d4a0",1.5);
  paint("M 124 71 H 590 M 111 269 H 603",null,"#fcf5d3a0",.8);
  for(const x of [150,568]){
   dot(x,79,13,"#22353038");dot(x,79,10,"#b8bc993b");
   g.strokeStyle="#fff7d5b0";g.lineWidth=1.5;g.beginPath();g.arc(x,79,12.3,0,7);g.stroke();
  }
  g.restore();
  g.save();g.globalCompositeOperation="multiply";plate("#2f7480",.77,shift);g.restore();
  for(const x of [150,568]){
   const pin=g.createLinearGradient(x-7,72,x+7,87);
   pin.addColorStop(0,"#fff0bb");pin.addColorStop(.36,"#d5b678");pin.addColorStop(1,"#775735");
   dot(x+2,82,9,"#57422d56");dot(x,79,7.4,pin);dot(x-1,78,2.8,"#ffeac678");
   if(crest>0){
    g.globalAlpha=crest*.8;g.strokeStyle="#fffbd0";g.lineWidth=1.7;
    g.beginPath();g.arc(x,79,9+(1-crest)*8,0,7);g.stroke();g.globalAlpha=1;
   }
  }
  paint("M 195 313 H 525",null,"#e4ce927d");
  for(let i=-16;i<=16;i+=2){
   const x=360+i*10;g.fillStyle=i===0?"#e6d5a2":"#b6be9b8a";g.fillRect(x,309,1,i%8===0?9:5);
  }
  const x=360+v*10;
  paint("M "+(x-4)+" 322 H "+(x+4)+" L "+x+" 315 Z",alignment>.91?"#dcf2bf":"#f4c397");
  g.font="11px monospace";g.fillStyle="#e7d3af";g.fillText("TWO-PASS PRINT / LUNA MOTH",100,345);
  g.textAlign="right";g.fillText(v===0?"ALIGNED":"CHECK THE PINS",623,345);g.textAlign="left";
 }
}
if(typeof customElements!=="undefined"&&!customElements.get(tag))customElements.define(tag,CinderControl);
export {CinderControl};
