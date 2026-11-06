// node cdpshot.mjs URL PREFIX TIMES [steps|reduced] [width] [height] [mobile]
import {writeFileSync} from 'node:fs';
import {openCDP,sleep} from './cdp-client.mjs';
import {auditLayout} from './layout-audit.mjs';
const [url,out,times,mode='',width='1920',height='1080',mobile='false']=process.argv.slice(2);
const {cmd,evaluate,close,errors}=await openCDP({width:+width,height:+height,mobile:mobile==='true'});
if(mode.includes('reduced'))await cmd('Emulation.setEmulatedMedia',{features:[{name:'prefers-reduced-motion',value:'reduce'}]});
await cmd('Page.navigate', { url });
const t0 = Date.now();
for (const t of times.split(',').map(Number)) {
  await sleep(Math.max(0, t - (Date.now() - t0)));
  const r = await cmd('Page.captureScreenshot', { format: 'jpeg', quality: 70 });
  writeFileSync(`${out}_${t}.jpg`, Buffer.from(r.data, 'base64'));
}
if(mode.includes('steps')) {
 const key=async()=>{await cmd('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});await cmd('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});};
 const result=await cmd('Runtime.evaluate',{expression:"({quiz:document.querySelector('.slide.active').classList.contains('t-quiz'),climax:!!document.querySelector('.slide.active .lm-climax'),steps:document.querySelectorAll('.slide.active .step').length})",returnByValue:true});
 const state=result.result.value;
 if(state.climax){await cmd('Page.reload');await sleep(500);}
 const count=state.quiz?2:state.climax?5:state.steps;
 for(let i=1;i<=count;i++){
  await key();await sleep(state.quiz&&i===1?3400:state.climax?1600:1400);
  const shot=await cmd('Page.captureScreenshot',{format:'jpeg',quality:80});writeFileSync(`${out}_step${i}.jpg`,Buffer.from(shot.data,'base64'));
 }
}
const data=await evaluate(`(${auditLayout.toString()})()`);
writeFileSync(`${out}_audit.json`,JSON.stringify({errors,data},null,2));
await close();
