const fs=require('fs'),vm=require('vm'),path=require('path');
const names=['tool-chat','tool-agent','tool-builder','svc-message','svc-phone','svc-delivery','subj-korean','subj-math','subj-science','subj-english'];
const root=path.resolve(__dirname,'..');
function geometry(d){const tokens=d.match(/[MLQ]|-?\d*\.?\d+/g)||[];let i=0,x=0,y=0,pts=[];while(i<tokens.length){let c=tokens[i++];if(c==='M'||c==='L'){x=+tokens[i++];y=+tokens[i++];pts.push([x,y]);}else if(c==='Q'){const cx=+tokens[i++],cy=+tokens[i++],ex=+tokens[i++],ey=+tokens[i++];for(let j=1;j<=30;j++){let q=j/30;pts.push([(1-q)**2*x+2*(1-q)*q*cx+q*q*ex,(1-q)**2*y+2*(1-q)*q*cy+q*q*ey]);}x=ex;y=ey;}else throw Error('unsupported guide '+d);};let lengths=[0];for(let j=1;j<pts.length;j++)lengths.push(lengths[j-1]+Math.hypot(pts[j][0]-pts[j-1][0],pts[j][1]-pts[j-1][1]));return{pts,lengths,len:lengths.at(-1)};}
class Element {constructor(tag){this.tag=tag;this.attrs={};this.children=[];this.style={};}setAttribute(k,v){if(/NaN|Infinity/.test(String(v)))throw Error(k+' invalid '+v);this.attrs[k]=String(v);}appendChild(n){this.children.push(n);n.parent=this;return n;}remove(){this.parent.children=this.parent.children.filter(n=>n!==this);}getTotalLength(){return geometry(this.attrs.d).len;}getPointAtLength(l){const {pts,lengths}=geometry(this.attrs.d);let i=lengths.findIndex(v=>v>=l);if(i<=0)return{x:pts[0][0],y:pts[0][1]};let q=(l-lengths[i-1])/(lengths[i]-lengths[i-1]);return{x:pts[i-1][0]+q*(pts[i][0]-pts[i-1][0]),y:pts[i-1][1]+q*(pts[i][1]-pts[i-1][1])};}}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;');
function xml(n){return `<${n.tag} ${Object.entries(n.attrs).map(([k,v])=>`${k}="${esc(v)}"`).join(' ')}>${n.children.map(xml).join('')}</${n.tag}>`;}

// DOM model validates scheduling, attributes, instance ownership and teardown.
// It does not emulate browser compositing or replace a real browser visual check.
for(const name of names){
  let now=0,id=0;const jobs=new Map();
  const makeHost=()=>new Element('div');
  const context={window:{},document:{currentScript:{src:new URL('assets/motion/'+name+'.js','file://'+root+'/').href},createElementNS:(ns,t)=>new Element(t)},URL,
    performance:{now:()=>now},requestAnimationFrame:fn=>{jobs.set(++id,fn);return id;},cancelAnimationFrame:id=>jobs.delete(id)};
  vm.createContext(context);vm.runInContext(fs.readFileSync(path.join(root,'assets/motion',name+'.js'),'utf8'),context);
  const run=context.window.MOTION[name];
  const host=makeHost();let stop=run(host,{reduced:false});
  if(host.children[0].attrs.preserveAspectRatio!=='xMaxYMid slice')throw Error(name+' alignment');
  for(let i=0;i<=1080;i++){
    now=i*1000/60;const batch=[...jobs.values()];jobs.clear();batch.forEach(f=>f(now));
    if(jobs.size!==1)throw Error(name+' rAF count '+jobs.size);
  }
  stop();stop();if(jobs.size||host.children.length)throw Error(name+' normal teardown');
  for(const t of [0,900,2400,4500,5900]){
    const h=makeHost();now=0;const s=run(h,{});now=t;const batch=[...jobs.values()];jobs.clear();batch.forEach(f=>f(now));s();
    // A callback already dequeued before stop must not reschedule itself.
    batch.forEach(f=>f(now+16));if(jobs.size||h.children.length)throw Error(name+' interrupted teardown');
  }
  stop=run(host,{reduced:true});if(jobs.size)throw Error(name+' reduced motion frame');
  const frozen=xml(host);now+=5000;if(xml(host)!==frozen)throw Error(name+' reduced not static');stop();
  const h1=makeHost(),h2=makeHost();const s1=run(h1,{}),s2=run(h2,{});if(jobs.size!==2)throw Error(name+' instances');s1();if(jobs.size!==1||!h2.children.length)throw Error(name+' cross-instance cancellation');s2();
  if(jobs.size||h1.children.length||h2.children.length)throw Error(name+' final teardown');
  console.log('PASS '+name+' — 1,081 frames, five interruptions, reduced, re-entry, two instances, idempotent stop');
}
