/* v6: original DOM diagrams, local assets only. Final DOM is also print/reduced state. */
(() => {
 const chip=(v,c='')=>`<span class="lm-chip ${c}">${v}</span>`;
 const arrow='<span class="lm-arrow" aria-hidden="true">→</span>';
 const scenes={
 title:()=>`<div class="lm-title-chips">${['다음 말','작은 조각','다시 읽기','내가 확인'].map(x=>chip(x)).join('')}</div><div class="lm-hero">AI는 사실,<br><strong>이렇게 움직여요</strong><span class="lm-cursor">▌</span></div><p class="lm-aside">정답 창고보다, 다음 말을 고르는 엔진에 가까워요.</p>`,
 engine:()=>`<div class="lm-engine-layout"><div class="lm-app"><div class="lm-app-half left">채팅<br>화면</div><div class="lm-app-half right">부탁<br>입력</div><div class="lm-engine"><span class="lm-gear">⚙</span><b>LLM 엔진</b></div></div><div class="lm-definition"><span class="lm-label">화면 안쪽을 열어 보면</span><h3>Large Language Model</h3><p>아주 많은 글로 배운<br><strong>언어 모델</strong></p><small>앱은 대화를 주고받는 입구예요.</small></div></div>`,
 next:()=>`<div class="lm-sentence">오늘 점심 메뉴는 <b class="lm-selected">떡볶이</b> <b class="lm-next-word">예요.</b></div><div class="lm-prediction"><div class="lm-candidates">${['떡볶이','김치찌개','짜장면','급식'].map((x,i)=>`<div class="lm-candidate"><span class="lm-choice">${x}</span><i style="--bar:${[1,.75,.5,.25][i]}"></i><b class="lm-percent">${[40,30,20,10][i]}%</b></div>`).join('')}<small>확률은 설명용 예시예요.</small></div>${arrow}<div class="lm-next-box"><small>선택한 말까지 읽고</small><b>다음 조각</b>${chip('예요.','coral')}${chip('맛있겠죠?')}</div></div><div class="lm-keyboard"><div>떡볶이　│　김치찌개　│　짜장면</div><span>ㅂ ㅈ ㄷ ㄱ ㅅ ㅛ ㅕ ㅑ ㅐ ㅔ</span><small>휴대폰의 다음 단어 추천처럼</small></div>`,
 token:()=>`<div class="lm-source">오늘 점심 메뉴는 떡볶이예요.</div><div class="lm-token-row">${['오늘',' 점심',' 메뉴','는',' 떡','볶이','예요','.'].map(x=>chip(x)).join('')}</div><div class="lm-stream"><span>화면에 도착한 답</span><div>${['오늘',' 점심',' 메뉴','는',' 떡','볶이','예요','.'].map(x=>`<b>${x}</b>`).join('')}</div></div><p class="lm-aside">토큰 = 글을 읽고 쓰는 조각 · 실제 나뉨은 AI마다 달라요.</p>`,
 dice:()=>`<div class="lm-dice-cards">${['떡볶이 어때요?','김치찌개 추천해요.','오늘은 짜장면!'].map((x,i)=>`<div class="lm-dice-card"><span class="lm-label">같은 질문 ${i+1}</span><p>점심 메뉴 추천해 줘.</p><div class="lm-reel"><div>떡볶이<br>김치찌개<br>짜장면<br>급식<br>${x}</div></div><b class="lm-answer">${x}</b><span class="lm-result-stamp">✓ 선택!</span></div>`).join('')}</div><p class="lm-aside">같은 부탁도 여러 답으로 이어질 수 있어요.</p>`,
 train:()=>`<div class="lm-training"><div class="lm-train-example"><span class="lm-label">가리고 → 맞히고 → 조정하기 ↻</span><p>해가 지면 <b>밤이 와요.</b><i class="lm-tape">다음 말은?</i></p><div class="lm-guesses"><span class="lm-wrong">아침? ✕</span>${arrow}<b class="lm-correct">밤 ✓</b></div><div class="lm-book-count">책 <strong data-lm-count>1억</strong> 권+</div><small>참고 영상의 학습량 환산 표현<br>실제 책을 센 수가 아니에요.</small></div><div><div class="lm-weights">${Array.from({length:144},(_,i)=>`<i style="--dot:${i%7}"></i>`).join('')}</div><p class="lm-weight-label">가중치 · 다음 말을 판단하는 기준값</p></div></div>`,
 tune:()=>`<div class="lm-request">“앞으로 답은 세 줄로만 해”</div><div class="lm-tune-panels"><div><span class="lm-label">사전 학습만 한 AI · 예시</span><h3>글을 이어 쓰기</h3><p class="lm-raw">세 줄로만 해 줘야 한다.<br><span class="lm-overflow-viewport"><span class="lm-overflow-numbers">하나, 둘, 셋, 넷…<br>다섯, 여섯, 일곱…<br>여덟, 아홉, 열…<br>하나, 둘, 셋, 넷…</span></span></p></div>${arrow}<div class="lm-tuned"><span class="lm-label">추가 학습을 한 AI</span><h3>대화에 맞게 답하기</h3><p>네, 알겠어요!</p><span class="lm-stamp">✓ 더 나은 답</span></div></div><p class="lm-aside">좋은 답의 예시 + 사람이 고르는 더 나은 답</p>`,
 reread:()=>`<div class="lm-reread"><div class="lm-history"><span class="lm-label">지금까지 나눈 대화 전체</span>${['세 줄로만 답해 줘.','네, 알겠어요!','그래프를 설명해 줘.'].map((x,i)=>`<p style="--row:${i}">${x}</p>`).join('')}</div><div class="lm-bundles"><span class="lm-big-arrow">⟶</span>${[1,2,3].map((n,i)=>`<div class="lm-bundle" style="--bundle:${i}">${Array.from({length:n},()=>'<i></i>').join('')}<span>전체 묶음 ↗</span></div>`).join('')}</div><div class="lm-ai"><b>AI</b><small>답 만들기</small><span class="lm-lock"><svg viewBox="0 0 40 44" aria-hidden="true"><path d="M11 19V12a9 9 0 0 1 18 0v7M7 19h26v21H7z"/></svg>가중치는 그대로</span></div></div><div class="lm-read-bars"><span>다시 읽을 양</span>${[1,2,3].map((x,i)=>`<div class="lm-stack-column"><i style="--layers:${x}">${Array.from({length:x},()=>'<span></span>').join('')}</i><b>${i+1}번째 답</b></div>`).join('')}</div>`,
 window:()=>`<div class="lm-context"><span class="lm-label">한 번에 읽을 수 있는 창 · 컨텍스트 윈도우</span><div class="lm-ribbon">${Array.from({length:15},(_,i)=>i===3?chip('세 줄로만','lm-rule'):chip('대화 '+(i+1))).join('')}</div><div class="lm-window-frame"><span>읽을 수 있는 분량의 한계</span></div></div><div class="lm-window-bottom"><div class="lm-docs">${Array.from({length:5},(_,i)=>`<i style="--page:${i}"></i>`).join('')}<b>세 줄로만</b><span>서류 가운데 쪽지를 놓치듯</span></div><div class="lm-long-answer"><span class="lm-label">규칙을 놓치면</span><p>설명할 내용이 많아요.<br>첫째, 그래프를 보면…<br>둘째, 과목별로는…<br>셋째, 비교해 보면…<br>그리고 또…</p></div></div><small class="lm-window-note">창 안의 내용도 놓칠 수 있어요. 창 이동은 분량 한계를 설명하는 비유예요.</small>`,
 takeaway:()=>`<ol class="lm-takeaways">${[['중요한 건','다시 말해요'],['긴 대화는','새로 시작해요'],['결과는','내가 확인해요']].map(([a,b],i)=>`<li><span>0${i+1}</span>${a} <strong>${b}</strong></li>`).join('')}</ol>`
 };

 const loop=`<div class="lm-loop"><svg viewBox="0 0 140 90" aria-hidden="true"><path pathLength="1" d="M20 20H103Q135 20 125 45Q120 65 100 65H25M35 50L20 65L35 80"/></svg><span>고른 말까지 읽고<br>다음 조각을 또 골라요</span></div>`;
 const details={
 engine:`<h3>말 거는 법이 달라졌어요</h3><div class="lm-detail-cols"><p>예전<br><strong>정해진 명령어</strong><br>한 글자도 틀리지 않게</p>${arrow}<p>지금<br><strong>사람에게 말하듯</strong><br>내가 원하는 것을 부탁해요</p></div><p>AI 코딩 도구는 <strong>파일을 만들고 실행</strong>까지 해요.<br>그래서 말로 만드는 바이브코딩이 가능해요.</p><small>1차시에서 본 ‘말 거는 법의 역사’와 이어지는 변화예요.</small>`,
 train:`<h3>배우고 남는 건, 글 창고가 아닌 <strong>숫자</strong></h3><div class="lm-books-numbers"><div class="lm-books">${Array.from({length:7},()=>'<i></i>').join('')}</div>${arrow}<div class="lm-number-grid">${Array.from({length:24},(_,i)=>`<span>${['.24','.81','.36','.07','.59','.92'][i%6]}</span>`).join('')}</div></div><p>가중치 = 다음 말을 판단하는 기준값.<br>책 내용을 그대로 꺼내 오는 것은 아니에요.</p><small>뒤의 ‘책 제목이 그럴듯하다면?’ 퀴즈에서 실제 존재하는지 확인해 봐요.</small>`,
 tune:`<h3>추가 학습, 다른 이름은 <strong>미세 조정</strong></h3><div class="lm-detail-cols"><p>좋은 대답의<br><strong>예시 보여 주기</strong></p>${arrow}<p>여러 답 중<br><strong>더 나은 답 고르기 ✓</strong></p></div><p>사람이 대답하는 법을 따로 가르쳐요.<br>그 뒤에야 요청을 대화로 받아 답하게 돼요.</p>`,
 reread:`<h3>긴 대화일수록, 읽을 양도 늘어요</h3><p style="font-size:58px">대화가 쌓임 → 다시 읽기 → <strong>첫 글자까지 기다림</strong></p><div class="lm-detail-cols"><p>첫 글자가 늦어지는<br><strong>이유 중 하나</strong>예요.</p>${arrow}<p>앞부분의 계산을<br><strong>저장해 다시 쓰는 기술</strong>도 있어요.</p></div><small>대화를 다시 읽는 것과, 가중치를 바꾸는 학습은 달라요.</small>`,
 window:`<h3>버티는 것과, <strong>다 읽는 것은 달라요</strong></h3><p>컨텍스트 윈도우 = 한 번에 읽을 수 있는 <strong>최대 분량</strong>.<br>참고 영상에서는 책 여러 권 분량까지 커졌다고 설명해요.</p><div class="lm-research-docs"><i></i><i></i><i></i><b>답이 적힌 쪽지</b><i></i><i></i></div><p>연구에서는 답을 서류 <strong>한가운데</strong> 끼워 두자,<br>서류 없이 풀 때보다 못 맞히는 경우도 있었어요.</p>`,
 takeaway:`<h3>적어 줬다고 끝은 아니에요</h3><p style="font-size:66px">규칙도 AI가 <strong>참고하는 글</strong>이에요.<br>항상 지켜지는 설정은 아니에요.</p><p>따로 적어 두었어도 <strong>결과를 확인해요.</strong></p>`
 };
 scenes.recap=()=>`<p class="lm-recap-request">“세 줄로만 답해 줘”</p><div class="lm-pipeline">${[
 ['조각으로','규칙을<br>토큰으로 나눠요.'],['다시 입력','대화 전체와<br>함께 넣어요.'],['놓칠 수도','끝에서 멀어지면 규칙을 놓쳐요.'],['하나씩 예측','고정된 가중치로 다음 조각을 골라요.'],['화면에 출력','조각들이 모여<br>답이 흘러나와요.']
 ].map(([h,p],i)=>`<div class="lm-pipe step"><b>0${i+1}</b><h3>${h}</h3><p>${p}</p></div>`).join('')}</div>`;
 function climaxMarkup(){return `<div class="lm-climax" data-phase="5"><div class="lc-panel" data-lc="0"><div class="lc-chips">${['다음','말','고르기','40%','30%','20%','10%'].map(x=>chip(x)).join('')}</div><p>AI가 하는 일은, 결국</p></div><div class="lc-panel" data-lc="1"><div class="lc-gather">${['다음','말','40%','예측'].map((v,i)=>`<span class="lm-chip" style="--g:${i}">${v}</span>`).join('')}</div><h2 class="lc-predict">예측</h2><p>가장 그럴듯한 다음 말을 고르는 일</p></div><div class="lc-panel" data-lc="2"><h2 class="lc-equation">그럴듯함 <svg viewBox="0 0 180 200" aria-label="같지 않다"><path pathLength="1" d="M20 65H160M20 135H160M130 20L50 180"/></svg> 정답</h2></div><div class="lc-panel" data-lc="3"><p class="lc-question">질문을 정하는 것도,</p><p class="lc-judge">정답인지 판단하는 것도,</p></div><div class="lc-panel lc-current" data-lc="4"><p class="lc-lead">AI는 예측, 생각은 여러분</p><h2 class="lc-thinking">${[...'여러분의 생각'].map((x,i)=>`<span style="--slam:${i}">${x===' '?'&nbsp;':x}</span>`).join('')}</h2><p class="lc-final-line">AI는 다음 말을 예측하고,<br>여러분은 다음 질문을 만들어요.</p></div></div>`;}
 function startClimax(el,end=false){
  const host=el.querySelector('.lm-climax'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let phase=end||reduced?5:0,timer=0,anims=[],burst=null,dead=false;
  const hold=[1800,2000,2200,2500,2300];
  function show(){clearTimeout(timer);anims.forEach(a=>a.cancel());anims=[];burst?.();burst=null;host.dataset.phase=phase;document.body.dataset.theme=phase>=2?'dark':'light';
   host.querySelectorAll('.lc-panel').forEach(n=>n.classList.toggle('lc-current',+n.dataset.lc===Math.min(phase,4)));
   const animate=(selector,frames,opts={})=>{if(reduced)return;host.querySelectorAll(selector).forEach((n,i)=>anims.push(n.animate(frames,{duration:700,delay:i*90,fill:'both',easing:'cubic-bezier(.22,1,.36,1)',...opts})));};
   if(phase===0)animate('.lc-chips .lm-chip',[{transform:'translateX(650px)',opacity:0},{transform:'translateX(-180px)',opacity:1}],{duration:1800});
   if(phase===1){animate('.lc-gather .lm-chip',[{transform:'translate(calc((var(--g) - 1.5)*380px), -120px)',opacity:1},{transform:'translate(0, 60px) scale(.1)',opacity:0}],{duration:650,delay:0});animate('.lc-predict',[{transform:'scale(1.8)',opacity:0},{transform:'scale(1)',opacity:1}],{duration:450,delay:300});}
   if(phase===2)animate('.lc-equation path',[{strokeDashoffset:1},{strokeDashoffset:0}],{duration:1000,delay:250});
   if(phase===3)animate('.lc-question,.lc-judge',[{transform:'translateX(-140px)',opacity:0},{transform:'none',opacity:1}],{duration:850,delay:250});
   if(phase===4){animate('.lc-thinking',[{backgroundSize:'0% 25%'},{backgroundSize:'100% 25%'}],{duration:1200,delay:300});animate('.lc-thinking span',[{transform:'translateY(-180px) rotate(-12deg)',opacity:0},{transform:'none',opacity:1}],{duration:550});if(!reduced)burst=window.FX_burst(el,{reduced});}
   if(phase<5&&!reduced&&!dead)timer=setTimeout(()=>{phase++;show();},hold[phase]);
  }
  show();el._llmScene={next(){if(phase>=5)return false;phase++;show();return true;},prev(){if(phase<=0)return false;phase--;show();return true;}};
  return ()=>{dead=true;clearTimeout(timer);anims.forEach(a=>a.cancel());burst?.();delete el._llmScene;};
 }
 window.LLM={
 render(s){if(s.kind==='climax')return climaxMarkup();return `<div class="lm-wrap lm-kind-${s.kind}"><header>${s.kind==='title'?'':`<h2>${s.title}</h2>`}</header><div class="lm-scene">${scenes[s.kind]()}${['next','token'].includes(s.kind)?loop:''}${details[s.kind]?`<div class="lm-detail step">${details[s.kind]}</div>`:''}</div><p class="lm-summary step">${s.summary}</p></div>`;},
 start(el,end=false){
  if(el.querySelector('.lm-climax'))return startClimax(el,end);
  const animations=[]; const observers=[]; let raf=0,dead=false;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const a=(sel,frames,duration=900,delay=0,extra={})=>el.querySelectorAll(sel).forEach((n,i)=>{if(!reduced)animations.push(n.animate(frames,{duration,delay:delay+i*120,fill:'both',easing:'cubic-bezier(.22,1,.36,1)',...extra}));});
  const enter=[{opacity:0,transform:'translateY(45px)'},{opacity:1,transform:'none'}];
  if(reduced)el.querySelectorAll('.step').forEach(n=>n.classList.add('shown'));
  a('.lm-loop path',[{strokeDashoffset:1},{strokeDashoffset:0}],2000,500,{iterations:Infinity,easing:'linear'});
  a('.lm-docs i',[{opacity:0,transform:'translateY(100px) rotate(12deg)'},{opacity:1,transform:'rotate(-4deg)'}],900,400);
  const research=el.querySelector('.lm-kind-window .lm-detail');
  if(research&&!reduced){const ob=new MutationObserver(()=>{if(research.classList.contains('shown'))a('.lm-research-docs i',[{transform:'translateX(-100px) rotate(-20deg)',opacity:0},{transform:'rotate(-5deg)',opacity:1}],1000);});ob.observe(research,{attributes:true,attributeFilter:['class']});observers.push(ob);}
  const detail=el.querySelector('.lm-kind-train .lm-detail');
  if(detail&&!reduced){const ob=new MutationObserver(()=>{if(detail.classList.contains('shown')){a('.lm-books',[{transform:'translateX(0) scale(1)'},{transform:'translateX(550px) scale(.1)',opacity:0}],1300);a('.lm-number-grid',enter,1200,700);}});ob.observe(detail,{attributes:true,attributeFilter:['class']});observers.push(ob);}
  a('.lm-title-chips .lm-chip',[{opacity:0,transform:'translateX(700px) rotate(10deg)'},{opacity:1,transform:'none'}],1200);
  a('.lm-hero',enter,1200,750);
  a('.lm-app-half.left',[{transform:'translateX(0)'},{transform:'translateX(-215px) rotate(-8deg)'}],1600,500);
  a('.lm-app-half.right',[{transform:'translateX(0)'},{transform:'translateX(215px) rotate(8deg)'}],1600,500);
  a('.lm-engine',enter,1000,1200);
  a('.lm-gear',[{transform:'rotate(0)'},{transform:'rotate(360deg)'}],5000,1200,{iterations:Infinity,easing:'linear'});
  a('.lm-candidate i',[{transform:'scaleX(0)'},{transform:'scaleX(var(--bar))'}],1200,300);
  const selected=el.querySelector('.lm-selected'),choice=el.querySelector('.lm-choice');
  if(selected&&choice){const from=choice.getBoundingClientRect(),to=selected.getBoundingClientRect();a('.lm-selected',[{opacity:0,transform:`translate(${from.left-to.left}px,${from.top-to.top}px) scale(.7)`},{opacity:1,offset:.12},{opacity:1,transform:'none'}],1100,2200);} a('.lm-next-word',enter,650,4500);a('.lm-next-box',enter,900,3300);
  a('.lm-token-row .lm-chip',[{opacity:0,transform:'translateY(-65px) rotate(-8deg)'},{opacity:1,transform:'none'}],850,600);
  a('.lm-stream b',[{opacity:0,transform:'translateY(-110px) rotate(-8deg)'},{opacity:1,transform:'none'}],500,2100);
  a('.lm-reel div',[{transform:'translateY(0)'},{transform:'translateY(-400px)'}],2500,350,{easing:'steps(8)'});
  a('.lm-answer',enter,700,3100);a('.lm-result-stamp',[{opacity:0,transform:'scale(2) rotate(-25deg)'},{opacity:1,transform:'rotate(-9deg)'}],500,3900);a('.lm-reel',[{opacity:1},{opacity:0}],300,3000);
  a('.lm-tape',[{transform:'translateX(0)'},{transform:'translateX(330px)',opacity:0}],1000,1700);
  a('.lm-wrong',[{opacity:1},{opacity:0}],500,2200);a('.lm-correct',enter,650,2600);
  a('.lm-weights i',[{opacity:.3,transform:'scale(.55)',backgroundColor:'#E2B43F'},{opacity:1,transform:'scale(1)',backgroundColor:'#B9A7E8'},{opacity:.6,transform:'scale(.8)',backgroundColor:'#F4A7B9'}],240,0,{iterations:18,direction:'alternate'});
  a('.lm-tuned p',enter,900,1600);a('.lm-stamp',[{opacity:0,transform:'scale(2) rotate(-20deg)'},{opacity:1,transform:'rotate(-8deg)'}],650,2800);
  a('.lm-history p',enter,800,200);
  a('.lm-overflow-numbers',[{transform:'translateY(0)'},{transform:'translateY(-210px)'}],5000,400,{iterations:Infinity,easing:'linear'});
  el.querySelectorAll('.lm-bundle').forEach((n,i)=>{if(!reduced)animations.push(n.animate([{opacity:0,transform:'translateX(-100px)'},{opacity:1,offset:.3},{opacity:0,transform:'translateX(320px)',offset:.9},{opacity:.7,transform:'translateX(35px)'}],{duration:1600,delay:600+i*1800,fill:'both'}));});
  a('.lm-read-bars i',[{transform:'scaleY(0)'},{transform:'scaleY(1)'}],1400,600);
  a('.lm-ribbon',[{transform:'translateX(0)'},{transform:'translateX(-470px)'}],5000,600);
  a('.lm-window-frame',[{transform:'translateX(-230px)'},{transform:'translateX(0)'}],5000,600);
  a('.lm-rule',[{opacity:1},{opacity:.25}],4000,1000);a('.lm-long-answer',enter,1100,3800);
  a('.lm-takeaways li',enter,950,200);
  a('.lm-takeaways strong',[{backgroundSize:'0% 40%'},{backgroundSize:'100% 40%'}],900,1200);
  const counter=el.querySelector('[data-lm-count]');
  if(counter&&!reduced){const start=performance.now();const tick=t=>{if(dead)return;const q=Math.min(1,(t-start)/4000);counter.textContent=q===1?'1억':q.toFixed(2)+'억';if(q<1)raf=requestAnimationFrame(tick);};raf=requestAnimationFrame(tick);}
  return ()=>{dead=true;cancelAnimationFrame(raf);animations.forEach(a=>a.cancel());observers.forEach(o=>o.disconnect());if(counter)counter.textContent='1억';};
 }
 };
})();
