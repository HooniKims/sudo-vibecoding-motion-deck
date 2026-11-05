/* Task A. Source-pixel coordinates; standalone classic script, no dependencies. */
(() => {
'use strict';
const source = new URL('../img/era-1969.webp', document.currentScript.src).href;
window.MOTION = window.MOTION || {};
window.MOTION['era-1969'] = (host, opt = {}) => {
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

 // Stack silhouette excludes Hamilton's hair, arm and skirt. The plate is behind
 // the rising source-paper slices, with the moon continued across its top.
 const silhouette='M1352 386L1391 345L1491 307Q1778 280 1815 322L1875 395L1881 1081H1058L1088 1018L1199 995L1250 897L1341 866L1348 756L1389 707L1407 676L1391 637L1351 598Z';
 const plate=el('image',{href:new URL('motion/img/era-1969-fix1-plate.webp',new URL('../',source)).href,width:W,height:H,preserveAspectRatio:'none'});
 const stack=group();const reveal=el('rect',{x:1030,y:1081,width:870,height:0},defs);const stackclip=clip(reveal,stack);cut(silhouette,stackclip);
 const sheets=[];for(let i=0;i<24;i++){const y=1055-i*28;const g=group();paper(path(`M1360 ${y}Q1600 ${y-20}1858 ${y+6}L1858 ${y+12}Q1600 ${y-11}1360 ${y+6}Z`,'#EBD4AD',g));sheets.push(g);}
 tick(t=>{let p=progress(t,1,4.3),height=785*Math.pow(p,1.55);reveal.setAttribute('y',1081-height);reveal.setAttribute('height',height);
 sheets.forEach((g,i)=>{let start=1+4.3*Math.pow((i+1)/24,1/1.55),q=progress(t,start-.2,.22);opacity(g,q>0&&q<1?1:0);move(g,(1-q)*30,-(1-q)*52);});
 opacity(plate,1);});
 // Rocket follows its existing diagonal, then settles back into the original composition.
 const rocket=cut('M864 205L908 141L950 135L1015 69L1073 43L1062 110L1010 200L1015 225L973 274L974 228L948 230L919 214Z');
 tick(t=>{let p=progress(t,5.4,1.7);move(rocket,180*p,-330*p);opacity(rocket,1-progress(t,6.7,.4));});
 const flame=path('M925 215Q897 247 892 279L928 253L918 287Q955 252 952 229Z','#FFD684');tick(t=>{const p=progress(t,5.4,1.7);move(flame,180*p,-330*p);opacity(flame,t>5.3&&t<6.9?(.6+.3*Math.sin(t*20))*(1-progress(t,6.7,.2)):0);});
 [[802,92],[1185,64],[1850,83],[1880,337]].forEach(([x,y],i)=>glint(x,y,6+i*.2));

 let stopped=false, frame=0, epoch=null;
 function render(t){for(const fn of tasks)fn(t);}
 if(opt.reduced){render(30); /* The exact original is the composed, motionless end state. */ svg.remove();}
 else {render(0); const run=now=>{if(stopped)return;if(epoch===null)epoch=now;render((now-epoch)/1000);frame=requestAnimationFrame(run);};frame=requestAnimationFrame(run);}
 return function stop(){if(stopped)return;stopped=true;if(frame)cancelAnimationFrame(frame);svg.remove();};
};
})();

/* v5: circle entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["era-1969"]=window.MOTION_VARIANT(window.MOTION["era-1969"],{"index": 4, "enter": "circle", "period": 12000, "x": 60, "y": 47});
