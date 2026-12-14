const mode="storyboard";

const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const colors=['#ffc88b','#ef886b','#78d2d2','#e0b6ee'];
const title={lantern:"Lantern Exposure",shutter:"Ink Shutter",storyboard:"Cel Sequencer"}[mode];
const hint={lantern:"Set the exposure to light the lantern from within.",shutter:"Open the paper shutters to reveal the mountain pass.",storyboard:"Choose a cel: the scene changes in stepped frames."}[mode];
const field={lantern:'<input type="range" min="0" max="100" value="62" aria-label="Lantern exposure">',shutter:'<button type="button" aria-pressed="false">Open shutters</button>',storyboard:'<select aria-label="Storyboard cel"><option>01 Dawn</option><option>02 Dusk</option><option>03 Rain</option><option>04 Dream</option></select>'}[mode];
class CinderControl extends HTMLElement {
 constructor(){
  super(); this.attachShadow({mode:"open"}); this.shadowRoot.innerHTML=`<style>
  :host{display:block;color:#fff2de;font:500 1rem/1.45 system-ui,sans-serif}
  article{overflow:hidden;background:#27191a;border:1px solid #865b49;border-radius:13px}
  canvas{display:block;width:100%;height:auto;aspect-ratio:2/1;background:#22171c}
  .details{padding:1rem 1.15rem;background:linear-gradient(135deg,#38211f,#21181a)}
  h2{font:600 1.42rem/1.1 Georgia,serif;margin:0}p{color:#f0c7aa;margin:.45rem 0 .85rem;font-size:.91rem}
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
   this.setValue(mode==="shutter"?1-this.value:mode==="lantern"?+this.control.value:this.control.selectedIndex,true);
  });
 }
 connectedCallback(){this.frame=this.target=this.value;this.media.addEventListener("change",this.onMedia);this.sync();this.draw(1)}
 disconnectedCallback(){this.frame=this.target=this.value;this.media.removeEventListener("change",this.onMedia);cancelAnimationFrame(this.raf);this.raf=0}
 get value(){return this._value} set value(v){this.setValue(v)}
 setValue(v,emit=false){
  if(!Number.isFinite(Number(v)))return;
  const max={lantern:100,shutter:1,storyboard:3}[mode]; const next=clamp(Math.round(+v),0,max), previous=this._value; this._value=next;
  if(!this.control||!this.isConnected)return;
  this.sync(); this.target=next;
  if(this.media.matches||previous===undefined){this.onMedia()}
  else if(previous!==next){
   cancelAnimationFrame(this.raf);
   const start=performance.now(), from=this.frame, dur=mode==="shutter"?630:mode==="storyboard"?440:300;
   const tick=(now)=>{const p=clamp((now-start)/dur,0,1), q=Math.floor(p*8)/8;this.frame=from+(next-from)*(1-(1-q)**3);this.draw(q);this.raf=p<1?requestAnimationFrame(tick):0};
   this.raf=requestAnimationFrame(tick);
  }
  if(emit&&previous!==next)this.dispatchEvent(new CustomEvent("cinder-change",{detail:{value:next},bubbles:true,composed:true}));
 }
 sync(){
  if(mode==="lantern"){this.control.value=this.value;this.out.value=this.value+"%"}
  if(mode==="shutter"){this.control.setAttribute("aria-pressed",String(!!this.value));this.control.textContent=this.value?"Close shutters":"Open shutters";this.out.value=this.value?"OPEN":"CLOSED"}
  if(mode==="storyboard"){this.control.selectedIndex=this.value;this.out.value="CEL "+String(this.value+1).padStart(2,"0")}
 }
 draw(progress){
   const c=this.ctx;if(!c)return;
   const W=720,H=360,v=this.frame,idx=mode==="storyboard"?Math.round(v):1,tone=colors[idx],power=mode==="lantern"?v/100:.89;
   function rnd(i){return ((Math.sin(i*98.72+33.4)*48271)%1+1)%1}
   function polygon(points,fill,stroke){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.stroke()}}
   function circle(x,y,r,fill){c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fillStyle=fill;c.fill()}
   let sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,"#211521");sky.addColorStop(.53,["#9b4939","#773945","#416074","#59416d"][idx]);sky.addColorStop(1,"#d47753");c.fillStyle=sky;c.fillRect(0,0,W,H);
   const x=idx===2?483:525,y=83;
   let halo=c.createRadialGradient(x,y,8,x,y,127);halo.addColorStop(0,tone+"75");halo.addColorStop(1,tone+"00");circle(x,y,127,halo);circle(x,y,41,tone);circle(x-13,y-6,7,tone+"33");
   for(let i=0;i<64;i++){const u=rnd(i+678)*W,j=rnd(i+501)*210;circle(u,j, i%8===0?1.6:.54,i%4===0?tone+"cf":"#fff4d96b")}
   for(let l=0;l<4;l++){const line=[];for(let j=0;j<16;j++){let px=j*48;line.push([px,151+l*36+Math.sin(j*.73+l)*16+(rnd(j+l*67)-.5)*68]);}polygon([...line,[W,H],[0,H]],["#703e4b","#543247","#3c2a39","#29232e"][l],l===0?"#9a5960":null);}
   // Parallel aperture highlights cut through the painted haze.
   for(let i=0;i<17;i++){const q=rnd(i+65);c.fillStyle=i%3===0?tone+"2c":"#edaa8f18";c.fillRect(rnd(i*7+15)*W,125+i*8,18+q*125,i%4===0?2:1)}
   for(let j=0;j<39;j++){const u=rnd(j+571)*W, base=322+rnd(j+91)*40,h=22+rnd(j+32)*95;polygon([[u-2,base],[u+1,base-h],[u+6,base]],"#231c26");for(let k=0;k<5;k++){const yy=base-h+k*h/7;polygon([[u+1,yy],[u-9-k*2,yy+11+k*2],[u+9+k*2,yy+13+k*2]],"#231c26")}}
   if(mode==="lantern"){
    c.save(); c.translate(352,130);c.rotate(progress<1?Math.sin(progress*11)*.055*(1-progress):0);
    const g=c.createRadialGradient(0,72,17,0,72,150);g.addColorStop(0,"rgba(255,156,84,"+power*.58+")");g.addColorStop(1,"rgba(255,92,60,0)");circle(0,72,150,g);
    c.fillStyle="#271c24";c.fillRect(-2,-139,4,145);
    const paper=c.createLinearGradient(-57,0,64,83);paper.addColorStop(0,"#974a42");paper.addColorStop(.43,power>.4?"#ffd086":"#a86455");paper.addColorStop(1,"#8c3434");
    c.beginPath();c.ellipse(0,73,60,71,0,0,Math.PI*2);c.fillStyle=paper;c.fill();c.strokeStyle="#ffd1a0";c.lineWidth=2;c.stroke();
    for(let i=-3;i<=3;i++){c.beginPath();c.ellipse(0,73,Math.max(3,Math.abs(i)*18),71,0,0,Math.PI*2);c.strokeStyle="#8c393c77";c.lineWidth=1;c.stroke()}
    c.fillStyle="#3e2729";c.fillRect(-37,0,74,10);c.fillRect(-34,136,68,9);c.fillRect(-2,145,4,48);for(let i=0;i<7;i++){c.fillStyle="#ef9c68";c.fillRect(-8+i*2,180+i%3,1,15)}c.restore();
   }
   if(mode==="shutter"){
    const width=343*(1-v);
    for(const side of [0,1]){
     c.save();if(side){c.translate(W,0);c.scale(-1,1)};c.beginPath();c.rect(0,0,width,H);c.clip();let panel=c.createLinearGradient(0,0,width+1,0);panel.addColorStop(0,"#39202a");panel.addColorStop(.8,"#813d3c");panel.addColorStop(1,"#e59c65");c.fillStyle=panel;c.fillRect(0,0,width,H);
     for(let j=0;j<6;j++){c.strokeStyle="#362129";c.lineWidth=5;c.strokeRect(j*60-20,10,61,H-20)}for(let j=1;j<6;j++){c.fillStyle="#40272c";c.fillRect(0,j*57,width,4)} for(let j=0;j<95;j++){c.fillStyle="#ffc49c25";c.fillRect(rnd(j+2)*width,rnd(j+95)*H,2+rnd(j)*11,1)}
     c.fillStyle="#f9ac77";c.fillRect(Math.max(0,width-5),0,2,H);c.restore();
    }
   }
   if(mode==="storyboard"){
    // Original ink swimmer: a ribbon-tail spirit moving between four keyed poses.
    const px=116+v*128,py=[229,209,218,190][idx];
    c.save();c.translate(px,py);c.rotate((-9+v*5)*Math.PI/180);c.beginPath();c.moveTo(-12,0);c.bezierCurveTo(-83,37,-100,-21,-142,5);c.bezierCurveTo(-87,-21,-61,6,-28,-11);c.fillStyle=tone+"ae";c.fill();polygon([[-38,-8],[-4,-27],[23,-22],[38,-6],[23,7],[-7,12]],tone,"#ffeae2");polygon([[-31,-4],[-8,-23],[-10,-41],[3,-26],[8,-42],[15,-23],[33,-12],[15,1]],"#362530");circle(20,-10,2.4,"#fff3dd");c.restore();
   }
   for(let i=0;i<2100;i++){const u=rnd(i+471)*W,y=rnd(i+1700)*H;c.fillStyle=i%2?"#140a1426":"#ffcbb51e";c.fillRect(u,y,1+(i%3===0),1)}
   c.strokeStyle="#f0a67370";c.lineWidth=1;c.strokeRect(11.5,11.5,W-23,H-23);
   c.font="12px monospace";c.fillStyle="#ffddb3";c.fillText(mode.toUpperCase()+" / CINDERFOLIO",23,H-23);
 }
}
if(typeof customElements!=="undefined"&&!customElements.get("cinder-"+mode))customElements.define("cinder-"+mode,CinderControl);
export {CinderControl};

