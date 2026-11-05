const fs=require('fs'),vm=require('vm'),assert=require('assert');
class Element{constructor(tag){this.tag=tag;this.attrs={};this.children=[];this.style={};}setAttribute(k,v){assert(!/NaN|Infinity/.test(String(v)),k+' invalid');this.attrs[k]=String(v);}appendChild(n){this.children.push(n);n.parent=this;return n;}remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);}}
for(const name of ['make-quiz','make-dday','make-club','make-booth','make-interview','make-timetable']){
 const file='assets/motion/'+name+'.js';new vm.Script(fs.readFileSync(file,'utf8'));
 let queue=new Map(),id=0;
 const ctx={URL,Math,window:{},document:{currentScript:{src:'file:///test/assets/motion/'+name+'.js'},createElementNS:(_,tag)=>new Element(tag)},requestAnimationFrame:f=>{queue.set(++id,f);return id;},cancelAnimationFrame:i=>queue.delete(i)};
 vm.runInNewContext(fs.readFileSync(file,'utf8'),ctx);
 const host=new Element('host');
 for(let repeat=0;repeat<2;repeat++){
  const stop=ctx.window.MOTION[name](host,{reduced:false});assert.equal(host.children.length,1);
  for(let ms=0;ms<=9000;ms+=100){const todo=[...queue.values()];queue.clear();todo.forEach(f=>f(ms));}
  if(name!=='make-dday')assert.equal(queue.size,0,'static scenes should stop scheduling');
  stop();stop();assert.equal(queue.size,0);assert.equal(host.children.length,0);
 }
 const stop=ctx.window.MOTION[name](host,{reduced:true});assert.equal(queue.size,0);assert.equal(host.children.length,1);stop();assert.equal(host.children.length,0);
 console.log(name+': syntax, 9-second lifecycle, restart, repeated stop, reduced-motion PASS');
}
