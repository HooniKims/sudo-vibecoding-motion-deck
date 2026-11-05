/* Task A. Source-pixel coordinates; standalone classic script, no dependencies. */
(() => {
'use strict';
const source = new URL('../img/punch-cards.webp', document.currentScript.src).href;
window.MOTION = window.MOTION || {};
window.MOTION['punch-cards'] = (host, opt = {}) => {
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
 // Two complete punch/read/stack cycles, then a quiet completed tableau.
 const card=group();rect(0,0,350,204,'#D9B77D',12,card);rect(0,0,344,196,'#F6E6C8',10,card);
 const holes=[];for(let r=0;r<3;r++)for(let c=0;c<8;c++)holes.push(rect(28+c*39,30+r*52,14,23,teal,2,card));
 const scan=rect(0,12,12,172,'#FFF5A8',5,card);scan.style.filter='drop-shadow(0 0 9px #ffe19a)';
 const slot=path('M789 315L945 274L943 392L783 435Z','#093B3A');svg.insertBefore(slot,card);
 const lamp=circle(735,350,18,gold);
 tick(t=>{const local=t-1-(t>=4.4?3.4:0);const p=progress(local,2, .65),out=progress(local,2.65,.65);
 opacity(card,local>=0&&local<3.3?1:0);
 if(local<2.65)move(card,1040-240*p,400-87*p,1-.78*p,0,0,-4-12*p);
 else move(card,800+210*out,313+330*out,.22+.24*out,0,0,-16+23*out);
 holes.forEach((h,i)=>opacity(h,progress(local,.24+i*.068,.05)));
 scan.setAttribute('x',progress(local,1.9,.75)*325);opacity(scan,local>1.9&&local<2.65?1:0);
 opacity(lamp,local>2&&local<2.65?.5+.5*Math.sin(t*25)**2:.2);
 });
 for(let i=0;i<2;i++){const g=group();rect(0,0,180,100,cream,5,g);for(let j=0;j<9;j++)rect(15+j*17,25,7,13,teal,1,g);move(g,1000+i*18,650+i*20,1,0,0,8);tick(t=>opacity(g,progress(t,4.25+i*3.4,.15)));}
 const bubble=cut('M1125 143Q1428 117 1436 259Q1434 353 1276 356L1270 395L1223 363Q1121 339 1125 143Z');
 tick(t=>move(bubble,0,0,1+.07*Math.sin(progress(t,7.6,.8)*Math.PI),1280,275));

 let stopped=false, frame=0, epoch=null;
 function render(t){for(const fn of tasks)fn(t);}
 if(opt.reduced){render(30); /* The exact original is the composed, motionless end state. */ svg.remove();}
 else {render(0); const run=now=>{if(stopped)return;if(epoch===null)epoch=now;render((now-epoch)/1000);frame=requestAnimationFrame(run);};frame=requestAnimationFrame(run);}
 return function stop(){if(stopped)return;stopped=true;if(frame)cancelAnimationFrame(frame);svg.remove();};
};
})();

/* v5: pop entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["punch-cards"]=window.MOTION_VARIANT(window.MOTION["punch-cards"],{"index": 3, "enter": "pop", "period": 16500, "x": 81, "y": 35});
