/* Task B — measured in the original 1920 × 1080 image.
 * Standalone classic script; no library, fetch, timer, or shared global helper.
 * A single owned rAF drives the timeline. stop() is idempotent.
 */
(function () {
  'use strict';
  const source = new URL('../img/subj-english.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['subj-english'] = function (host, opt) {
    opt = opt || {};
    const NS = 'http://www.w3.org/2000/svg';
    const uid = 'b-subj-english-' + Math.random().toString(36).slice(2);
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

    // Papers converge at the actual book gutter (1430,861), above the illustrated hands.
    const starts=[[831,199],[1665,125],[1288,469],[884,597],[1598,539]];
    const docs=starts.map(([x,y])=>card(x-70,y-90,140,180));
    const paths=['M 849 228 Q 952 265 1025 362 Q 1190 356 1370 320 Q 1607 333 1784 445','M 898 483 Q 1104 478 1223 658 Q 1360 695 1430 861','M 1690 451 Q 1579 527 1534 649 Q 1470 759 1430 861'];
    const bridge=line(paths[0],'#FFF0A0',9);bridge.style.filter="drop-shadow(0 0 7px #e2b43f)";
    const travel=paths.map(d=>dotPath(d,'#FFF0A0',19));
    const glow=path('M 1179 774 Q 1315 764 1430 861 Q 1540 750 1669 729','none',{stroke:C.gold,'stroke-width':10,'stroke-linecap':'round'});
    tick(t=>{bridge.setAttribute("stroke-dasharray","55 250");bridge.setAttribute("stroke-dashoffset",-Math.max(0,t-1)*170);opacity(bridge,t<1?0:t<7?.85:.25);docs.forEach((n,i)=>{const [x,y]=starts[i],q=p(t,1+i*.65,4.2+i*.65),e=q*q;opacity(n,q>0&&q<1?Math.min(q*12,(1-q)*14):0);trans(n,(1430-x)*e,(855-y)*e-150*Math.sin(q*Math.PI),1-.92*e,(i%2?1:-1)*30*Math.sin(q*Math.PI),x,y);});travel.forEach((fn,i)=>fn(p(t,1.2+i*1.25,3.3+i*1.25)));draw(glow,p(t,5,6));opacity(glow,t>6?.4+.12*Math.sin((t-6)*.8):p(t,5,6)*.8);});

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
if(window.MOTION_VARIANT) window.MOTION["subj-english"]=window.MOTION_VARIANT(window.MOTION["subj-english"],{"index": 24, "enter": "zoom", "period": 12000, "x": 60, "y": 35});
