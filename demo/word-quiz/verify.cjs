// Run: node demo/word-quiz/verify.cjs (requires Playwright and Chrome).
let chromium;
try { ({chromium}=require('playwright')); }
catch { ({chromium}=require('/opt/homebrew/lib/node_modules/playwright')); }
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert');
(async()=>{
const base=__dirname, shots=path.join(base,'shots');
const csv=fs.readFileSync(path.join(base,'words.csv'),'utf8');const meanings=Object.fromEntries(csv.trim().split('\n').slice(1).map(x=>x.split(',')));
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless:true});
const page=await browser.newPage({viewport:{width:1280,height:720}});let errors=[];page.on('pageerror',e=>errors.push(e.message));
const server=http.createServer((req,res)=>{if(req.url==='/words.csv'){res.setHeader('Content-Type','text/csv; charset=utf-8');res.end(csv.replace('curious,호기심이 많은','curious,궁금해하는'));}else{res.setHeader('Content-Type','text/html; charset=utf-8');res.end(fs.readFileSync(path.join(base,'index.html')));}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url=`http://127.0.0.1:${server.address().port}`;
const file='file://'+path.join(base,'index.html');
async function word(){return page.locator('#word').innerText()}
async function answer(correct=true){const w=await word(), buttons=page.locator('.choice');await assert.doesNotReject(async()=>assert.equal(await buttons.count(),4));const options=await buttons.evaluateAll(bs=>bs.map(b=>b.dataset.meaning));assert.equal(new Set(options).size,4);assert(options.includes(meanings[w]));assert(options.every(m=>Object.values(meanings).includes(m)));const pick=options.findIndex(m=>correct?m===meanings[w]:m!==meanings[w]);await buttons.nth(pick).click();assert.equal(await page.locator('.choice.correct').count(),1);assert.equal(await page.locator('.choice:disabled').count(),4);return w;}
await page.goto(file);await page.locator('#game').waitFor({state:'visible'});assert.equal(await page.locator('body').getAttribute('data-word-source'),'embedded');
assert(await page.evaluate(()=>document.documentElement.scrollHeight<=innerHeight));
await page.screenshot({path:path.join(shots,'01-first.png')});
const seen=[await answer()];assert.equal(await page.locator('#points').innerText(),'1점');await page.screenshot({path:path.join(shots,'02-correct.png')});
// A repeated click cannot count the same answer twice.
await page.locator('.choice.correct').dispatchEvent('click');assert.equal(await page.locator('#points').innerText(),'1점');
await page.locator('#next').click();const wrong=await answer(false);seen.push(wrong);assert.equal(await page.locator('.choice.wrong').count(),1);assert.equal(await page.locator('#hearts').getAttribute('aria-label'),'남은 생명 2개');await page.screenshot({path:path.join(shots,'04-wrong.png')});
await page.locator('#next').click();for(let i=2;i<10;i++){seen.push(await answer());await page.locator('#next').click();}
assert.equal(new Set(seen).size,10);assert((await page.locator('#score').innerText()).includes('9점'));assert.equal(await page.locator('#missed li').count(),1);assert((await page.locator('#missed').innerText()).includes(wrong));await page.screenshot({path:path.join(shots,'03-result.png')});
await page.locator('#restart').click();const again=[];for(let i=0;i<10;i++){again.push(await answer());await page.locator('#next').click();}assert.notDeepEqual(again,seen);assert((await page.locator('#score').innerText()).includes('10점'));assert(await page.locator('#no-misses').isVisible());
await page.locator('#restart').click();for(let i=0;i<3;i++){await answer(false);await page.locator('#next').click();}assert(await page.locator('#result').isVisible());assert((await page.locator('#summary').innerText()).includes('아직 풀지 않은 단어 7개'));assert.equal(await page.locator('#missed li').count(),3);
await page.locator('#restart').click();assert.equal(await page.locator('#points').innerText(),'0점');assert.equal(await page.locator('#hearts').getAttribute('aria-label'),'남은 생명 3개');
for(const width of [320,390,768]){await page.setViewportSize({width,height:844});assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));assert(await page.locator('.choice').evaluateAll(bs=>bs.every(b=>b.getBoundingClientRect().height>=64)));if(width===390)await page.screenshot({path:path.join(shots,'05-mobile.png'),fullPage:true});}
await page.setViewportSize({width:1280,height:720});await page.goto(url);await page.locator('#game').waitFor({state:'visible'});assert.equal(await page.locator('body').getAttribute('data-word-source'),'csv');assert(await page.evaluate(()=>words.find(w=>w.word==='curious').meaning==='궁금해하는'));
await page.route('**/words.csv',route=>route.fulfill({status:404,body:'missing'}));await page.reload();await page.locator('#game').waitFor({state:'visible'});assert.equal(await page.locator('body').getAttribute('data-word-source'),'embedded');
await page.unroute('**/words.csv');await page.route('**/words.csv',route=>route.fulfill({status:200,body:'bad,csv\nx,y'}));await page.reload();await page.locator('#game').waitFor({state:'visible'});assert.equal(await page.locator('body').getAttribute('data-word-source'),'embedded');assert.deepEqual(errors,[]);
console.log('PASS: file offline; four distinct meanings; correct/wrong feedback; repeat-click guard; 10 unique questions; 9/10 and 10/10 results; 3-life game over; missed list; shuffled reset; mobile 320/390/768; HTTP CSV priority via changed meaning; missing/invalid CSV fallback; zero JS errors.');
await browser.close();await new Promise(r=>server.close(r));
})().catch(e=>{console.error(e);process.exit(1)});
