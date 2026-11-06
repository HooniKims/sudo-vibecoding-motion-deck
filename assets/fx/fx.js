/* v5 — local, cancellable screen effects. No effect advances the deck. */
(() => {
'use strict';
const compact=()=>matchMedia('(pointer:coarse)').matches||innerWidth<=1180;
const FX=window.FX={}, palette=['#0F5C5A','#F0654A','#E2B43F','#FFFCF5'];
const names=['scrapbook','labels','counter','timer','receipt','glossy','chat','session','gridwave','letterdrop','wordzoom','mask','marquee','confetti','sparkles','ink','tileflip','parallax','spotlight','scan','fold','underline','blobs','stickers'];
const defaults={cover:'glossy',map:'gridwave',chapter:'session',statement:'wordzoom',term:'labels',versus:'parallax',list:'receipt',grid:'tileflip',flow:'underline',example:'scrapbook',prompt:'chat',quiz:'timer',demo:'chat',spot:'scrapbook',timeline:'counter',gallery:'gridwave',sort:'receipt',movie:'spotlight',clear:'session',reveal:'fold',finale:'mask',study:'sparkles'};
window.FX_META={names,defaults,assign(slides){let last='';slides.forEach((s,i)=>{let n=s.fx||defaults[s.t]||'stickers';if(!s.fx&&n===last)n=names[(names.indexOf(n)+1+i%4)%names.length];s._fx=n;last=n;});}};
function context(el,opt={}) {
 const layer=document.createElement('div');layer.className='fx-layer';layer.setAttribute('aria-hidden','true');el.prepend(layer);
 const animations=[],restore=[],observers=[];let raf=0,dead=false;
 const add=(cls,html='',parent=layer)=>{const n=document.createElement('div');n.className=cls;n.innerHTML=html;parent.append(n);return n;};
 const animate=(n,frames,options={})=>{if(opt.reduced)return null;const a=n.animate(frames,{duration:1000,easing:'cubic-bezier(.2,.8,.2,1)',fill:'both',...options});animations.push(a);return a;};
 const targets=(selector,frames,options={})=>el.querySelectorAll(selector).forEach((n,i)=>animate(n,frames,{delay:i*110,...options}));
 const count=(n,target,fmt=v=>String(v),duration=1500)=>{const original=n.textContent;restore.push(()=>n.textContent=original);if(opt.reduced)return;n.textContent=fmt(0);const start=performance.now();const tick=t=>{if(dead)return;const p=Math.min(1,(t-start)/duration);n.textContent=fmt(Math.round(target*(1-(1-p)**3)));if(p<1)raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);};
 const stop=()=>{if(dead)return;dead=true;cancelAnimationFrame(raf);animations.forEach(a=>a.cancel());restore.forEach(f=>f());observers.forEach(o=>o.disconnect());layer.remove();};
 return {el,opt,layer,add,animate,targets,count,stop,observe(node,fn){const o=new MutationObserver(fn);o.observe(node,{attributes:true,attributeFilter:["class"]});observers.push(o);}};
}
const enter=[{opacity:0,transform:'translateY(75px) scale(.85)'},{opacity:1,transform:'none'}];
const cardSelector='.map-card,.vs-card,.cell,.gcard,.row,.ex>div,.srow,.q-opt';
const effect={
 scrapbook(c){c.targets(cardSelector+',.art',[{opacity:0,transform:'scale(1.15) rotate(-4deg)'},{opacity:1,transform:'scale(.98) rotate(1deg)',offset:.72},{opacity:1,transform:'none'}],{duration:1000});c.add('fx-tape tape-top');c.add('fx-tape tape-bottom');},
 labels(c){c.targets('.kicker,.tag,.term-eng,.ex-no,.clear-stage',[{opacity:0,transform:'scale(1.8) rotate(-12deg)'},{opacity:1,transform:'scale(.96) rotate(-3deg)',offset:.8},{opacity:1,transform:'rotate(-3deg)'}],{duration:650});c.targets('.hl',enter,{delay:500});effect.underline(c);},
 counter(c){const n=c.el.querySelector('.spot-y,[data-counter]');if(n){const original=n.textContent,num=parseInt(original.replace(/[^0-9]/g,''));if(num){const run=()=>c.count(n,num,v=>original.replace(/[\d,]+/,String(v)));const q=c.el.querySelector('.quiz');if(q){c.observe(q,()=>{if(q.classList.contains('shown'))run();});}else run();}}const d=c.add('fx-meter');[.35,.62,.85].forEach((h,i)=>{const bar=c.add('fx-bar','',d);bar.style.height=`${h*180}px`;c.animate(bar,[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],{delay:400+i*220,duration:1000});});c.animate(c.add('fx-delta','↗',d),enter,{delay:1300});},
 timer(c){const ring=c.add('fx-orbit','<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" stroke-width="4" stroke-dasharray="180 72"/></svg>');c.animate(ring,[{transform:'rotate(-90deg)'},{transform:'rotate(270deg)'}],{duration:12000,iterations:Infinity,easing:'linear'});},
 receipt(c){c.targets('.row,.srow,.vs-card', [{opacity:0,transform:'translateY(-50px) rotateX(-50deg)'},{opacity:1,transform:'none'}],{duration:700});const rows=c.el.querySelectorAll('.row,.srow,.vs-card').length;const total=c.add('fx-receipt-total',`<small>CHECKLIST</small><b>${rows} / ${rows}</b>`);c.count(total.querySelector('b'),rows,v=>`${v} / ${rows}`,rows*320+500);},
 glossy(c){['orb','cube','ring'].forEach((shape,i)=>{const n=c.add('fx-gloss '+shape);n.style.setProperty('--k',i);c.animate(n,[{transform:`translateY(22px) rotate(${i*15-10}deg)`},{transform:`translateY(-30px) rotate(${i*15+15}deg)`}],{duration:3800+i*700,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});});c.targets('.mega,.big,.spot-h',[{clipPath:'circle(0% at 50% 50%)'},{clipPath:'circle(100% at 50% 50%)'}],{duration:1300});},
 chat(c){c.targets('.pcard,.terminal',enter,{duration:800});c.targets('.pcard p,.terminal p',[{clipPath:'inset(0 0 100% 0)'},{clipPath:'inset(0 0 0% 0)'}],{delay:700,duration:2400,easing:'steps(12)'});c.targets('.chat-result',[{opacity:0,transform:'scale(1.6) rotate(-15deg)'},{opacity:1,transform:'rotate(-7deg)'}],{delay:2900,duration:500});},
 session(c){const prev=c.opt.previous;if(prev){const ghost=prev.cloneNode(true);ghost.className='fx-previous';ghost.removeAttribute('data-i');ghost.querySelectorAll('video,.motion,.fx-layer,.quiz-count').forEach(n=>n.remove());ghost.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));ghost.querySelectorAll('.step,.quiz').forEach(n=>n.classList.remove('step','quiz'));c.layer.append(ghost);}c.targets('.ghost-no,.clear-word', [{opacity:0,transform:'translateY(170px)'},{opacity:1,transform:'none'}],{duration:1200});c.targets('.chapter-text .line,.clear .line',enter,{delay:450,duration:1000});},
 gridwave(c){c.targets(cardSelector+',.art',[{opacity:0,transform:'scale(.5) rotate(8deg)'},{opacity:1,transform:'scale(1.04)',offset:.8},{opacity:1,transform:'none'}],{duration:900});},
 letterdrop(c){c.targets('h1 .ch,h2 .ch',[{opacity:0,transform:'translateY(-180px) rotate(-14deg)'},{opacity:1,transform:'translateY(12px)',offset:.75},{opacity:1,transform:'none'}],{duration:850});},
 wordzoom(c){c.targets('h1 .kw,h2 .kw',[{opacity:0,transform:'scale(1.4) translateY(20px)'},{opacity:1,transform:'none'}],{duration:900});},
 mask(c){c.targets('h1 .line,h2 .line,h1 .fl',[{clipPath:'inset(100% 0 0 0)',transform:'translateY(65px)'},{clipPath:'inset(0 0 0 0)',transform:'none'}],{duration:1100});},
 marquee(c){const n=c.add('fx-marquee','MAKE · THINK · CHECK · MAKE · THINK · CHECK');c.animate(n,[{transform:'translateX(0)'},{transform:'translateX(-45%)'}],{duration:22000,iterations:Infinity,easing:'linear'});},
 confetti(c){for(let i=0;i<(compact()?32:64);i++){const p=c.add('fx-confetti');p.style.background=palette[i%4];p.style.left=`${i%2?98:1}%`;p.style.top=`${10+(i*17)%80}%`;c.animate(p,[{opacity:0,transform:'scale(0)'},{opacity:1,offset:.15},{opacity:0,transform:`translate(${(i%2?-1:1)*(15+i%4*12)}px,${150+i%7*30}px) rotate(${i*37}deg)`}],{duration:2200+i%5*180,delay:i*24});}},
 sparkles(c){for(let i=0;i<(compact()?8:16);i++){const p=c.add('fx-star','✦');p.style.left=`${i%2?94:2}%`;p.style.top=`${10+(i*19)%80}%`;c.animate(p,[{opacity:.1,transform:'scale(.4) rotate(0deg)'},{opacity:.8,transform:'scale(1) rotate(90deg)'},{opacity:.1,transform:'scale(.4) rotate(180deg)'}],{duration:2600+i%4*400,delay:i*130,iterations:Infinity});}},
 ink(c){const n=c.add('fx-ink');c.animate(n,[{transform:'scale(0)',opacity:.6},{transform:'scale(1)',opacity:.12}],{duration:1700});},
 tileflip(c){c.targets(cardSelector+',.art',[{opacity:0,transform:'perspective(1000px) rotateY(80deg)'},{opacity:1,transform:'perspective(1000px) rotateY(0deg)'}],{duration:1000});},
 parallax(c){c.targets('.vs-card,.pcard,.book-wrap,.art',[{transform:'perspective(1500px) rotateY(-4deg) translateY(8px)'},{transform:'perspective(1500px) rotateY(4deg) translateY(-8px)'}],{duration:4000,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});},
 spotlight(c){const n=c.add('fx-light');c.animate(n,[{transform:'translateY(-150px)'},{transform:'translateY(550px)'}],{duration:6000,iterations:Infinity,direction:'alternate'});},
 scan(c){const n=c.add('fx-scan');c.animate(n,[{transform:'translateY(-100px)',opacity:0},{opacity:.4,offset:.2},{transform:'translateY(1080px)',opacity:0}],{duration:600});},
 fold(c){c.targets(cardSelector+',.art,.rv',[{opacity:0,transform:'perspective(1500px) rotateX(-65deg) scaleY(.4)',transformOrigin:'50% 100%'},{opacity:1,transform:'none'}],{duration:1200});},
 underline(c){const d=c.add('fx-doodle','<svg viewBox="0 0 600 90"><path d="M15 53 Q220 5 580 40 M40 65 Q220 40 490 62" pathLength="1"/></svg>');c.animate(d.querySelector('path'),[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1300,delay:400});},
 blobs(c){for(let i=0;i<2;i++){const n=c.add('fx-blob');n.style.top=`${i*65-15}%`;c.animate(n,[{transform:'translateX(0) scale(.8) rotate(0deg)'},{transform:'translateX(-100px) scale(1.15) rotate(40deg)'}],{duration:7000+i*1000,iterations:Infinity,direction:'alternate'});}},
 stickers(c){['✦','✓','↗'].forEach((t,i)=>{const n=c.add('fx-sticker',t);n.style.top=`${16+i*31}%`;c.animate(n,[{opacity:0,transform:'scale(2) rotate(-35deg)'},{opacity:1,transform:'scale(.9) rotate(8deg)',offset:.8},{opacity:1,transform:'rotate(-8deg)'}],{delay:i*350,duration:800});});}
};
// Particles live only at the outer margins, never over lecture text.
names.forEach(name=>FX[name]=(el,opt={})=>{if(opt.reduced)return ()=>{};const c=context(el,{...opt,compact:compact()});if(c.opt.compact && ['glossy','blobs','parallax','spotlight'].includes(name)){c.targets('h1,h2',enter,{duration:650});}else effect[name](c);return c.stop;});
window.FX_burst=(el,opt={})=>FX.confetti(el,opt);
// Ending only: two broad cannon bursts, 160 paper pieces; shared stop owns every animation.
window.FX_climax=(el,opt={})=>{
 if(opt.reduced)return ()=>{};
 const c=context(el,opt);c.layer.classList.add('fx-climax');
 for(let i=0;i<(compact()?80:160);i++){
  const p=c.add('fx-confetti climax-paper'),side=i%2,rank=Math.floor(i/2),x=side?1900:20;
  p.style.background=palette[i%3];p.style.left=x+'px';p.style.top=(770+rank%8*27)+'px';
  p.style.width=(18+i%5*5)+'px';p.style.height=(26+i%4*9)+'px';
  p.style.borderRadius=i%5===0?'50%':'2px';
  const dx=(side?-1:1)*(160+rank%17*62),rise=600+rank%9*43,rotation=120+i*29;
  c.animate(p,[
   {opacity:0,transform:'translate(0,0) scale(.3) rotate(0deg)'},
   {opacity:1,transform:`translate(${dx*.6}px,${-rise*.8}px) scale(1.2) rotate(${rotation*.4}deg)`,offset:.08},
   {opacity:1,transform:`translate(${dx}px,${-rise}px) scale(1) rotate(${rotation}deg)`,offset:.25},
   {opacity:.95,transform:`translate(${dx*1.1}px,${-rise*.2}px) rotate(${rotation+360}deg)`,offset:.8},
   {opacity:0,transform:`translate(${dx*1.18}px,450px) rotate(${rotation+620}deg)`}
  ],{duration:3800+i%5*170,delay:(rank%2)*900+(rank%7)*45,easing:'linear'});
 }
 return c.stop;
};
})();
