const mode="lantern";

const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const colors=['#ffc88b','#ef886b','#78d2d2','#e0b6ee'];
const title={lantern:"Lantern Exposure",shutter:"Ink Shutter",storyboard:"Cel Sequencer"}[mode];
const hint={lantern:"Set the exposure to light the lantern from within.",shutter:"Open the paper shutters to reveal the mountain pass.",storyboard:"Choose a cel: the scene changes in stepped frames."}[mode];
const field={lantern:'<input type="range" min="0" max="100" value="62" aria-label="Lantern exposure">',shutter:'<button type="button" aria-pressed="false">Open shutters</button>',storyboard:'<select aria-label="Storyboard cel"><option>01 Dawn</option><option>02 Dusk</option><option>03 Rain</option><option>04 Dream</option></select>'}[mode];
class CinderControl extends HTMLElement {
 constructor(){
  super(); this.attachShadow({mode:"open"}); this.shadowRoot.innerHTML=`<style>
  :host{display:block;color:#f5e9cc;font:500 1rem/1.45 system-ui,sans-serif}
  article{overflow:hidden;background:#182823;border:1px solid #61736b;border-radius:13px}
  canvas{display:block;width:100%;height:auto;aspect-ratio:2/1;background:#22171c}
  .details{padding:1rem 1.15rem;background:linear-gradient(135deg,#243735,#142520)}
  h2{font:600 1.42rem/1.1 Georgia,serif;margin:0}p{color:#c9d4bf;margin:.45rem 0 .85rem;font-size:.91rem}
  .bar{display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap}
  button,select{border:1px solid #d68666;border-radius:6px;background:#281719;color:#ffdab5;padding:.55rem .7rem;font:inherit}
  input{accent-color:#dfb873;min-height:44px;max-width:100%}button,select{min-height:44px}
  :is(input,button,select):focus-visible{outline:3px solid #ffcc8c;outline-offset:4px}
  output{color:#ecd6a6;font-variant-numeric:tabular-nums;font-size:.83rem;letter-spacing:.07em}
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
  const W=720,H=360,power=this.frame/100;
  const pulse=progress<1?Math.sin(Math.PI*progress):0;
  const focus=Math.max(0,Math.min(1,power*.94+pulse*.06));
  const solid=(points,fill)=>{
    c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();
    c.fillStyle=fill;c.fill();
  };
  const path=(d,fill,stroke,w=1)=>{
    const p=new Path2D(d);
    if(fill){c.fillStyle=fill;c.fill(p);}
    if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p);}
  };
  const aura=(x,y,size,stops)=>{
    const g=c.createRadialGradient(x,y,0,x,y,size);
    for(const [t,v] of stops)g.addColorStop(t,v);
    return g;
  };
  const night=c.createLinearGradient(0,0,700,360);
  night.addColorStop(0,"#132a31");night.addColorStop(.54,"#122027");night.addColorStop(1,"#0b141b");
  c.fillStyle=night;c.fillRect(0,0,W,H);
  const flat=c.createLinearGradient(0,237,0,360);
  flat.addColorStop(0,"#273837");flat.addColorStop(1,"#0e1b23");
  solid([[0,243],[720,203],[720,360],[0,360]],flat);
  for(let i=0;i<7;i++){
    path(`M 0 ${250+i*16} L 720 ${211+i*19}`,null,"#a0b8ad14");
  }
  const surroundings=aura(442,230,289,[[0,`rgba(240,150,72,${.03+focus*.42})`],[.46,`rgba(203,98,47,${focus*.18})`],[1,"#ff8e3800"]]);
  c.fillStyle=surroundings;c.fillRect(0,0,W,H);
  c.save();c.translate(392,296);c.scale(1,.15);
  c.fillStyle=aura(0,0,210,[[0,"#050a0dd9"],[1,"#080d1000"]]);c.fillRect(-210,-210,420,420);
  c.restore();
  c.save();c.translate(434,171);c.rotate(pulse*Math.sin(progress*11)*.017);
  const body="M -80 -68 Q -104 -46 -91 62 Q -74 107 0 111 Q 73 107 91 62 Q 105 -46 80 -68 Q 0 -97 -80 -68 Z";
  const shell=c.createLinearGradient(-96,0,96,0);
  shell.addColorStop(0,"#3b322a");shell.addColorStop(.18,"#796041");shell.addColorStop(.54,"#ad8553");shell.addColorStop(1,"#382e28");
  path(body,shell,"#111a1b",8);
  c.save();c.clip(new Path2D(body));
  const pulp=c.createLinearGradient(0,-85,0,112);
  pulp.addColorStop(0,`rgba(255,194,114,${.06+focus*.72})`);
  pulp.addColorStop(.62,`rgba(255,226,161,${focus*.97})`);
  pulp.addColorStop(1,`rgba(215,124,56,${focus*.72})`);
  c.fillStyle=pulp;c.fillRect(-110,-90,225,217);
  for(let i=0;i<38;i++){
    const d=(i*89)%187-95, y=-72+(i*41)%182;
    path(`M ${d} ${y} q ${8+i%8} -2 ${17+i%17} 0`,null,i%5?"#3c2f2335":"#fff4be63",i%6===0?1.5:.65);
  }
  c.restore();
  for(const dx of [-62,-31,0,31,62]){
    path(`M ${dx*.82} -75 C ${dx*1.38} -32 ${dx*1.37} 64 ${dx*.73} 102`,null,"#211d19aa",3);
    if(dx!==0)path(`M ${1+dx*.82} -74 C ${1+dx*1.38} -32 ${1+dx*1.37} 64 ${1+dx*.73} 102`,null,"#fff0ad73",.85);
  }
  path("M -85 -72 Q 0 -90 85 -72 L 74 -60 Q 0 -74 -74 -60 Z","#252522","#f3ca7b82",1.5);
  path("M -72 89 Q 0 105 72 89 L 60 111 Q 0 126 -60 111 Z","#282821","#d3ab61ad",1.4);
  path("M -42 -80 Q -57 -140 0 -140 Q 57 -140 42 -80",null,"#161e1d",11);
  path("M -43 -84 Q -52 -136 0 -137 Q 52 -136 43 -84",null,"#b3a479",2);
  if(pulse>.04 && power>.17){
    for(let i=0;i<10;i++){
      const phase=(i*37)%86, xx=-58+(i*59)%118+Math.sin(progress*6+i)*10;
      const yy=12-phase-progress*(36+i*3);
      c.fillStyle=`rgba(255,218,142,${pulse*focus*(.23+(i%4)*.12)})`;
      c.fillRect(xx,yy,i%3===0?2.4:1.3,i%3===0?2.4:1.3);
    }
  }
  c.restore();
  c.fillStyle="#a8bab0";c.font="600 12px monospace";c.fillText("01    EXPOSURE STUDY",36,46);
  c.fillStyle="#f5e5bf";c.font="32px Georgia, serif";c.fillText("After the blue hour",36,83);
  c.fillStyle="#a5b6a8";c.font="11px monospace";c.fillText("WICK / RIB / PAPER",36,103);
  c.strokeStyle="#a2b8a37d";c.beginPath();c.moveTo(37,297);c.lineTo(190,297);c.stroke();
  for(let i=0;i<=10;i++){
    const x=37+i*15.3;c.fillStyle=i<=power*10?"#efd39c":"#6b847d";
    c.fillRect(x,298,1,i%5?4:9);
  }
  c.fillStyle="#f5e5bf";c.font="11px monospace";c.fillText(`EXPOSURE  ${String(Math.round(this.frame)).padStart(3,"0")}%`,37,326);
  c.strokeStyle="#899f8c55";c.strokeRect(12.5,12.5,695,335);
 }
}
if(typeof customElements!=="undefined"&&!customElements.get("cinder-"+mode))customElements.define("cinder-"+mode,CinderControl);
export {CinderControl};

