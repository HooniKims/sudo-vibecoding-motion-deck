/* Task C. Coordinates measured against the original 1600 × 901 artwork.
 * Local SVG image fragments preserve the source paper texture. No dependencies. */
(function () {
  'use strict';
  const src = new URL('../img/make-timetable.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['make-timetable'] = function (host, opt) {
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

    // Empty cells are quadrilaterals: the board is tilted, not an axis-aligned grid.
    const cells=[['M763 295L899 286L905 373L769 383Z','#a9bd8a'],['M604 408L748 398L753 486L610 496Z','#e2b43f'],['M775 507L914 496L921 582L781 592Z','#f0654a'],['M939 600L1073 589L1080 676L946 687Z','#a9bd8a'],['M1234 478L1379 467L1387 554L1242 565Z','#f0654a']];
    const tiles=cells.map(([d,c])=>{const g=group();path(d,c,g, {filter:'url(#'+uid+'s)'});return g;});
    // Fill the actual cream destination beneath the held block. Keep the photographed hand intact.
    const target=path('M1075 381L1199 371L1206 458L1082 469Z','#f0654a');
    const held=group();path('M1143 369L1274 354L1282 440L1151 456Z','#f0654a',held);
    const rim=path('M1081 386L1193 377','none',svg,{stroke:'#f9e8c9','stroke-width':3,opacity:0});
    function draw(t){const p=phase(t,1.1,1.5);opacity(target,p);move(held,-70*p,12*p);opacity(held,1-phase(t,2.2,.4));opacity(rim,.6*Math.sin(p*Math.PI));tiles.forEach((g,i)=>{const q=phase(t,2.7+i*.48,.6);opacity(g,q>0?1:0);g.setAttribute("transform",`translate(0 ${-12*(1-q)})`);});}

    let frame=0, stopped=false, start=null;
    function tick(now) {if(stopped)return;if(start===null)start=now;draw(reduced?8:(now-start)/1000);if(!reduced && (now-start < 8000 || 'make-timetable' === 'make-dday'))frame=requestAnimationFrame(tick);}
    if(reduced)draw(8);else {draw(0);frame=requestAnimationFrame(tick);}
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: slide entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["make-timetable"]=window.MOTION_VARIANT(window.MOTION["make-timetable"],{"index": 20, "enter": "slide", "period": 12000, "x": 60, "y": 59});
