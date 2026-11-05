/* Task A. Source-pixel coordinates; standalone classic script, no dependencies. */
(() => {
'use strict';
const source = new URL('../img/era-1843.webp', document.currentScript.src).href;
window.MOTION = window.MOTION || {};
window.MOTION['era-1843'] = (host, opt = {}) => {
 const NS='http://www.w3.org/2000/svg', W=1920, H=1081;
 const svg=document.createElementNS(NS,'svg');
 svg.setAttribute('viewBox',`0 0 ${W} ${H}`); svg.setAttribute('preserveAspectRatio','xMaxYMid slice');
 svg.setAttribute('aria-hidden','true'); Object.assign(svg.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
 host.appendChild(svg); const defs=document.createElementNS(NS,'defs'); svg.appendChild(defs);
 const uid='ma'+Math.random().toString(36).slice(2); let serial=0;
 function el(tag,a={},parent=svg){const n=document.createElementNS(NS,tag); for(const [k,v] of Object.entries(a))n.setAttribute(k,v); parent.appendChild(n);return n;}
 const texture=el('filter',{id:uid+'paper',x:'-5%',y:'-5%',width:'110%',height:'110%'},defs);
 el('feTurbulence',{type:'fractalNoise',baseFrequency:'.75',numOctaves:3,seed:7,result:'noise'},texture);
 el('feColorMatrix',{in:'noise',type:'saturate',values:0,result:'gray'},texture);
 el('feComposite',{in:'gray',in2:'SourceGraphic',operator:'in',result:'grain'},texture);
 el('feBlend',{in:'SourceGraphic',in2:'grain',mode:'soft-light'},texture);
 const cream='#F6E6C8', teal='#0F5C5A', coral='#F0654A', gold='#E2B43F';
 const group=(parent=svg)=>el('g',{},parent);
 const rect=(x,y,w,h,fill,r=0,p=svg)=>el('rect',{x,y,width:w,height:h,rx:r,fill},p);
 const circle=(x,y,r,fill,p=svg)=>el('circle',{cx:x,cy:y,r,fill},p);
 const path=(d,fill,p=svg)=>el('path',{d,fill},p);
 const paper=n=>{n.setAttribute('filter',`url(#${uid}paper)`);return n;};
 function clip(shape,parent=svg){const id=uid+(serial++),c=el('clipPath',{id,clipPathUnits:'userSpaceOnUse'},defs);c.appendChild(shape);const g=el('g',{'clip-path':`url(#${id})`},parent);return g;}
 function shape(d){const n=document.createElementNS(NS,'path');n.setAttribute('d',d);return n;}
 function cut(d,parent=svg){const outer=group(parent),g=clip(shape(d),outer);el('image',{href:source,x:0,y:0,width:W,height:H},g);return outer;}
 function patch(d,fill){return paper(path(d,fill));}
 function blank(d){const g=clip(shape(d));const id=uid+(serial++);const p=el('pattern',{id,patternUnits:'userSpaceOnUse',width:400,height:H},defs);el('image',{href:source,x:0,y:0,width:W,height:H},p);rect(0,0,W,H,`url(#${id})`,0,g);return g;}
 function move(n,x=0,y=0,s=1,cx=0,cy=0,r=0){n.setAttribute('transform',`translate(${x} ${y}) translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(${-cx} ${-cy})`);}
 const opacity=(n,v)=>n.setAttribute('opacity',Math.max(0,Math.min(1,v)));
 const progress=(t,start,duration)=>Math.max(0,Math.min(1,(t-start)/duration));
 const ease=p=>1-Math.pow(1-p,3);
 const tasks=[]; const tick=fn=>tasks.push(fn);
 function pop(n,start,cx,cy,duration=.65){tick(t=>{let p=progress(t,start,duration);opacity(n,p);move(n,0,25*(1-ease(p)),.8+.2*ease(p),cx,cy);});}
 function glint(x,y,start=6){const g=group();path(`M ${x-10} ${y} Q ${x} ${y-2} ${x} ${y-14} Q ${x+2} ${y} ${x+10} ${y} Q ${x} ${y+2} ${x} ${y+14} Q ${x-2} ${y} ${x-10} ${y}`,cream,g);tick(t=>opacity(g,t<start?0:.15+.42*Math.pow(Math.sin((t-start)*.7),6)));}
 // Scene

 // Gear centres measured at (1666,380), (1642,473). Cover only their inner discs;
 // original tooth rings and the machine frame remain unobscured.
 [[1666,380,91,1],[1642,473,37,-1]].forEach(([x,y,r,dir])=>{
 const g=group();circle(x,y,r,'#174C48',g);circle(x,y,r-6,'none',g).setAttribute('stroke','#E8B65C');
 for(let i=0;i<6;i++){const a=i*Math.PI/3;el('line',{x1:x,y1:y,x2:x+Math.cos(a)*(r-6),y2:y+Math.sin(a)*(r-6),stroke:'#E9B360','stroke-width':r*.13},g);}
 circle(x,y,r*.24,'#EEBE68',g);circle(x,y,r*.09,teal,g);
 tick(t=>move(g,0,0,1,x,y,dir*(Math.max(0,Math.min(t-1,5))*75+Math.max(0,t-6)*3)));
 });
 for(let i=0;i<5;i++){const g=group();const x=1430+i*45,y=390-i*12;
 el('ellipse',{cx:x,cy:y,rx:23,ry:16,fill:coral,transform:`rotate(-20 ${x} ${y})`},g);
 path(`M${x+10} ${y}v-75q45 18 15 48q12-27-15-30`,coral,g);
 tick(t=>{const p=progress(t,1.1+i*.65,3.3);opacity(g,Math.min(p*8,(1-p)*5));move(g,p*100,-p*300);});}
 [[919,465],[1878,316]].forEach(([x,y])=>{const f=path(`M${x} ${y+22} Q${x-15} ${y} ${x} ${y-31} Q${x+15} ${y} ${x} ${y+22}`,'#FFE5A0');tick(t=>{opacity(f,.35+.15*Math.sin(t*3));move(f,Math.sin(t*2)*2,0,1,x,y,Math.sin(t*2)*3);});});
 glint(1833,695,4.8);

 let stopped=false, frame=0, epoch=null;
 function render(t){for(const fn of tasks)fn(t);}
 if(opt.reduced){render(30); /* The exact original is the composed, motionless end state. */ svg.remove();}
 else {render(0); const run=now=>{if(stopped)return;if(epoch===null)epoch=now;render((now-epoch)/1000);frame=requestAnimationFrame(run);};frame=requestAnimationFrame(run);}
 return function stop(){if(stopped)return;stopped=true;if(frame)cancelAnimationFrame(frame);svg.remove();};
};
})();

/* v5: zoom entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["era-1843"]=window.MOTION_VARIANT(window.MOTION["era-1843"],{"index": 0, "enter": "zoom", "period": 12000, "x": 60, "y": 35});
