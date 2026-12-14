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
  article{overflow:hidden;background:#291b23;border:1px solid #936249;border-radius:13px}
  canvas{display:block;width:100%;height:auto;aspect-ratio:2/1;background:#261923}
  .details{padding:1rem 1.15rem;background:linear-gradient(135deg,#3a2528,#251a23)}
  h2{font:600 1.42rem/1.1 Georgia,serif;margin:0}
  p{color:#f0c7ad;margin:.45rem 0 .8rem;font-size:.91rem}
  .bar{display:flex;align-items:center;justify-content:space-between;gap:.35rem 1rem;flex-wrap:wrap}
  input{accent-color:#ffad80;min-height:44px;min-width:0;width:min(100%,13rem);margin:0}
  input:focus-visible{outline:3px solid #ffcc8c;outline-offset:3px}
  output{color:#ffdbab;font:600 .8rem/1.4 system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:.06em}
  </style><article><canvas width="720" height="360" aria-hidden="true"></canvas>
  <div class="details"><h2>Matte Wipe</h2><p id="hint">Slide the matte across the valley to move between cool dusk and a warm lantern exposure.</p>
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
  const W=720,H=360,v=this.frame;

  g.fillStyle="#44242d";g.fillRect(0,0,W,H);
  for(let i=0;i<24;i++){g.strokeStyle="#edaf7520";g.strokeRect(i*4,i*4,W-i*8,H-i*8)}
  const x=63,y=41,w=594,h=274;
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
  g.fillStyle="#372237";g.fillRect(x,y,w,h);
  const arch=(warm)=>{
   const sky=g.createLinearGradient(0,y,0,y+h);sky.addColorStop(0,warm?"#642d47":"#292638");sky.addColorStop(.69,warm?"#e9a46d":"#626b91");sky.addColorStop(1,warm?"#ffc18b":"#556784");
   g.fillStyle=sky;g.fillRect(x,y,w,h);
   const cx=487,cy=143;
   const light=g.createRadialGradient(cx,cy,5,cx,cy,107);light.addColorStop(0,warm?"#ffe9a698":"#b7caf761");light.addColorStop(1,"#f1b78900");
   g.fillStyle=light;g.beginPath();g.arc(cx,cy,107,0,Math.PI*2);g.fill();
   g.fillStyle=warm?"#ffe4a2":"#c1d4ed";g.beginPath();g.arc(cx,cy,32,0,Math.PI*2);g.fill();
   for(let i=0;i<14;i++){
    g.fillStyle=warm?"#aa605e2d":"#d8def12a";
    g.beginPath();g.ellipse(94+i*47,128+(i*29)%96,14+(i*17)%36,2+i%4,0,0,Math.PI*2);g.fill();
   }
   g.fillStyle=warm?"#4d2b40":"#343044";g.beginPath();g.moveTo(x,232);g.lineTo(192,159);g.lineTo(246,207);g.lineTo(335,150);g.lineTo(411,238);g.lineTo(541,184);g.lineTo(x+w,236);g.lineTo(x+w,y+h);g.lineTo(x,y+h);g.closePath();g.fill();
   g.fillStyle=warm?"#412634":"#2e273a";g.beginPath();g.moveTo(x,y+h);g.lineTo(x,237);g.quadraticCurveTo(221,196,417,278);g.quadraticCurveTo(488,293,x+w,239);g.lineTo(x+w,y+h);g.fill();
   g.strokeStyle=warm?"#c27961":"#526482";g.lineWidth=1.6;g.beginPath();g.moveTo(294,300);g.quadraticCurveTo(425,292,359,254);g.quadraticCurveTo(330,240,403,236);g.stroke();
   g.fillStyle=warm?"#563740":"#312c42";g.fillRect(159,217,78,43);g.beginPath();g.moveTo(147,217);g.lineTo(197,184);g.lineTo(249,217);g.closePath();g.fill();
   g.fillStyle=warm?"#ffe2a0":"#9cc3e7";g.fillRect(193,228,12,16);
  };
  arch(false);
  const travel=w*Math.min(1,Math.max(0,v/100));
  if(travel>0){g.save();g.beginPath();g.rect(x,y,travel,h);g.clip();arch(true);g.restore()}
  if(v>0&&v<100){
   const edge=x+travel;const leak=g.createLinearGradient(edge-22,0,edge+12,0);
   leak.addColorStop(0,"#f9ba8300");leak.addColorStop(.55,"rgba(255,201,130,"+(.31+crest*.28)+")");leak.addColorStop(1,"#f9ba8300");
   g.fillStyle=leak;g.fillRect(edge-22,y,34,h);g.fillStyle="#ffedbd";g.fillRect(edge-1,y,2,h);
  }
  g.restore();g.strokeStyle="#e7a878";g.lineWidth=2;g.strokeRect(x-.5,y-.5,w+1,h+1);
  for(let i=0;i<18;i++){g.fillStyle=i*5<=v?"#ffd095":"#c5917867";g.fillRect(66+i*12,324,i%5?1:2,i%5?5:9)}

  let seed=541;
  for(let i=0;i<2400;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const x=seed%W;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const y=seed%H;g.fillStyle=i%3?"#160e141d":"#ffeec11e";g.fillRect(x,y,i%8?1:2,1)}
  g.fillStyle="#ffdcaf";g.font="11px monospace";g.fillText("MATTE WIPE / CINDERFOLIO",18,347);
 }
}
if(typeof customElements!=="undefined"&&!customElements.get(tag))customElements.define(tag,CinderControl);
export {CinderControl};
