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
  <div class="details"><h2>Registration Table</h2><p id="hint">Slide the cyan cel over the ember print. Zero seats both holes on the brass pins.</p>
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
  const W=720,H=360,v=this.frame;

  const bed=g.createLinearGradient(0,0,W,H);bed.addColorStop(0,"#572c35");bed.addColorStop(1,"#211922");
  g.fillStyle=bed;g.fillRect(0,0,W,H);
  for(let i=0;i<34;i++){g.strokeStyle=i%4?"#ec987516":"#ffc07439";g.beginPath();g.moveTo(i*24,0);g.lineTo(i*24+120,H);g.stroke()}
  g.fillStyle="#1c1319";g.fillRect(76,43,570,271);g.fillStyle="#977058";g.fillRect(67,34,570,271);
  const stock=g.createLinearGradient(80,44,600,270);stock.addColorStop(0,"#ffd493");stock.addColorStop(1,"#bc755a");
  g.fillStyle=stock;g.fillRect(76,43,552,253);
  g.strokeStyle="#714541";g.lineWidth=2;g.strokeRect(101,63,502,207);
  for(let x=115;x<600;x+=13){g.fillStyle="#8153478c";g.fillRect(x,276,1,x%4?5:9)}
  const print=(offset,ink,alpha)=>{
   g.save();g.translate(offset,0);g.globalAlpha=alpha;
   g.beginPath();g.moveTo(121,227);g.bezierCurveTo(194,228,207,161,257,165);g.bezierCurveTo(299,169,294,210,343,201);g.bezierCurveTo(392,193,391,110,446,111);g.bezierCurveTo(493,111,500,155,583,145);
   g.lineTo(583,247);g.lineTo(121,247);g.closePath();g.fillStyle=ink;g.fill();
   g.beginPath();g.arc(456,103,27,0,Math.PI*2);g.strokeStyle=ink;g.lineWidth=3;g.stroke();
   g.beginPath();g.moveTo(431,103);g.lineTo(480,103);g.moveTo(456,79);g.lineTo(456,127);g.stroke();
   g.restore();
  };
  print(0,"#6f302e",.68);print(v*4,"#265065",.63);
  const delta=v*4;
  g.save();g.translate(delta,0);
  g.fillStyle="#d8f5ec19";g.fillRect(105,52,490,214);
  g.strokeStyle="#ffe4b779";g.strokeRect(105,52,490,214);
  for(const x of [144,559]){
   g.fillStyle="#25191e";g.beginPath();g.arc(x,73,13,0,Math.PI*2);g.fill();
   g.strokeStyle="#fff0c1";g.lineWidth=1.6;g.stroke();
  }g.restore();
  for(const x of [144,559]){
   const tip=g.createLinearGradient(x-9,64,x+9,86);tip.addColorStop(0,"#fff1be");tip.addColorStop(.42,"#cead76");tip.addColorStop(1,"#8a5745");
   g.fillStyle=tip;g.beginPath();g.arc(x,73,8,0,Math.PI*2);g.fill();
   g.strokeStyle="#4e2f37";g.lineWidth=1;g.stroke();
  }
  if(crest>0){g.fillStyle="rgba(255,236,167,"+crest*.26+")";g.fillRect(79,46,546,247)}

  let seed=541;
  for(let i=0;i<2400;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const x=seed%W;seed=(Math.imul(seed,1664525)+1013904223)>>>0;const y=seed%H;g.fillStyle=i%3?"#160e141d":"#ffeec11e";g.fillRect(x,y,i%8?1:2,1)}
  g.fillStyle="#ffdcaf";g.font="11px monospace";g.fillText("REGISTRATION TABLE / CINDERFOLIO",18,347);
 }
}
if(typeof customElements!=="undefined"&&!customElements.get(tag))customElements.define(tag,CinderControl);
export {CinderControl};
