/* Task A. Source-pixel coordinates; standalone classic script, no dependencies. */
(() => {
'use strict';
const source = new URL('../img/era-2022.webp', document.currentScript.src).href;
window.MOTION = window.MOTION || {};
window.MOTION['era-2022'] = (host, opt = {}) => {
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

 // Five measured bubble contours. A source-paper blank plate clears their
 // shadows and accent rays, leaving the keyboard and hands untouched.
 const plate=blank('M865 0H1848V655L1730 658L1420 658L1310 797L1006 735L977 668L877 668Z');
 const bubbles=[['M1001 548Q1210 516 1397 551Q1458 641 1409 696L1270 722L1306 786L1217 721Q1010 739 1001 652Z',1215,638,1.0,false],['M1310 416Q1526 386 1691 411Q1762 434 1745 536Q1733 581 1539 584L1430 643L1462 580Q1309 584 1310 492Z',1530,495,2.2,true],['M943 277Q1141 250 1356 268Q1425 292 1413 393Q1413 446 1276 450L1309 503L1203 447Q942 471 943 359Z',1180,354,3.4,false],['M1297 137Q1511 112 1706 126Q1806 143 1800 239Q1790 321 1513 327L1421 386L1450 324Q1296 338 1297 239Z',1540,222,4.6,true],['M918 0H1512Q1540 125 1465 155L1261 173L1298 238L1190 180Q912 202 912 83Z',1210,80,5.8,false]];
 bubbles.forEach(([d,x,y,start,ai])=>{const b=cut(d);pop(b,start,x,y,.65);if(ai){const dots=group();for(let i=0;i<3;i++){const c=circle(x-30+i*30,y,7,teal,dots);tick(t=>{opacity(c,.3+.6*Math.sin(t*7-i*.7)**2);});}tick(t=>opacity(dots,t>start-.65&&t<start?1:0));}});
 tick(t=>opacity(plate,1-progress(t,6.45,.35)));

 let stopped=false, frame=0, epoch=null;
 function render(t){for(const fn of tasks)fn(t);}
 if(opt.reduced){render(30); /* The exact original is the composed, motionless end state. */ svg.remove();}
 else {render(0); const run=now=>{if(stopped)return;if(epoch===null)epoch=now;render((now-epoch)/1000);frame=requestAnimationFrame(run);};frame=requestAnimationFrame(run);}
 return function stop(){if(stopped)return;stopped=true;if(frame)cancelAnimationFrame(frame);svg.remove();};
};
})();

/* v5: fold entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["era-2022"]=window.MOTION_VARIANT(window.MOTION["era-2022"],{"index": 7, "enter": "fold", "period": 16500, "x": 81, "y": 47});
