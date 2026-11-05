/* Task B — measured in the original 1920 × 1080 image.
 * Standalone classic script; no library, fetch, timer, or shared global helper.
 * A single owned rAF drives the timeline. stop() is idempotent.
 */
(function () {
  'use strict';
  const source = new URL('../img/svc-phone.webp', document.currentScript.src).href;
  window.MOTION = window.MOTION || {};
  window.MOTION['svc-phone'] = function (host, opt) {
    opt = opt || {};
    const NS = 'http://www.w3.org/2000/svg';
    const uid = 'b-svc-phone-' + Math.random().toString(36).slice(2);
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

    // Five source objects and five destination tiles, measured independently.
    const shapes=[
      ['M 867 84 Q 983 43 1103 84 L 1112 152 L 1096 166 L 1100 240 L 876 250 L 872 163 Q 811 248 817 180 L 839 125 Z',990,175,1470,307],
      ['M 835 308 L 871 292 L 1037 291 L 1038 305 L 1070 308 L 1070 453 L 835 453 Z',950,374,1712,309],
      ['M 815 518 L 843 515 L 843 496 L 890 496 L 894 517 L 1058 517 L 1058 639 L 815 639 Z',938,568,1472,555],
      ['M 808 703 L 869 680 L 937 702 L 1006 682 L 1045 697 L 1045 819 L 1006 804 L 937 828 L 870 805 L 808 828 Z',926,755,1715,557],
      ['M 841 868 Q 842 855 864 855 L 988 855 Q 1007 855 1007 880 L 1006 1018 Q 1006 1038 986 1038 L 855 1038 Q 838 1038 838 1017 Z',924,945,1595,814]
    ];
    const movers=shapes.map(([d])=>cut(d));
    const tiles=[[1358,198,219,223],[1599,195,230,226],[1359,451,221,219],[1599,451,229,223],[1468,698,245,233]].map(([x,y,w,h])=>rect(x,y,w,h,'#F6E8CE',{rx:38}));
    tick(t=>{shapes.forEach(([d,x,y,tx,ty],i)=>{const q=p(t,1+i*.62,2.55+i*.62),e=smooth(q);opacity(movers[i],q>0&&q<1?Math.sin(q*Math.PI):0);trans(movers[i],(tx-x)*e,(ty-y)*e-65*Math.sin(q*Math.PI),1-.25*e,5*Math.sin(q*Math.PI),x,y);opacity(tiles[i],1-ease(p(t,2.3+i*.62,2.85+i*.62)));});});

    const render=t=>updates.forEach(fn=>fn(t));
    if(opt.reduced){render(8);}else{
      const begin=performance.now(); render(0);
      const loop=now=>{if(stopped)return;render((now-begin)/1000);frame=requestAnimationFrame(loop);};
      frame=requestAnimationFrame(loop);
    }
    return function stop(){if(stopped)return;stopped=true;cancelAnimationFrame(frame);svg.remove();};
  };
})();

/* v5: fold entrance + local light/ring + repeated narrative. */
if(window.MOTION_VARIANT) window.MOTION["svc-phone"]=window.MOTION_VARIANT(window.MOTION["svc-phone"],{"index": 13, "enter": "fold", "period": 13500, "x": 67, "y": 47});
