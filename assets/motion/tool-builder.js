/* Task B — measured in the original 1920 × 1080 image.
 * Standalone classic script; no library, fetch, timer, or shared global helper.
 * A single owned rAF drives the timeline. stop() is idempotent.
 */
(function () {
  'use strict';
  const source = new URL('../img/tool-builder.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['tool-builder'] = function (host, opt) {
    opt = opt || {};
    const NS = 'http://www.w3.org/2000/svg';
    const uid = 'b-tool-builder-' + Math.random().toString(36).slice(2);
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

    // Accordion runs x=880..1180; app content (1206,100)-(1866,484).
    const fold=cut('M 645 273 Q 640 125 812 128 Q 882 123 913 175 L 947 150 L 982 155 L 1019 112 L 1081 125 L 1176 46 L 1176 492 L 1080 452 L 1019 411 L 982 424 L 942 393 L 900 397 L 874 378 Q 817 411 741 395 L 651 439 L 687 367 Q 644 339 645 273 Z');
    const panels=[[1239,128,315,237],[1580,132,256,109],[1580,266,256,95],[1241,391,289,58],[1556,390,278,59]].map(([x,y,w,h])=>rect(x,y,w,h,'#F9E8CB',{rx:20}));
    const beams=[dotPath('M 1325 491 Q 1324 596 1290 603 Q 1140 702 954 601 Q 883 594 872 691'),dotPath('M 1325 491 Q 1325 589 1280 615 L 1278 708'),dotPath('M 1325 491 Q 1325 590 1290 603 Q 1438 702 1575 609 Q 1644 586 1657 692')];
    const screens=[path('M 773 731 Q 773 722 794 728 L 932 755 Q 948 760 942 777 L 926 847 L 755 826 Z','#093B3A'),rect(1187,756,176,107,'#093B3A'),path('M 1598 758 L 1753 725 L 1784 829 L 1621 856 Z','#093B3A')];
    tick(t=>{pulse(fold,t,1,1175,270,.025);panels.forEach((n,i)=>opacity(n,1-ease(p(t,1.8+i*.32,2.45+i*.32))));
      beams.forEach((fn,i)=>fn(p(t,3.5+i*.45,4.9+i*.45)));screens.forEach((n,i)=>opacity(n,.82*(1-ease(p(t,4.7+i*.45,5.35+i*.45)))));});

    const render=t=>updates.forEach(fn=>fn(t));
    if(opt.reduced){render(8);}else{
      const begin=performance.now(); render(0);
      const loop=now=>{if(stopped)return;render((now-begin)/1000);frame=requestAnimationFrame(loop);};
      frame=requestAnimationFrame(loop);
    }
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: lift entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["tool-builder"]=window.MOTION_VARIANT(window.MOTION["tool-builder"],{"index": 11, "enter": "lift", "period": 16500, "x": 81, "y": 59});
