/* Rendered text audit in stage coordinates. Cropped illustrations and opaque
   explanation overlays are recorded separately, not counted as text collisions. */
export function auditLayout(){
 const stage=document.querySelector('#stage'),slide=document.querySelector('.slide.active'),sr=stage.getBoundingClientRect(),scale=sr.width/1920;
 const plain=r=>({x:+((r.left-sr.left)/scale).toFixed(1),y:+((r.top-sr.top)/scale).toFixed(1),w:+(r.width/scale).toFixed(1),h:+(r.height/scale).toFixed(1)});
 const label=n=>(n.id?'#'+n.id:n.tagName.toLowerCase()+'.'+[...n.classList].join('.'));
 const ignored=[],overflow=[],clipped=[],overlaps=[],orphans=[];
 const masked='.art,.marquee,.ghost-no,.fx-layer,.motion,.study-art,.study-books,.lm-context,.lm-reel,.lm-overflow-viewport,.lc-gather';
 function visible(n){
  if(!n.getClientRects().length)return false;
  for(let a=n;a&&a!==slide.parentElement;a=a.parentElement){const s=getComputedStyle(a);if(s.display==='none'||s.visibility==='hidden'||+s.opacity<.06||a.hidden)return false;}
  // Opaque step panels deliberately replace the base diagram underneath them.
  const scene=n.closest('.lm-scene');if(scene?.querySelector('.lm-detail.shown')&&!n.closest('.lm-detail'))return false;
  return true;
 }
 function contentNode(n){return visible(n)&&!n.closest(masked)&&!n.closest('[aria-hidden="true"]');}
 const all=[...slide.querySelectorAll('*')];
 for(const n of all){
  if(!visible(n))continue;
  const r=n.getBoundingClientRect();if(!r.width||!r.height)continue;
  if(r.left<sr.left-scale*1.5||r.right>sr.right+scale*1.5||r.top<sr.top-scale*1.5||r.bottom>sr.bottom+scale*1.5){
   const row={element:label(n),text:n.textContent.slice(0,70),rect:plain(r)};
   (n.closest(masked)||n.closest('[aria-hidden="true"]')?ignored:overflow).push(row);
  }
  const cs=getComputedStyle(n);
  if(contentNode(n)&&n.textContent.trim()&&n.clientWidth>0&&n.scrollWidth>n.clientWidth+1&&cs.display!=='inline'&&n.children.length===0){
   clipped.push({element:label(n),text:n.textContent.trim(),scrollWidth:n.scrollWidth,clientWidth:n.clientWidth});
  }
 }
 const semantic='.quiz-question,.lm-chip,.lm-percent,.q-n,.q-mark,.study-thanks,.study-complete,.study-eyebrow,.slam-char,.spot-y,.spot-p,.spot-h,.spot-dots li,h1,h2,h3,p,small,dt,dd,li,button';
 const walker=document.createTreeWalker(slide,NodeFilter.SHOW_TEXT),nodes=[];
 while(walker.nextNode()){
  const t=walker.currentNode,p=t.parentElement;if(!t.textContent.trim()||!contentNode(p))continue;
  const owner=p.closest(semantic)||p;
  const range=document.createRange();range.selectNodeContents(t);
  for(const r of range.getClientRects())if(r.width>scale*.5&&r.height>scale*.5)nodes.push({owner,node:t,rect:r,text:t.textContent.trim()});
 }
 // Only unrelated text blocks: inline characters/highlights within one heading
 // intentionally share a line box and are not independent overlapping labels.
 const pairs=new Set();
 for(let i=0;i<nodes.length;i++)for(let j=i+1;j<nodes.length;j++){
  const a=nodes[i],b=nodes[j];
  const sameLine=Math.abs(a.rect.top-b.rect.top)<Math.min(a.rect.height,b.rect.height)*.25;
  if(a.owner===b.owner&&sameLine)continue;
  if(a.owner!==b.owner&&(a.owner.contains(b.owner)||b.owner.contains(a.owner)))continue;
  const x=Math.min(a.rect.right,b.rect.right)-Math.max(a.rect.left,b.rect.left),y=Math.min(a.rect.bottom,b.rect.bottom)-Math.max(a.rect.top,b.rect.top);
  if(x>scale*2&&y>Math.min(a.rect.height,b.rect.height)*.15){
   const key=label(a.owner)+a.owner.textContent+'|'+label(b.owner)+b.owner.textContent;
   if(!pairs.has(key)){pairs.add(key);overlaps.push({a:label(a.owner),b:label(b.owner),textA:a.owner.textContent.slice(0,100),textB:b.owner.textContent.slice(0,100),intersection:plain({left:Math.max(a.rect.left,b.rect.left),top:Math.max(a.rect.top,b.rect.top),width:x,height:y})});}
  }
 }
 const blocks=[...new Set(nodes.map(x=>x.owner))];
 for(const block of blocks){
  if(!block.matches('h1,h2,h3,p,.quiz-question,.spot-p,dt,dd,.foot,.lm-summary'))continue;
  if(block.querySelector('svg')||getComputedStyle(block).writingMode!=='horizontal-tb')continue;
  const lines=[];const tw=document.createTreeWalker(block,NodeFilter.SHOW_TEXT);
  while(tw.nextNode()){
   const t=tw.currentNode;if(!contentNode(t.parentElement))continue;
   for(let i=0;i<t.length;i++){
    const ch=t.textContent[i];if(!ch.trim())continue;
    const r=document.createRange();r.setStart(t,i);r.setEnd(t,i+1);const box=r.getBoundingClientRect();
    if(!box.width||!box.height)continue;
    let line=lines.find(l=>Math.abs(l.y-box.top)<Math.max(scale*6,box.height*.35));
    if(!line){line={y:box.top,text:'',lastNode:null,lastIndex:-1};lines.push(line);}
    // Restore intervening whitespace when character ranges skip spaces.
    if(line.lastNode!==t||i>line.lastIndex+1)line.text+=' ';
    line.text+=ch;line.lastNode=t;line.lastIndex=i;
   }
  }
  lines.sort((a,b)=>a.y-b.y);
  const text=lines.map(l=>l.text.trim());
  if(text.length>1){const last=text.at(-1),previous=text.at(-2);if(last.split(/\s+/).length===1&&previous.split(/\s+/).length>1){orphans.push({element:label(block),lines:text});}}
 }
 const notice=document.querySelector('#rotate-notice'),nr=notice&&!notice.hidden?notice.getBoundingClientRect():null;
 const noticeOverlap=nr&&Math.min(nr.right,sr.right)>Math.max(nr.left,sr.left)&&Math.min(nr.bottom,sr.bottom)>Math.max(nr.top,sr.top);
 const stageFits=sr.left>=-.75&&sr.top>=-.75&&sr.right<=innerWidth+.75&&sr.bottom<=innerHeight+.75;
 return {page:location.hash,viewport:{width:innerWidth,height:innerHeight,mobile:matchMedia('(pointer:coarse)').matches},stage:plain(sr),scale,stageFits,overflow,overlaps,clipped,orphans,horizontalScroll:document.documentElement.scrollWidth>innerWidth+1,noticeOverlap:!!noticeOverlap,ignoredCrops:ignored};
}
