/* Task C. Coordinates measured against the original 1600 × 901 artwork.
 * Local SVG image fragments preserve the source paper texture. No dependencies. */
(function () {
  'use strict';
  const src = new URL('../img/make-club.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['make-club'] = function (host, opt) {
    opt = opt || {};
    const NS = 'http://www.w3.org/2000/svg';
    const uid = 'mc-' + Math.random().toString(36).slice(2);
    const svg = document.createElementNS(NS, 'svg');
    Object.entries({viewBox:'0 0 1600 901',preserveAspectRatio:'xMaxYMid slice','aria-hidden':'true'}).forEach(([k,v])=>svg.setAttribute(k,v));
    Object.assign(svg.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none'});
    host.appendChild(svg);
    function el(tag, attrs={}, parent=svg) { const n=document.createElementNS(NS,tag); Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v)); parent.appendChild(n); return n; }
    const defs=el('defs'); let serial=0;
    const shadow=el('filter',{id:uid+'s',x:'-30%',y:'-30%',width:'160%',height:'170%'},defs);
    el('feDropShadow',{dx:1,dy:3,stdDeviation:2,'flood-color':'#093B3A','flood-opacity':.19},shadow);
    function group(parent=svg) { return el('g',{},parent); }
    function path(d,fill,parent=svg,extra={}) { return el('path',{d,fill,...extra},parent); }
    function rect(x,y,w,h,fill,rx=0,parent=svg) { return el('rect',{x,y,width:w,height:h,rx,fill},parent); }
    function clip(d) {const id=uid+(serial++);const c=el('clipPath',{id},defs);path(d,'white',c);return 'url(#'+id+')';}
    function piece(d,parent=svg) {const g=group(parent);g.setAttribute('clip-path',clip(d));el('image',{href:src,width:1600,height:901},g);return g;}
    // Sample a nearby source area through a stationary mask; edges follow object boundaries.
    function patch(d,dx,dy,parent=svg) {const g=group(parent);g.setAttribute('clip-path',clip(d));el('image',{href:src,width:1600,height:901,transform:`translate(${dx} ${dy})`},g);return g;}
    function move(n,x=0,y=0,a=0,cx=0,cy=0,sx=1,sy=sx) {n.setAttribute('transform',`translate(${x} ${y}) translate(${cx} ${cy}) rotate(${a}) scale(${sx} ${sy}) translate(${-cx} ${-cy})`);}
    function opacity(n,v){n.setAttribute('opacity',Math.max(0,Math.min(1,v)));}
    const clamp=v=>Math.max(0,Math.min(1,v));
    const ease=v=>{v=clamp(v);return v*v*(3-2*v);};
    const phase=(t,start,length)=>ease((t-start)/length);
    const reduced=!!opt.reduced;

    const viewport=group();viewport.setAttribute('clip-path',clip('M937 247L1237 261L1200 535L895 519Z'));
    path('M934 244L1240 259L1201 536L891 520Z','#f9e8c9',viewport);
    const content=group(viewport);
    // The original hero image and content tiles move inside the actual page edges.
    piece('M948 275L1214 287L1197 454L933 439Z',content);
    path('M932 458l116 8l-7 57l-119 -10Z','#a9c1a5',content);path('M1072 468l119 9l-8 58l-120 -10Z','#a9c1a5',content);
    for(let i=0;i<3;i++){const y=550+i*72;path(`M921 ${y}l260 15l-6 52l-263 -17Z`,i===1?'#e2b43f':'#90b7a4',content);path(`M941 ${y+17}l128 7`,'none',content,{stroke:'#f6f0e4','stroke-width':8,'stroke-linecap':'round'});}
    const lens=el('circle',{cx:780,cy:673,r:22,fill:'#f6f0e4',opacity:0});
    const strings=[];for(let i=0;i<4;i++)strings.push(path(`M${1438+i*9} 294L${1355+i*12} 584`,'none',svg,{stroke:'#f9e8c9','stroke-width':1.5,opacity:.6}));
    function draw(t){move(content,0,-178*phase(t,1.2,3.8));opacity(lens,.5*Math.sin(phase(t,3.7,.7)*Math.PI));strings.forEach((n,i)=>move(n,reduced?0:Math.sin(t*9+i)*.7*(1-phase(t,5.5,1)),0));}

    let frame=0, stopped=false, start=null;
    function tick(now) {if(stopped)return;if(start===null)start=now;draw(reduced?8:(now-start)/1000);if(!reduced && (now-start < 8000 || 'make-club' === 'make-dday'))frame=requestAnimationFrame(tick);}
    if(reduced)draw(8);else {draw(0);frame=requestAnimationFrame(tick);}
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: lift entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["make-club"]=window.MOTION_VARIANT(window.MOTION["make-club"],{"index": 17, "enter": "lift", "period": 13500, "x": 67, "y": 59});
