/* Task C. Coordinates measured against the original 1600 × 901 artwork.
 * Local SVG image fragments preserve the source paper texture. No dependencies. */
(function () {
  'use strict';
  const src = new URL('../img/make-quiz.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['make-quiz'] = function (host, opt) {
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

    const cards=[{x:932,y:230,w:129,h:129,a:4},{x:1071,y:235,w:120,h:130,a:5},{x:1205,y:241,w:126,h:132,a:4},{x:916,y:376,w:124,h:132,a:5},{x:1056,y:385,w:127,h:136,a:4},{x:1201,y:393,w:127,h:139,a:5}];
    const layers=cards.map((c,i)=>{
      const g=group(); move(g,0,0,c.a,c.x+c.w/2,c.y+c.h/2);
      rect(c.x-3,c.y-3,c.w+6,c.h+6,'#145755',15,g);
      const flip=group(g); const back=group(flip);
      rect(c.x,c.y,c.w,c.h,'#4d9690',14,back);
      const stripes=group(back);stripes.setAttribute('clip-path',clip(`M${c.x+8} ${c.y+7}H${c.x+c.w-8}V${c.y+c.h-7}H${c.x+8}Z`));
      for(let j=-130;j<150;j+=25)path(`M${c.x+j} ${c.y+c.h}l130 -130`,'none',stripes, {stroke:'#83b8a8','stroke-width':7});
      const face=group(flip);rect(c.x,c.y,c.w,c.h,'#f9e9c9',14,face);
      const cx=c.x+c.w/2,cy=c.y+c.h/2;
      if(i%3===0) {path(`M${cx} ${cy-20}C${cx-50} ${cy-48} ${cx-45} ${cy+45} ${cx-12} ${cy+43}Q${cx} ${cy+35} ${cx+12} ${cy+43}C${cx+45} ${cy+45} ${cx+50} ${cy-48} ${cx} ${cy-20}`,'#F0654A',face);path(`M${cx} ${cy-22}q-4 -25 16 -28q16 0 8 12q-10 12 -24 16`,'#E2B43F',face);}
      else if(i%3===1)path(`M${cx-29} ${cy+40}q-17 -12 -6 -34l10 -17l-1 -25l15 11l17 -9l12 21q20 31 -5 54Z`,'#0F5C5A',face);
      else {let d='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,r=k%2?21:47;d+=(k?'L':'M')+(cx+Math.cos(a)*r)+' '+(cy+Math.sin(a)*r);}path(d+'Z','#E2B43F',face);}
      return {flip,back,face,c};
    });
    const heart=group();path('M1143 153C1115 118 1090 159 1143 192C1197 157 1170 119 1143 153Z','#f27a5d',heart);
    const crack=path('M1141 139l-7 17l14 8l-13 19','none',heart,{stroke:'#f9e9c9','stroke-width':5,'stroke-linejoin':'round'});
    function draw(t){layers.forEach(({flip,back,face,c},i)=>{const p=phase(t,1+i*.48,.65);opacity(back,p<.5?1:0);opacity(face,p>=.5?1:0);move(flip,0,0,0,c.x+c.w/2,c.y+c.h/2,Math.max(.035,Math.abs(1-2*p)),1);});opacity(crack,phase(t,2.5,.3)*(1-phase(t,4.8,.6)));move(heart,0,0,0,1143,163,1+.055*Math.sin(phase(t,4.8,.8)*Math.PI));}

    let frame=0, stopped=false, start=null;
    function tick(now) {if(stopped)return;if(start===null)start=now;draw(reduced?8:(now-start)/1000);if(!reduced && (now-start < 8000 || 'make-quiz' === 'make-dday'))frame=requestAnimationFrame(tick);}
    if(reduced)draw(8);else {draw(0);frame=requestAnimationFrame(tick);}
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: pop entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["make-quiz"]=window.MOTION_VARIANT(window.MOTION["make-quiz"],{"index": 15, "enter": "pop", "period": 16500, "x": 81, "y": 35});
