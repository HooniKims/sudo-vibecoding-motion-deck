/* Task C. Coordinates measured against the original 1600 × 901 artwork.
 * Local SVG image fragments preserve the source paper texture. No dependencies. */
(function () {
  'use strict';
  const src = new URL('../img/make-dday.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['make-dday'] = function (host, opt) {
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

    const bars=[[544,634,105,214],[723,687,100,161],[893,725,98,123],[1060,762,97,86],[1224,788,95,60]];
    const blocks=bars.map(([x,y,w,h])=>{patch(`M${x-8} ${y-8}h${w+19}v${h+22}h-${w+19}Z`,x-400,0);const g=group();rect(x,y,w,h,'#176866',13,g).setAttribute('filter','url(#'+uid+'s)');return {g,x,y,w,h};});
    patch('M1381 718H1546V855H1381Z',1050,0);
    const check=path('M1405 775l40 47l73 -86','none',svg,{stroke:'#176866','stroke-width':31,'stroke-linecap':'round','stroke-linejoin':'round',pathLength:1,'stroke-dasharray':1});
    const flags=[[920,269],[1220,353],[1025,439]].map(([x,y])=>{patch(`M${x-4} ${y-4}h66v65h-66Z`,0,85);const g=group();path(`M${x+5} ${y+4}v50`,'none',g,{stroke:'#ed7552','stroke-width':7,'stroke-linecap':'round'});const f=path(`M${x+8} ${y+4}l47 1l-9 16l9 16l-47 -3Z`,'#F0654A',g);return {f,x,y};});
    function draw(t){blocks.forEach(({g,x,y,w,h},i)=>{const p=phase(t,1+i*.65,.8);move(g,0,0,0,x+w/2,y+h,1,(214*(1-p)+h*p)/h);});check.setAttribute('stroke-dashoffset',1-phase(t,4.8,.9));flags.forEach(({f,x,y},i)=>move(f,0,0,reduced?0:Math.sin(t*1.6+i)*2.1,x+8,y+18,1,reduced?1:1+Math.sin(t*1.6+i)*.035));}

    let frame=0, stopped=false, start=null;
    function tick(now) {if(stopped)return;if(start===null)start=now;draw(reduced?8:(now-start)/1000);if(!reduced && (now-start < 8000 || 'make-dday' === 'make-dday'))frame=requestAnimationFrame(tick);}
    if(reduced)draw(8);else {draw(0);frame=requestAnimationFrame(tick);}
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: circle entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["make-dday"]=window.MOTION_VARIANT(window.MOTION["make-dday"],{"index": 16, "enter": "circle", "period": 12000, "x": 60, "y": 47});
