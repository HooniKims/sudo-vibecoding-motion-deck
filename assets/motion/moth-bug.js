/* Task A. Source-pixel coordinates; standalone classic script, no dependencies. */
(() => {
'use strict';
const source = new URL('../img/moth-bug.webp', document.currentScript.src).href;
window.MOTION = window.MOTION || {};
window.MOTION['moth-bug'] = (host, opt = {}) => {
 const NS='http://www.w3.org/2000/svg', W=1600, H=901;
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

 // Remove the two original moths with small local paper/machine plates.
 el('image',{href:new URL('motion/img/moth-bug-fix1-plate.webp',new URL('../',source)).href,width:W,height:H,preserveAspectRatio:'none'});
 [0,1,2].forEach(i=>{let x=867+i*205;const g=cut(`M${x} 414l69 0-16 77-57-4Z`);tick(t=>{const p=progress(t,1+i*.17,1.5);move(g,0, p>0&&p<1?Math.sin(p*Math.PI*6)*5:0);});});
 const lamp=circle(1276,181,17,coral);tick(t=>opacity(lamp,t>1.8&&t<3.1?.4+.6*Math.sin(t*17)**2:.15));
 const moth=group(),left=group(moth),right=group(moth);
 paper(path('M0 0Q-40-34-82-17Q-78 20-22 44L0 20Z','#EBC58C',left));
 paper(path('M0 0Q40-34 82-17Q78 20 22 44L0 20Z','#EBC58C',right));
 for(const side of [-1,1])for(let i=0;i<3;i++)circle(side*(28+i*18),i%2?11:0,6,coral,side<0?left:right);
 path('M-7 18Q-12-18 0-20Q12-18 7 35Q0 48-7 18',gold,moth);
 path('M-3-17Q-16-37-27-29M3-17Q16-37 27-29','none',moth).setAttribute('stroke',gold);
 tick(t=>{let p=ease(progress(t,2.8,2.6));let x=1120-145*p+Math.sin(p*Math.PI)*145,y=355+270*p-Math.sin(p*Math.PI)*190;
 move(moth,x,y,.42+.58*p);let flap=p<1?.35+.65*Math.abs(Math.sin(t*19)):1;left.setAttribute('transform',`scale(${flap} 1)`);right.setAttribute('transform',`scale(${flap} 1)`);});

 let stopped=false, frame=0, epoch=null;
 function render(t){for(const fn of tasks)fn(t);}
 if(opt.reduced){render(30); /* The exact original is the composed, motionless end state. */ svg.remove();}
 else {render(0); const run=now=>{if(stopped)return;if(epoch===null)epoch=now;render((now-epoch)/1000);frame=requestAnimationFrame(run);};frame=requestAnimationFrame(run);}
 return function stop(){if(stopped)return;stopped=true;if(frame)cancelAnimationFrame(frame);svg.remove();};
};
})();

/* v5: fold entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["moth-bug"]=window.MOTION_VARIANT(window.MOTION["moth-bug"],{"index": 1, "enter": "fold", "period": 13500, "x": 67, "y": 47});
