/* Task A. Source-pixel coordinates; standalone classic script, no dependencies. */
(() => {
'use strict';
const source = new URL('../img/era-2025.webp', document.currentScript.src).href;
window.MOTION = window.MOTION || {};
window.MOTION['era-2025'] = (host, opt = {}) => {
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

 const bubble=cut('M1473 429Q1577 374 1675 421Q1742 458 1690 508Q1637 545 1551 537L1501 570L1521 527Q1468 513 1473 429Z');
 tick(t=>{let p=progress(t,1,.85);move(bubble,-25*(1-ease(p)),80*(1-ease(p)),.65+.35*ease(p),1590,480);opacity(bubble,p);});
 // Existing blank strips and tiles serve as the assembly material.
 const pieces=[[972,507,1040,350,teal],[1095,514,1340,185,cream],[1192,532,1780,274,teal],[1408,385,1505,110,cream],[1718,551,1840,345,teal]];
 pieces.forEach(([x,y,tx,ty,c],i)=>{const g=group();paper(rect(-28,-20,56,40,c,2,g));tick(t=>{let p=progress(t,1.8+i*.4,1.1);opacity(g,p>0&&p<1?Math.sin(p*Math.PI):0);move(g,x+(tx-x)*ease(p),y+(ty-y)*ease(p)-Math.sin(p*Math.PI)*70,1,0,0,(1-p)*35);});});
 // Clear only the interiors; original frames and paper edges stay in place.
 const interiors=[['M869 224L1184 181L1201 391L887 423Z','#185751',2.4],['M1253 65L1530 45L1530 261L1253 278Z','#F6E6C8',3.45],['M1605 187L1894 220L1870 385L1577 346Z','#F6E6C8',4.5]];
 interiors.forEach(([d,c,start])=>{const mask=patch(d,c);const original=cut(d);tick(t=>{const p=progress(t,start,1);opacity(mask,1-p);opacity(original,p);move(original,0,12*(1-p),.95+.05*ease(p),1400,250);});});
 [[1018,100],[1295,359],[1834,493]].forEach(([x,y],i)=>glint(x,y,5.4+i*.3));

 let stopped=false, frame=0, epoch=null;
 function render(t){for(const fn of tasks)fn(t);}
 if(opt.reduced){render(30); /* The exact original is the composed, motionless end state. */ svg.remove();}
 else {render(0); const run=now=>{if(stopped)return;if(epoch===null)epoch=now;render((now-epoch)/1000);frame=requestAnimationFrame(run);};frame=requestAnimationFrame(run);}
 return function stop(){if(stopped)return;stopped=true;if(frame)cancelAnimationFrame(frame);svg.remove();};
};
})();

/* v5: slide entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["era-2025"]=window.MOTION_VARIANT(window.MOTION["era-2025"],{"index": 8, "enter": "slide", "period": 12000, "x": 60, "y": 59});
