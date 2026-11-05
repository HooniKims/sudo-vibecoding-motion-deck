/* Task B — measured in the original 1920 × 1080 image.
 * Standalone classic script; no library, fetch, timer, or shared global helper.
 * A single owned rAF drives the timeline. stop() is idempotent.
 */
(function () {
  'use strict';
  const source = new URL('../img/tool-agent.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['tool-agent'] = function (host, opt) {
    opt = opt || {};
    const NS = 'http://www.w3.org/2000/svg';
    const uid = 'b-tool-agent-' + Math.random().toString(36).slice(2);
    let serial = 0, frame = 0, stopped = false;
    const svg = document.createElementNS(NS, 'svg');
    Object.entries({viewBox:'0 0 1920 1080',preserveAspectRatio:'xMaxYMid slice',
      'aria-hidden':'true',focusable:'false'}).forEach(([k,v]) => svg.setAttribute(k,v));
    Object.assign(svg.style,{position:'absolute',inset:'0',width:'100%',height:'100%',pointerEvents:'none',overflow:'hidden'});
    host.appendChild(svg);
    function el(tag, attrs, parent=svg) {
      const n=document.createElementNS(NS,tag);
      Object.entries(attrs||{}).forEach(([k,v])=>n.setAttribute(k,v)); parent.appendChild(n); return n;
    }
    const defs=el('defs');
    const sh=uid+'-shadow';
    const f=el('filter',{id:sh,x:'-30%',y:'-40%',width:'160%',height:'180%'},defs);
    el('feDropShadow',{dx:0,dy:5,stdDeviation:3,'flood-color':'#093B3A','flood-opacity':.18},f);
    const C={cream:'#F6F0E4',teal:'#0F5C5A',dark:'#093B3A',coral:'#F0654A',gold:'#E2B43F'};
    const clamp=x=>Math.max(0,Math.min(1,x));
    const p=(t,a,b)=>clamp((t-a)/(b-a));
    const ease=x=>1-Math.pow(1-clamp(x),3);
    const smooth=x=>{x=clamp(x);return x*x*(3-2*x);};
    const mix=(a,b,t)=>a+(b-a)*t;
    const opacity=(n,a)=>n.setAttribute('opacity',clamp(a));
    function trans(n,x=0,y=0,s=1,r=0,cx=0,cy=0){n.setAttribute('transform',`translate(${x} ${y}) translate(${cx} ${cy}) rotate(${r}) scale(${s}) translate(${-cx} ${-cy})`);}
    function path(d,fill,extra={},parent=svg){return el('path',{d,fill,...extra},parent);}
    function rect(x,y,w,h,fill,extra={},parent=svg){return el('rect',{x,y,width:w,height:h,rx:10,fill,...extra},parent);}
    function circle(x,y,r,fill,extra={},parent=svg){return el('circle',{cx:x,cy:y,r,fill,...extra},parent);}
    function clip(d){const id=uid+'-clip-'+serial++;const c=el('clipPath',{id},defs);path(d,'white',{},c);return `url(#${id})`;}
    function cut(d,parent=svg){const g=el('g',{},parent);const inner=el('g',{'clip-path':clip(d)},g);el('image',{href:source,width:1920,height:1080},inner);return g;}
    // Blank paper sampled from the image itself; source remains untouched.
    function paper(d,dx=700,parent=svg){const id=uid+'-paper-'+serial++;const pat=el('pattern',{id,x:dx,y:0,width:600,height:1080,patternUnits:'userSpaceOnUse'},defs);const tile=el('svg',{x:0,y:0,width:600,height:1080,viewBox:'0 0 600 1080',overflow:'hidden'},pat);el('image',{href:source,width:1920,height:1080},tile);return path(d,`url(#${id})`,{stroke:`url(#${id})`,'stroke-width':18,'stroke-linejoin':'round'},parent);}
    function line(d,color,width=9,parent=svg){return path(d,'none',{stroke:color,'stroke-width':width,'stroke-linecap':'round','stroke-linejoin':'round'},parent);}
    function draw(n,q){n.setAttribute('pathLength',1);n.setAttribute('stroke-dasharray','1');n.setAttribute('stroke-dashoffset',1-clamp(q));opacity(n,q>0?1:0);}
    function card(x,y,w=84,h=104,color=C.cream){const g=el('g',{filter:`url(#${sh})`});rect(x,y,w,h,color,{rx:5},g);path(`M ${x+w-23} ${y} L ${x+w-23} ${y+23} L ${x+w} ${y+23}`,'#E4D5BB',{},g);[0,1,2].forEach(i=>rect(x+13,y+36+i*16,w-28-i*5,6,C.teal,{rx:3,opacity:.6},g));return g;}
    function dotPath(d,color=C.gold,r=8){const guide=path(d,'none',{visibility:'hidden'});const dot=circle(0,0,r,color,{filter:`url(#${sh})`});const length=guide.getTotalLength();return q=>{const pt=guide.getPointAtLength(clamp(q)*length);dot.setAttribute('cx',pt.x);dot.setAttribute('cy',pt.y);opacity(dot,q>0&&q<1?1:0);};}
    function pulse(n,t,start,cx,cy,amount=.025){const q=p(t,start,start+.8);const s=1+Math.sin(q*Math.PI)*amount;trans(n,0,0,s,0,cx,cy);}
    const updates=[];
    function tick(fn){updates.push(fn);}

    // Folder mouth (900,200), open book (1145,740), play button (1700,323).
    const docs=[0,1,2].map(i=>card(884,160,73,98));
    const screen='M 1244 76 L 1588 98 L 1575 416 L 1500 436 L 1391 513 L 1232 507 L 1240 447 L 1227 398 L 1205 355 L 1211 257 Z';
    const screenTexture=uid+'-screen';const st=el('pattern',{id:screenTexture,width:90,height:80,patternUnits:'userSpaceOnUse'},defs);const ss=el('svg',{width:90,height:80,viewBox:'1600 100 90 80',overflow:'hidden'},st);el('image',{href:source,width:1920,height:1080},ss);
    const cover=path(screen,`url(#${screenTexture})`);
    const codeLayer=el('g',{'clip-path':clip(screen)});
    const codes=[[1230,105,250,65,C.gold],[1223,193,333,60,C.coral],[1217,281,248,60,'#9DC5AD'],[1210,369,281,60,'#A594C7'],[1301,443,139,45,C.gold]].map(([x,y,w,h,c])=>{
      const g=el('g',{filter:`url(#${sh})`},codeLayer);path(`M ${x+12} ${y} h ${w-24} q 12 0 12 12 v ${h-24} q 0 12 -12 12 h ${-w+80} v 14 h -53 v -14 h -15 q -12 0 -12 -12 v ${-h+24} q 0 -12 12 -12`,c,{},g);return g;});
    // Finger contact stays registered to the original fingertip; a compression ring conveys the press.
    const press=circle(1660,346,34,'none',{stroke:C.gold,'stroke-width':9});
    const shine=path('M 1220 67 L 1845 105 L 1831 547 L 1206 504 Z',C.cream,{'fill-opacity':.15});
    const armD='M 1193 594 L 1330 526 L 1485 442 Q 1510 418 1550 443 L 1600 367 Q 1634 333 1660 323 Q 1690 321 1683 348 L 1650 368 Q 1687 408 1646 454 L 1584 487 Q 1555 531 1514 522 L 1411 602 L 1231 650 Z';
    const arm=cut(armD);
    tick(t=>{docs.forEach((n,i)=>{const q=p(t,1+i*.4,2.4+i*.4);const e=smooth(q);opacity(n,q>0&&q<1?Math.sin(q*Math.PI):0);trans(n,235*e,550*e-130*Math.sin(q*Math.PI),1-.25*e,12*Math.sin(q*Math.PI),920,200);});
      opacity(cover,1-p(t,5.8,6.2));codes.forEach((n,i)=>{const q=ease(p(t,2.4+i*.42,2.9+i*.42));opacity(n,q*(1-p(t,5.8,6.2)));trans(n,35*(1-q),0);});
      const q=p(t,4.8,5.5);trans(arm,Math.sin(q*Math.PI)*5,-Math.sin(q*Math.PI)*4);opacity(arm,t>=4.8&&t<=5.5?1:0);
      opacity(press,q>0&&q<1?Math.sin(q*Math.PI)*.7:0);trans(press,0,0,1+.5*q,0,1660,346);opacity(shine,t>5.3&&t<6?Math.sin(p(t,5.3,6)*Math.PI):0);});

    const render=t=>updates.forEach(fn=>fn(t));
    if(opt.reduced){render(8);}else{
      const begin=performance.now(); render(0);
      const loop=now=>{if(stopped)return;render((now-begin)/1000);frame=requestAnimationFrame(loop);};
      frame=requestAnimationFrame(loop);
    }
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: circle entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["tool-agent"]=window.MOTION_VARIANT(window.MOTION["tool-agent"],{"index": 10, "enter": "circle", "period": 15000, "x": 74, "y": 47});
