import {spawn} from "node:child_process";
import {mkdtemp,readFile,rm} from "node:fs/promises";
import {tmpdir} from "node:os";
import {join,resolve,sep} from "node:path";
import {createServer} from "node:http";
import assert from "node:assert/strict";
const browserPath=process.env.CHROMIUM_BIN||"chromium";
const root=resolve(process.env.CINDER_SITE||"."),sleep=ms=>new Promise(r=>setTimeout(r,ms));
const dir=await mkdtemp(join(tmpdir(),"cinder-browser-"));
const server=createServer(async(req,res)=>{
 try{
  const pathname=new URL(req.url,"http://localhost").pathname;
  let path=resolve(root,"."+decodeURIComponent(pathname)+(pathname.endsWith("/")?"index.html":""));
  if(!path.startsWith(root+sep))return res.writeHead(403).end();
  const body=await readFile(path);
  const types={html:"text/html",css:"text/css",js:"text/javascript"};
  res.writeHead(200,{"Content-Type":types[path.split(".").pop()]||"text/plain"}).end(body);
 }catch{res.writeHead(404).end()}
});
await new Promise(r=>server.listen(0,"127.0.0.1",r));
const base="http://127.0.0.1:"+server.address().port;
const browser=spawn(browserPath,[
 "--no-sandbox","--headless","--disable-gpu","--disable-dev-shm-usage",
 "--no-first-run","--no-default-browser-check","--user-data-dir="+dir,
 "--remote-debugging-port=0","about:blank"
],{stdio:["ignore","ignore","pipe"]});
let stderr="",spawnError;
browser.stderr.on("data",chunk=>{stderr=(stderr+String(chunk)).slice(-6000)});
browser.on("error",error=>{spawnError=error});
let socket,seq=0;const slots=new Map(),errors=[];
try{
 const port=await (async()=>{
  const deadline=Date.now()+30000;
  while(Date.now()<deadline){
   if(spawnError)throw Error("Cannot launch "+browserPath,{cause:spawnError});
   if(browser.exitCode!==null||browser.signalCode!==null)break;
   const info=await readFile(join(dir,"DevToolsActivePort"),"utf8").catch(()=>null);
   const port=info?.split("\n")[0];
   if(port&&/^\d+$/.test(port))return port;
   await sleep(100);
  }
  throw Error("Chromium did not start (exit "+browser.exitCode+", signal "+browser.signalCode+")\n"+stderr);
 })();
 const [tab]=await(await fetch("http://127.0.0.1:"+port+"/json/list")).json();
 socket=new WebSocket(tab.webSocketDebuggerUrl);
 await new Promise((ok,fail)=>{socket.addEventListener("open",ok,{once:true});socket.addEventListener("error",fail,{once:true})});
 socket.addEventListener("message",e=>{const m=JSON.parse(e.data);if(m.method==="Runtime.exceptionThrown")errors.push(m.params.exceptionDetails.text);if(slots.has(m.id)){const [ok,fail]=slots.get(m.id);slots.delete(m.id);m.error?fail(Error(m.error.message)):ok(m.result)}});
 const cdp=(method,params={})=>new Promise((ok,fail)=>{const id=++seq;slots.set(id,[ok,fail]);socket.send(JSON.stringify({id,method,params}))});
 const expr=async expression=>{const r=await cdp("Runtime.evaluate",{expression,returnByValue:true,awaitPromise:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value};
 const go=async (route,tag)=>{await cdp("Page.navigate",{url:base+route});for(let j=0;j<100;j++){try{if(await expr("location.pathname==="+JSON.stringify(route)+" && !!customElements.get("+JSON.stringify(tag)+") && !!document.querySelector("+JSON.stringify(tag)+")?.shadowRoot"))return}catch{}await sleep(40)}throw Error("Route not ready: "+route)};
 const key=async(key,code=key,v=0)=>{for(const type of ["rawKeyDown","keyUp"])await cdp("Input.dispatchKeyEvent",{type,key,code,windowsVirtualKeyCode:v,nativeVirtualKeyCode:v})};
 const inspect=(m,s)=>expr("(()=>{const e=document.querySelector('cinder-"+m+"');const b=e.shadowRoot.querySelector('input,button,select');return "+s+"})()");
 await cdp("Runtime.enable");
 await cdp("Page.bringToFront");
 await cdp("Emulation.setFocusEmulationEnabled",{enabled:true});
 await go("/","cinder-lantern");
 assert.equal(await expr("document.querySelectorAll('main section').length"),5);
 await inspect("lantern","(b.focus(),window.ev=[],e.addEventListener('cinder-change',x=>ev.push(x.detail.value)),null)");
 assert.equal(await inspect("lantern","e.shadowRoot.activeElement === b"),true);
 await key("ArrowRight","ArrowRight",39);
 assert.equal(await inspect("lantern","e.value"),63);
 assert.deepEqual(await expr("ev"),[63]);
 assert.equal(await inspect("lantern","e.raf!==0"),true);
 await sleep(420);
 assert.equal(await inspect("lantern","e.frame"),63);
 assert.equal(await inspect("lantern","e.raf"),0);
 await cdp("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:2,mobile:true});
 await cdp("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"reduce"}]});
 for(const m of ["lantern","shutter","storyboard","registration","matte-wipe"]){
  await go("/"+m+"/","cinder-"+m);
  assert.equal(await expr("document.documentElement.scrollWidth <= innerWidth"),true);
  assert.equal(await expr("['lantern','shutter','storyboard','registration','matte-wipe'].filter(m=>customElements.get('cinder-'+m)).length"),1);
  const before=await inspect(m,"e.canvas.toDataURL()");
  await inspect(m,"(b.focus(),null)");
  if(m==="lantern")await key("End","End",35);
  if(m==="shutter")await key(" ","Space",32);
  if(m==="storyboard"){await key("End","End",35);await key("Enter","Enter",13);}
  if(m==="registration")await key("Home","Home",36);
  if(m==="matte-wipe")await key("End","End",35);
  assert.equal(await inspect(m,"e.value"),({lantern:100,shutter:1,storyboard:3,registration:-16,"matte-wipe":100})[m],m);
  assert.notEqual(await inspect(m,"e.canvas.toDataURL()"),before,m);
  assert.equal(await inspect(m,"e.raf"),0,m);
 }
 await go("/shutter/","cinder-shutter");
 await cdp("Emulation.setTouchEmulationEnabled",{enabled:true,maxTouchPoints:1});
 const [tapX,tapY]=await inspect("shutter","(b.scrollIntoView({block:'center'}), [b.getBoundingClientRect().x+b.offsetWidth/2,b.getBoundingClientRect().y+b.offsetHeight/2])");
 await cdp("Input.dispatchTouchEvent",{type:"touchStart",touchPoints:[{x:tapX,y:tapY}]});
 await cdp("Input.dispatchTouchEvent",{type:"touchEnd",touchPoints:[]});
 await sleep(70);
 assert.equal(await inspect("shutter","e.value"),1);
 assert.equal(await inspect("shutter","e.raf"),0);
 await cdp("Emulation.setTouchEmulationEnabled",{enabled:false});
 await cdp("Emulation.setDeviceMetricsOverride",{width:1100,height:840,deviceScaleFactor:1,mobile:false});
 await cdp("Emulation.setEmulatedMedia",{features:[{name:"prefers-reduced-motion",value:"no-preference"}]});
 await go("/shutter/","cinder-shutter");
 const shutterPhases=await inspect("shutter",`(()=>{
  let time=0,id=0,queued=new Map();
  Object.defineProperty(performance,"now",{value:()=>time});
  window.requestAnimationFrame=fn=>(queued.set(++id,fn),id);
  window.cancelAnimationFrame=n=>queued.delete(n);
  const run=t=>{time=t;const batch=[...queued.values()];queued.clear();batch.forEach(fn=>fn(time))};
  const original=e.canvas.toDataURL();
  const changes=[];e.addEventListener("cinder-change",event=>changes.push(event.detail.value));
  b.click();run(80);
  const unlatchesFirst=e.latch>0&&e.frame===0;
  run(326);
  const partial=e.frame>0&&e.frame<1;
  const changed=e.canvas.toDataURL()!==original;
  const reversalStart=e.frame;
  b.click();run(327);
  const reversalContinuous=e.frame===reversalStart;
  run(801);
  const reseatsAfterTravel=e.frame===0&&e.latch>0;
  run(900);
  const settled=e.frame===0&&e.latch===0&&e.raf===0&&queued.size===0&&e.canvas.toDataURL()===original;
  return {unlatchesFirst,partial,changed,reversalContinuous,reseatsAfterTravel,settled,changes};
 })()`);
 assert.deepEqual(shutterPhases,{unlatchesFirst:true,partial:true,changed:true,reversalContinuous:true,reseatsAfterTravel:true,settled:true,changes:[1,0]});
 await go("/storyboard/","cinder-storyboard");
 const cels=await inspect("storyboard",`(()=>{
  let time=0,id=0,queued=new Map();
  Object.defineProperty(performance,"now",{value:()=>time});
  window.requestAnimationFrame=fn=>(queued.set(++id,fn),id);
  window.cancelAnimationFrame=n=>queued.delete(n);
  const run=t=>{time=t;const batch=[...queued.values()];queued.clear();batch.forEach(fn=>fn(time))};
  const initial=e.canvas.toDataURL();
  const changes=[];e.addEventListener("cinder-change",event=>changes.push(event.detail.value));
  b.selectedIndex=2;b.dispatchEvent(new Event("change"));
  run(165);
  const held=e.frame===0&&e.value===2&&e.canvas.toDataURL()!==initial;
  run(264);
  const cut=e.frame===2&&e.raf!==0;
  run(499);
  const rest=e.frame===2&&e.raf===0&&queued.size===0;
  const stills=[];
  for(let i=0;i<4;i++){e.value=i;time+=500;run(time);stills.push(e.canvas.toDataURL())}
  return {held,cut,rest,unique:new Set(stills).size,changes};
 })()`);
 assert.deepEqual(cels,{held:true,cut:true,rest:true,unique:4,changes:[2]});
 for(const m of ["registration","matte-wipe"]){
  await go("/"+m+"/","cinder-"+m);
  const start=await inspect(m,"e.value");
  const before=await inspect(m,"e.canvas.toDataURL()");
  await inspect(m,"(b.focus(),window.events=[],e.addEventListener('cinder-change',x=>events.push([x.detail.value,x.bubbles,x.composed])),null)");
  await key("End","End",35);
  const target=m==="registration"?16:100;
  assert.deepEqual(await expr("events"),[[target,true,true]],m);
  assert.equal(await inspect(m,"e.value"),target,m);
  assert.equal(await inspect(m,"e.raf!==0"),true,m);
  await sleep(145);
  const middle=await inspect(m,"e.frame");
  assert.ok(middle>start&&middle<target,m);
  assert.notEqual(await inspect(m,"e.canvas.toDataURL()"),before,m);
  await sleep(550);
  assert.equal(await inspect(m,"e.frame"),target,m);
  assert.equal(await inspect(m,"e.raf"),0,m);
 }
 await go("/examples/cel-notes/","cinder-registration");
 assert.equal(await expr("document.querySelector('#latest').textContent"),"No native edits yet.");
 await inspect("registration","(b.focus(),null)");
 await key("End","End",35);
 assert.equal(await expr("document.querySelector('#latest').textContent"),"Film offset changed to 16.");
 await expr("document.querySelector('#reset').click()");
 assert.equal(await inspect("registration","e.value"),0);
 assert.equal(await expr("document.querySelector('#values').textContent"),"Film offset: 0; matte: 30%.");
 assert.equal(await expr("document.querySelector('#latest').textContent"),"Study reset without a native edit.");
 assert.deepEqual(errors,[]);
 console.log("Chromium: gallery and five isolated routes passed; keyboard, changed art, idle animation, 390px layout, reduced motion, no exceptions.");
}finally{
 socket?.close();browser.kill();server.close();await sleep(200);await rm(dir,{recursive:true,force:true,maxRetries:3});
}
