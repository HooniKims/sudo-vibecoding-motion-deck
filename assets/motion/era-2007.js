/* Task A. Source-pixel coordinates; standalone classic script, no dependencies. */
(() => {
'use strict';
const source = new URL('../img/era-2007.webp', document.currentScript.src).href;
window.MOTION = window.MOTION || {};
window.MOTION['era-2007'] = (host, opt = {}) => {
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

 const objects=[['M873 133L943 113L941 98L1000 82L1028 102L1093 97L1134 263Q1136 283 1104 291L929 321L901 307Z',1000,210,1415,246],['M793 477L838 469L859 379L975 357L971 492L945 524L907 524L892 502L853 528L813 534L790 516Z',890,448,1505,423],['M741 689L832 622L914 642L1049 574L1093 754L952 826L878 811L773 856Z',917,718,1398,561]];
 objects.forEach(([d,x,y,tx,ty],i)=>{const g=cut(d);  tick(t=>{let p=progress(t,1+i*1.1,1.1);move(g,(tx-x)*ease(p),(ty-y)*ease(p)-Math.sin(p*Math.PI)*42,1-.8*p,x,y,p*8);opacity(g,p<1?1:0);});});
 [[1431,216,180,180],[1517,402,150,155],[1426,549,137,132],[1641,269,152,155],[1318,415,167,157],[1661,495,164,155],[1558,664,151,145]].forEach(([x,y,w,h],i)=>{
 const g=cut(`M${x-w/2} ${y-h/2}h${w}v${h}h${-w}Z`);tick(t=>{let p=progress(t,2+(i%3)*1.1+Math.floor(i/3)*.18,.7);move(g,0,-17*Math.sin(p*Math.PI),1+.055*Math.sin(p*Math.PI),x,y);});});
 glint(1411,850,6.2);

 let stopped=false, frame=0, epoch=null;
 function render(t){for(const fn of tasks)fn(t);}
 if(opt.reduced){render(30); /* The exact original is the composed, motionless end state. */ svg.remove();}
 else {render(0); const run=now=>{if(stopped)return;if(epoch===null)epoch=now;render((now-epoch)/1000);frame=requestAnimationFrame(run);};frame=requestAnimationFrame(run);}
 return function stop(){if(stopped)return;stopped=true;if(frame)cancelAnimationFrame(frame);svg.remove();};
};
})();

/* v5: zoom entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["era-2007"]=window.MOTION_VARIANT(window.MOTION["era-2007"],{"index": 6, "enter": "zoom", "period": 15000, "x": 74, "y": 35});
