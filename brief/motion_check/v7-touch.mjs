import {writeFileSync,mkdirSync} from 'node:fs';
import {openCDP,sleep} from './cdp-client.mjs';
const {cmd,evaluate,close,errors}=await openCDP({width:390,height:844,mobile:true});
const results=[];const expect=(name,pass,data)=>{results.push({name,pass,data});if(!pass)console.log('FAIL '+name,JSON.stringify(data));};
const page=()=>evaluate(`+location.hash.slice(1)`);
async function load(n){await cmd('Page.navigate',{url:`http://127.0.0.1:8765/?touch=${Date.now()}#${n}`});for(let i=0;i<100;i++){await sleep(50);if(await evaluate(`!!document.querySelector('.slide.active')&&location.hash==='#${n}'&&document.fonts.status==='loaded'`))break;}await sleep(200);}
async function touch(type,points){await cmd('Input.dispatchTouchEvent',{type,touchPoints:points.map(([x,y])=>({x,y,id:0,radiusX:3,radiusY:3,force:1}))});}
async function tap(x,y){await touch('touchStart',[[x,y]]);await sleep(60);await touch('touchEnd',[]);await sleep(200);}
async function swipe(x1,x2){await touch('touchStart',[[x1,420]]);for(let i=1;i<=8;i++){await touch('touchMove',[[x1+(x2-x1)*i/8,420]]);await sleep(18);}await touch('touchEnd',[]);await sleep(850);}
async function rect(selector){return evaluate(`(()=>{const r=document.querySelector(${JSON.stringify(selector)}).getBoundingClientRect();return {x:r.x+r.width/2,y:r.y+r.height/2}})()`);}
try{
 await load(1);await tap(350,420);expect('right-third tap advances',await page()===2,await page());
 await tap(30,420);expect('left-third tap returns',await page()===1,await page());
 await tap(195,420);expect('middle-third tap stays',await page()===1,await page());
 await swipe(320,70);expect('left swipe advances once',await page()===2,await page());
 await swipe(70,320);expect('right swipe returns once',await page()===1,await page());
 await load(58);await tap(350,420);let state=await evaluate(`({page:+location.hash.slice(1),summary:document.querySelector('.slide.active .lm-summary').classList.contains('shown')})`);expect('touch reveals step without navigation',state.page===58&&state.summary,state);
 await tap(350,420);expect('next tap moves after final step',await page()===59,await page());
 await load(65);let p=await rect('.slide.active button[data-k="a"]');await tap(p.x,p.y);await sleep(3100);state=await evaluate(`({page:+location.hash.slice(1),choice:document.querySelector('.slide.active').dataset.choice,answer:document.querySelector('.slide.active .quiz').classList.contains('shown'),why:document.querySelector('.slide.active .why').classList.contains('shown')})`);expect('quiz button selects and reveals without advancing',state.page===65&&state.choice==='a'&&state.answer&&!state.why,state);
 await tap(350,450);state=await evaluate(`({page:+location.hash.slice(1),why:document.querySelector('.slide.active .why').classList.contains('shown')})`);expect('touch quiz explanation step',state.page===65&&state.why,state);
 await load(46);p=await rect('.slide.active .copy');await tap(p.x,p.y);expect('demo copy button does not advance',await page()===46,await page());
 await evaluate(`(()=>{const input=document.createElement('input');input.id='touch-fixture';input.setAttribute('aria-label','터치 보호 검사');input.style.cssText='position:absolute;left:600px;top:700px;width:500px;height:100px;font-size:48px;z-index:20';document.querySelector('.slide.active').append(input)})()`);p=await rect('#touch-fixture');await tap(p.x,p.y);await cmd('Input.insertText',{text:'test'});expect('input tap and typing stay on slide',await page()===46&&await evaluate(`document.querySelector('#touch-fixture').value`)==='test',await page());
 await load(1);expect('portrait notice is visible',await evaluate(`!document.querySelector('#rotate-notice').hidden`),null);p=await rect('#rotate-dismiss');await tap(p.x,p.y);expect('notice can be dismissed without advancing',await evaluate(`document.querySelector('#rotate-notice').hidden`)&&await page()===1,await page());
 await cmd('Emulation.setDeviceMetricsOverride',{width:844,height:390,deviceScaleFactor:1,mobile:true});await sleep(300);state=await evaluate(`(()=>{const r=document.querySelector('#stage').getBoundingClientRect();return {w:innerWidth,h:innerHeight,left:r.left,right:r.right,top:r.top,bottom:r.bottom,notice:!document.querySelector('#rotate-notice').hidden}})()`);expect('orientation resize fits landscape',state.left>=-.5&&state.right<=844.5&&state.top>=-.5&&state.bottom<=390.5&&!state.notice,state);
 await cmd('Emulation.setDeviceMetricsOverride',{width:390,height:700,deviceScaleFactor:1,mobile:true});await sleep(300);state=await evaluate(`(()=>{const r=document.querySelector('#stage').getBoundingClientRect();return {viewport:document.querySelector('#viewport').clientHeight,bottom:r.bottom}})()`);expect('dynamic address-bar height refits stage',state.viewport===700&&state.bottom<=700,state);
 await evaluate(`window.FX.confetti(document.querySelector('.slide.active'),{});window.FX_climax(document.querySelector('.slide.active'),{})`);state=await evaluate(`({confetti:document.querySelectorAll('.fx-confetti:not(.climax-paper)').length,ending:document.querySelectorAll('.climax-paper').length})`);expect('mobile halves particle counts',state.confetti===32&&state.ending===80,state);
 mkdirSync(new URL('./v7/',import.meta.url),{recursive:true});writeFileSync(new URL('./v7/touch_audit.json',import.meta.url),JSON.stringify({results,errors},null,2));console.log(JSON.stringify({tests:results.length,failed:results.filter(r=>!r.pass).length,errors:errors.length}));
}finally{await close();}
