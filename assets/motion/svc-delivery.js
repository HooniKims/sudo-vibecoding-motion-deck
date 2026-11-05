/* Task B — measured in the original 1920 × 1080 image.
 * Standalone classic script; no library, fetch, timer, or shared global helper.
 * A single owned rAF drives the timeline. stop() is idempotent.
 */
(function () {
  'use strict';
  const source = new URL('../img/svc-delivery.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['svc-delivery'] = function (host, opt) {
    opt = opt || {};
    const NS = 'http://www.w3.org/2000/svg';
    const uid = 'b-svc-delivery-' + Math.random().toString(36).slice(2);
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

    // Menu bowls (968,310)/(1341,270)/(1700,368); wheel hubs (1500,960)/(1735,961).
    const menus=[['M 829 216 L 1067 198 L 1111 348 L 1032 423 L 875 388 Z',968,310,1076,608],['M 1209 164 L 1441 163 L 1471 318 L 1379 369 L 1221 325 Z',1341,270,1256,614],['M 1567 258 L 1799 253 L 1822 413 L 1776 486 L 1588 423 Z',1700,368,1018,784]];
    const moving=menus.map(([d])=>cut(d));
    const covers=[path('M 1015 540 L 1174 542 L 1136 686 L 979 681 Z','#F9E8CD'),path('M 1191 546 L 1357 546 L 1322 699 L 1155 689 Z','#F9E8CD'),path('M 965 701 L 1123 711 L 1085 857 L 917 843 Z','#F9E8CD')];
    const bikeD='M 1397 765 L 1464 739 Q 1466 710 1510 714 L 1551 718 Q 1582 727 1580 749 L 1610 748 L 1643 778 Q 1686 753 1707 779 L 1746 765 Q 1774 759 1772 790 Q 1798 797 1798 839 L 1784 868 Q 1826 885 1828 915 L 1808 924 Q 1833 1017 1759 1037 Q 1680 1048 1667 978 L 1579 984 Q 1557 1038 1498 1037 Q 1426 1034 1435 958 L 1415 953 L 1422 910 L 1400 911 L 1389 859 Z';
    const plateGroup=el('g',{});
    const plateMaskId=uid+'-bike-mask';const pm=el('mask',{id:plateMaskId,maskUnits:'userSpaceOnUse',x:1340,y:680,width:540,height:400},defs);const pfid=uid+'-bike-soft';const pf=el('filter',{id:pfid},defs);el('feGaussianBlur',{stdDeviation:8},pf);rect(1370,709,479,345,'white',{rx:25,filter:`url(#${pfid})`},pm);plateGroup.setAttribute('mask',`url(#${plateMaskId})`);
    const bikePlate=paper('M 1340 680 H 1880 V 1080 H 1340 Z',1370,plateGroup);bikePlate.setAttribute('stroke-width',0);
    const roadPattern=uid+'-road';const rp=el('pattern',{id:roadPattern,width:20,height:20,patternUnits:'userSpaceOnUse'},defs);const rs=el('svg',{width:20,height:20,viewBox:'1850 900 20 20',overflow:'hidden'},rp);el('image',{href:source,width:1920,height:1080},rs);
    const road=el('g',{},plateGroup);path('M 1320 1016 L 1920 868 L 1920 1080 L 1320 1080 Z',`url(#${roadPattern})`,{},road);line('M 1380 1072 L 1910 935','#F6E6C9',19,road).setAttribute('stroke-dasharray','110 65');
    const bike=cut(bikeD);
    const box=cut('M 1407 765 L 1477 746 Q 1478 720 1501 723 L 1545 727 Q 1571 732 1566 753 L 1600 759 Q 1630 770 1627 794 L 1624 861 L 1558 885 L 1423 867 L 1414 807 Z');
    const spokes=el('g',{});[1500,1735].forEach(x=>{const g=el('g',{},spokes);[0,60,120].forEach(a=>{const l=line(`M ${x-27} 961 L ${x+27} 961`,'#E2B43F',5,g);l.setAttribute('transform',`rotate(${a} ${x} 961)`);});});
    const dust=[0,1,2,3].map(i=>circle(1441-i*20,994,9+i*3,C.cream));
    const streaks=el('g',{});[880,909,939].forEach((y,i)=>line(`M ${1300+i*10} ${y} h 83`,C.cream,7,streaks));
    tick(t=>{menus.forEach(([d,x,y,tx,ty],i)=>{const q=p(t,1+i*.5,2.6+i*.5),e=smooth(q);opacity(moving[i],q>0&&q<1?Math.sin(q*Math.PI):0);trans(moving[i],(tx-x)*e,(ty-y)*e,.95-.45*e,0,x,y);opacity(covers[i],1-ease(p(t,2.35+i*.5,2.8+i*.5)));});
      const q=p(t,3.5,4.3);opacity(box,q>0&&q<1?1:0);trans(box,0,-45*Math.sin(q*Math.PI));
      const drive=opt.reduced?0:p(t,4.3,6.5);const departure=ease(drive);trans(bike,departure*430,-departure*73);opacity(bike,opt.reduced?0:drive>0?1-p(t,6.1,6.5):0);opacity(plateGroup,opt.reduced?0:drive>0?1-p(t,6.8,7.5):0);opacity(spokes,drive>0&&drive<1?.6*Math.sin(drive*Math.PI):0);Array.from(spokes.children).forEach((g,i)=>trans(g,departure*430,-departure*73,1,drive*680,i?1735:1500,961));
      dust.forEach((n,i)=>{const d=p(t,4.3+i*.23,5.4+i*.23);opacity(n,Math.sin(d*Math.PI)*.6);trans(n,-100*d,15*d,1+d);});opacity(streaks,Math.sin(drive*Math.PI)*.55);trans(streaks,-drive*45,0);});

    const render=t=>updates.forEach(fn=>fn(t));
    if(opt.reduced){render(8);}else{
      const begin=performance.now(); render(0);
      const loop=now=>{if(stopped)return;render((now-begin)/1000);frame=requestAnimationFrame(loop);};
      frame=requestAnimationFrame(loop);
    }
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: slide entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["svc-delivery"]=window.MOTION_VARIANT(window.MOTION["svc-delivery"],{"index": 14, "enter": "slide", "period": 15000, "x": 74, "y": 59});
