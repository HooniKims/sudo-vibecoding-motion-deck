/* Task B — measured in the original 1920 × 1080 image.
 * Standalone classic script; no library, fetch, timer, or shared global helper.
 * A single owned rAF drives the timeline. stop() is idempotent.
 */
(function () {
  'use strict';
  const source = new URL('../img/subj-korean.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['subj-korean'] = function (host, opt) {
    opt = opt || {};
    const NS = 'http://www.w3.org/2000/svg';
    const uid = 'b-subj-korean-' + Math.random().toString(36).slice(2);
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

    // Ribbon destinations preserve the original irregular paper silhouettes.
    const ds=[
      'M 840 154 Q 875 103 991 110 L 1007 143 Q 1460 96 1759 130 L 1711 184 L 1754 254 Q 1458 225 1143 263 Q 851 295 840 244 Z',
      'M 793 287 Q 1111 301 1354 276 Q 1696 234 1778 300 L 1789 342 L 1736 418 Q 1500 390 1244 412 Q 1021 437 794 414 L 836 351 Z',
      'M 827 478 Q 865 430 970 435 L 987 464 Q 1504 417 1769 445 L 1719 501 L 1760 575 Q 1502 553 1213 581 Q 835 621 831 555 Z'];
    // Clean paper from the empty left margin is only applied beneath each ribbon.
    const bubbleInterior=el('g',{'clip-path':clip('M 738 366 C 733 155 946 36 1275 36 C 1600 26 1845 127 1853 350 C 1867 534 1767 615 1610 637 L 1563 690 L 1574 637 C 1345 653 993 672 819 578 C 758 536 733 457 738 366 Z')});
    const wash=paper('M 759 69 L 1827 69 L 1841 625 L 756 625 Z',760,bubbleInterior);
    const featherId=uid+'-feather';const feather=el('filter',{id:featherId,x:'-10%',y:'-20%',width:'120%',height:'140%'},defs);el('feGaussianBlur',{stdDeviation:14},feather);wash.setAttribute('filter',`url(#${featherId})`);
    const strips=ds.map(d=>cut(d));
    tick(t=>{strips.forEach((n,i)=>{const q=ease(p(t,1+i*.72,3.3+i*.72));const cy=[190,347,516][i];opacity(n,q);trans(n,(1-q)*(-120+i*95),(1-q)*(715-cy),.38+.62*q,(1-q)*[18,-17,11][i],1280,cy);opacity(wash,1-p(t,5.4,5.8));});});

    const render=t=>updates.forEach(fn=>fn(t));
    if(opt.reduced){render(8);}else{
      const begin=performance.now(); render(0);
      const loop=now=>{if(stopped)return;render((now-begin)/1000);frame=requestAnimationFrame(loop);};
      frame=requestAnimationFrame(loop);
    }
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: pop entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["subj-korean"]=window.MOTION_VARIANT(window.MOTION["subj-korean"],{"index": 21, "enter": "pop", "period": 13500, "x": 67, "y": 35});
