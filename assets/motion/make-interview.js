/* Task C. Coordinates measured against the original 1600 × 901 artwork.
 * Local SVG image fragments preserve the source paper texture. No dependencies. */
(function () {
  'use strict';
  const src = new URL('../img/make-interview.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['make-interview'] = function (host, opt) {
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

    patch('M1172 172H1362V447H1172Z',760,0);
    const timer=group();
    path('M1196 201C1193 267 1220 283 1250 307C1219 332 1195 349 1196 410M1336 201C1339 267 1312 283 1282 307C1313 332 1337 349 1336 410','none',timer,{stroke:'#176866','stroke-width':12});
    const top=path('M1217 256Q1266 265 1315 256Q1302 282 1266 305Q1231 282 1217 256Z','#f07854',timer);
    const bottom=path('M1213 403Q1218 381 1266 356Q1313 381 1320 403Z','#f07854',timer);
    const stream=path('M1266 304V393','none',timer,{stroke:'#f07854','stroke-width':10,'stroke-linecap':'round'});
    rect(1178,178,177,33,'#176866',15,timer);rect(1178,405,177,33,'#176866',15,timer);
    const bubble=piece('M774 174C878 157 1070 157 1122 224C1176 301 1121 392 1055 408Q974 420 901 407Q857 447 824 447L846 395C763 371 762 254 774 174Z');
    const dots=group();[0,1,2].forEach(i=>el('circle',{cx:919+i*39,cy:299,r:9,fill:'#0f5c5a',opacity:.65},dots));
    const lines=group();const bars=[0,1,2,3].map(i=>rect(840,240+i*34,i===3?145:220,12,'#0f5c5a',6,lines));
    function draw(t){const turn=phase(t,1,.85);move(timer,0,0,180*(1-turn),1266,308);const p=phase(t,1.9,4.2);move(top,0,0,0,1266,305,1,1-.98*p);move(bottom,0,0,0,1266,403,1,.12+.88*p);opacity(stream,t>=1.85&&t<6.1?1:0);const breath=Math.sin(phase(t,2.1,3.8)*Math.PI);move(bubble,0,-3*breath,0,959,310,1+.09*breath);opacity(dots,phase(t,2,.4)*(1-phase(t,3.4,.4)));bars.forEach((bar,i)=>{const q=phase(t,3.5+i*.5,.45);bar.setAttribute("width",(i===3?145:220)*q);opacity(bar,q);});stream.setAttribute("stroke-dasharray","9 7");stream.setAttribute("stroke-dashoffset",-t*75);}

    let frame=0, stopped=false, start=null;
    function tick(now) {if(stopped)return;if(start===null)start=now;draw(reduced?8:(now-start)/1000);if(!reduced && (now-start < 8000 || 'make-interview' === 'make-dday'))frame=requestAnimationFrame(tick);}
    if(reduced)draw(8);else {draw(0);frame=requestAnimationFrame(tick);}
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: fold entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["make-interview"]=window.MOTION_VARIANT(window.MOTION["make-interview"],{"index": 19, "enter": "fold", "period": 16500, "x": 81, "y": 47});
