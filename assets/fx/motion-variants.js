/* Shared wrapper for 25 picture factories; original pixel coordinates stay intact. */
(() => {
 const frames={
  zoom:[{opacity:0,transform:'scale(1.22)'},{opacity:1,transform:'none'}],
  fold:[{opacity:0,transform:'perspective(1500px) rotateY(-65deg) scaleX(.7)'},{opacity:1,transform:'none'}],
  slide:[{opacity:0,transform:'translateX(220px) rotate(4deg)'},{opacity:1,transform:'none'}],
  pop:[{opacity:0,transform:'scale(.72) rotate(-6deg)'},{opacity:1,transform:'scale(1.025) rotate(1deg)',offset:.8},{opacity:1,transform:'none'}],
  circle:[{clipPath:'circle(0% at 70% 50%)',opacity:1},{clipPath:'circle(120% at 70% 50%)',opacity:1}],
  lift:[{opacity:0,transform:'translateY(170px) rotateX(15deg)'},{opacity:1,transform:'none'}]
 };
 window.MOTION_VARIANT=(base,config)=>function(host,opt={}){
   let stopBase=base(host,opt),stopped=false,timer=0;const animations=[];
   if(opt.reduced||matchMedia('(pointer:coarse)').matches||innerWidth<=1180)return ()=>{if(stopped)return;stopped=true;stopBase?.();};
   const figure=host.parentElement,layer=document.createElement('div');layer.className='motion-v5-accent';layer.setAttribute('aria-hidden','true');
   Object.assign(layer.style,{position:'absolute',inset:0,pointerEvents:'none',overflow:'hidden'});host.append(layer);
   const anim=(node,k,options)=>{if(!node?.animate)return;const a=node.animate(k,{duration:1000,fill:'both',easing:'cubic-bezier(.2,.8,.2,1)',...options});animations.push(a);return a;};
   const intro=anim(figure,frames[config.enter],{duration:1100+config.index%3*180});
   if(intro)intro.onfinish=()=>intro.cancel();
   // A wide light sweep across the illustration, followed by a breathing focal ring.
   const sweep=document.createElement('i');Object.assign(sweep.style,{position:'absolute',left:'30%',top:'-20%',width:'13%',height:'140%',background:'linear-gradient(90deg,transparent,#fff9d866,transparent)',transform:'rotate(18deg)',opacity:0});layer.append(sweep);
   anim(sweep,[{opacity:0,transform:'translateX(-300px) rotate(18deg)'},{opacity:.7,offset:.3},{opacity:0,transform:'translateX(1000px) rotate(18deg)'}],{duration:4800+config.index%4*700,delay:1800,iterations:Infinity});
   const ring=document.createElement('i');const x=config.x||70,y=config.y||45;
   Object.assign(ring.style,{position:'absolute',left:x+'%',top:y+'%',width:'140px',height:'140px',border:'5px solid #E2B43F',borderRadius:'50%',opacity:0});layer.append(ring);
   anim(ring,[{opacity:0,transform:'translate(-50%,-50%) scale(.35)'},{opacity:.4,offset:.3},{opacity:0,transform:'translate(-50%,-50%) scale(1.55)'}],{duration:3600,delay:2400+config.index%4*250,iterations:Infinity});
   // Recreate only the narrative SVG, never the image or outer figure.
   const cycle=()=>{if(stopped)return;stopBase?.();stopBase=base(host,opt);host.append(layer);timer=setTimeout(cycle,config.period);};
   timer=setTimeout(cycle,config.period);
   return ()=>{if(stopped)return;stopped=true;clearTimeout(timer);stopBase?.();animations.forEach(a=>a.cancel());layer.remove();};
 };
})();
