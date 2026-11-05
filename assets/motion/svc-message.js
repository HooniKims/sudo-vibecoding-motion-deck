/* Task B — measured in the original 1920 × 1080 image.
 * Standalone classic script; no library, fetch, timer, or shared global helper.
 * A single owned rAF drives the timeline. stop() is idempotent.
 */
(function () {
  'use strict';
  const source = new URL('../img/svc-message.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['svc-message'] = function (host, opt) {
    opt = opt || {};
    const NS = 'http://www.w3.org/2000/svg';
    const uid = 'b-svc-message-' + Math.random().toString(36).slice(2);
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

    // Envelope (705,70)-(1162,415), arrow enters phone at (1390,687).
    const env=el('g',{filter:`url(#${sh})`});rect(950,280,122,83,C.cream,{rx:7},env);path('M 951 285 L 1011 326 L 1070 285 Z',C.coral,{},env);line('M 950 361 L 990 322 M 1072 361 L 1031 322','#DFCDB0',2,env);
    const bubbles=[
      'M 1572 194 L 1775 181 Q 1848 176 1833 256 Q 1830 283 1800 297 L 1823 332 L 1763 310 L 1570 318 Q 1515 313 1516 259 Q 1513 207 1572 194 Z',
      'M 1514 337 L 1698 327 Q 1765 324 1764 386 Q 1765 446 1700 452 L 1512 453 L 1456 477 L 1474 435 Q 1450 416 1456 378 Q 1462 345 1514 337 Z',
      'M 1554 472 L 1749 460 Q 1819 455 1818 521 Q 1816 554 1786 575 L 1804 603 L 1755 580 L 1547 581 Q 1491 578 1494 524 Q 1493 484 1554 472 Z',
      'M 1480 599 L 1666 591 Q 1730 589 1733 648 Q 1733 703 1673 710 L 1472 707 L 1414 728 L 1433 692 Q 1413 681 1415 652 Q 1413 610 1480 599 Z',
      'M 1501 728 L 1729 724 Q 1792 723 1791 788 Q 1788 829 1758 849 L 1775 884 L 1722 856 L 1495 849 Q 1441 846 1444 789 Q 1441 740 1501 728 Z'
    ].map(d=>paper(d,1350));
    const ring=el('g',{});[[728,478],[702,532],[810,455]].forEach(([x,y])=>line(`M ${x} ${y} l 22 19`,C.gold,8,ring));
    const handset=cut('M 752 614 Q 748 511 909 480 Q 1078 449 1167 523 Q 1200 553 1200 602 L 1192 639 Q 1147 674 1069 625 L 1054 570 Q 975 551 905 593 L 906 650 Q 863 695 784 692 Q 751 679 752 614 Z');
    tick(t=>{const q=p(t,1,3.7);let x,y;if(q<.48){const a=smooth(q/.48);x=mix(0,235,a);y=120*Math.sin(a*Math.PI);}else{const a=smooth((q-.48)/.52);x=mix(235,525,a);y=mix(120,380,a);}opacity(env,q>0&&q<1?Math.sin(q*Math.PI)*.98:0);trans(env,x,y,1-.45*q,15*Math.sin(q*Math.PI),1010,320);
      bubbles.forEach((n,i)=>opacity(n,1-ease(p(t,3.3+i*.45,3.85+i*.45))));
      opacity(ring,t<3?Math.pow(Math.sin(Math.max(0,t-1)*5),2)*.65:0);trans(handset,0,0,1,t>1&&t<2.5?Math.sin((t-1)*12)*.65:0,971,600);opacity(handset,t>1&&t<2.5?1:0);});

    const render=t=>updates.forEach(fn=>fn(t));
    if(opt.reduced){render(8);}else{
      const begin=performance.now(); render(0);
      const loop=now=>{if(stopped)return;render((now-begin)/1000);frame=requestAnimationFrame(loop);};
      frame=requestAnimationFrame(loop);
    }
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: zoom entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["svc-message"]=window.MOTION_VARIANT(window.MOTION["svc-message"],{"index": 12, "enter": "zoom", "period": 12000, "x": 60, "y": 35});
