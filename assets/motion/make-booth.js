/* Task C. Coordinates measured against the original 1600 × 901 artwork.
 * Local SVG image fragments preserve the source paper texture. No dependencies. */
(function () {
  'use strict';
  const src = new URL('../img/make-booth.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['make-booth'] = function (host, opt) {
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

    // Ticket aperture and its paper contour, traced from x845..934 / y451..541.
    patch('M841 475H924V548H841Z',-220,0);
    const ticketClip=group();ticketClip.setAttribute('clip-path',clip('M858 460L932 462L918 562L834 559Z'));
    const ticket=group(ticketClip);path('M863 461L928 463L910 540L886 539Q880 525 871 539L845 537Z','#fae9c8',ticket);
    path('M863 461L928 463','none',svg,{stroke:'#3c3020','stroke-width':3});
    path('M1325 436L1456 439L1454 578L1324 578Z','#fae6c2');
    const bell=piece('M1330 442Q1352 432 1433 443L1450 558L1399 576L1326 551Z');
    // Only the leading silhouette moves, behind the two waiting figures.
    patch('M964 485H1068V579H964Z',-120,0);
    const person=group();path('M970 581Q976 560 1013 560Q1052 561 1058 604L1075 670L974 670Z','#256b6a',person);el('ellipse',{cx:1015,cy:533,rx:46,ry:43,fill:'#327b78'},person);
    const foreground=piece('M976 539C1036 535 1035 609 1010 631Q1044 660 1049 748L985 750L1008 829L846 829Q849 739 877 703C841 659 874 599 919 599Q916 552 976 539Z');
    function draw(t){move(ticket,0,-85*(1-phase(t,1,1.5)));const ring=phase(t,2.4,.3)*(1-phase(t,3.6,.7));move(bell,0,0,reduced?0:Math.sin(t*20)*8*ring,1398,450);const p=phase(t,3.3,1.5);move(person,25*p,-26*p,0,1014,670,1-.06*p);opacity(foreground,1);}

    let frame=0, stopped=false, start=null;
    function tick(now) {if(stopped)return;if(start===null)start=now;draw(reduced?8:(now-start)/1000);if(!reduced && (now-start < 8000 || 'make-booth' === 'make-dday'))frame=requestAnimationFrame(tick);}
    if(reduced)draw(8);else {draw(0);frame=requestAnimationFrame(tick);}
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: zoom entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["make-booth"]=window.MOTION_VARIANT(window.MOTION["make-booth"],{"index": 18, "enter": "zoom", "period": 15000, "x": 74, "y": 35});
