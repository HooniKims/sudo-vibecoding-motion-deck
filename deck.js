(() => {
  const D = window.DECK, S = D.slides;
  const $ = s => document.querySelector(s);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;' }[c]));
  const IMG = n => `assets/img/${n}.webp`, VID = n => `assets/video/${n}.mp4`, POSTER = n => `assets/video/${n}.jpg`;

  // 글자 단위 모션 텍스트. *강조* 지원. base: 시작 순번
  let ci = 0;
  function kt(str, base) {
    if (base !== undefined) ci = base;
    return String(str).split(/(\*[^*]+\*)/).map(part => {
      const hl = /^\*.*\*$/.test(part);
      const t = hl ? part.slice(1, -1) : part;
      const chars = t.split(/(\s+)/).map(word => /^\s+$/.test(word) ? word.replace(/\n/g,'<br>') : `<span class="kw">${[...word].map(ch=>`<span class="ch" style="--i:${ci++}">${esc(ch)}</span>`).join('')}</span>`).join('');
      return hl ? `<span class="hl" style="--i:${ci}">${chars}</span>` : chars;
    }).join('');
  }
  const rich = s => esc(s).replace(/\*([^*]+)\*/g, '<em>$1</em>').replace(/\n/g, '<br>');
  const lines = (arr, cls = 'line') => { ci = 0; return arr.map((l, i) => `<span class="${cls}" style="--l:${i}">${kt(l)}</span>`).join(''); };
  const art = (s, cls = '') => s.img ? `<figure class="art ${cls}"><img src="${IMG(s.img)}" alt="" onerror="this.closest('figure').classList.add('missing')"><div class="art-fallback" aria-hidden="true"><i></i><i></i><i></i></div></figure>` : '';
  const kicker = s => s.kicker ? `<div class="kicker rise" style="--d:0">${esc(s.kicker)}</div>` : '';
  const foot = (s, d = 12) => s.foot ? `<p class="foot rise" style="--d:${d}">${rich(s.foot)}</p>` : '';
  const quote = (s, d = 9) => s.quote ? `<blockquote class="quote rise" style="--d:${d}"><span class="type">${esc(s.quote)}</span></blockquote>` : '';
  const marquee = (txt = 'VIBE CODING') => `<div class="marquee" aria-hidden="true"><div>${Array(10).fill(`<span>${txt}</span><b>✦</b>`).join('')}</div></div>`;

  const R = {
    practice: s => `<div class="practice-copy"><div class="tag rise" style="--d:0">TABLET MINI LAB</div><h2 class="huge">${lines([s.title])}</h2><p class="practice-desc rise" style="--d:5">QR을 찍고, 한두 줄로 부탁해요.<br>실명 대신 <b>별명</b>으로 들어와요.</p><a class="practice-link pop" style="--d:7" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.url.replace(/^https?:\/\//,''))} ↗</a>${s.showClassCode?`<div class="practice-code pop" style="--d:9">수업 코드 <b>${esc(s.classCode)}</b></div>`:''}<p class="practice-small rise" style="--d:10">만들기 → 직접 눌러 보기 → 이렇게 고쳐 줘 → 링크·저장으로 가져가기</p></div><figure class="practice-qr pop" style="--d:3"><img src="assets/img/live-class-qr.svg" alt="https://sudoai.alluser.kr 접속 QR 코드"><figcaption>한 줄의 생각, 나만의 작은 앱.</figcaption></figure>`,
    llm: s => window.LLM.render(s),
    cover: s => `
      ${s.video ? '' : art(s, 'art-hero')}
      <div class="cover-text">
        <div class="tag rise" style="--d:0">${esc(D.school)} 특강</div>
        <h1 class="mega">${lines(s.title)}</h1>
        <p class="sub rise" style="--d:10">${esc(s.sub)}</p>
        <p class="meta rise" style="--d:12">${esc(D.school)} · ${esc(D.speaker)}</p>
      </div>${marquee()}`,
    map: s => `
      <h2 class="title">${lines([s.title])}</h2>
      <div class="map">${s.items.map((it, i) => `
        <div class="map-card pop" style="--d:${4 + i * 2.5}">
          <span class="map-k">${esc(it.k)}</span><span class="map-n">${String(i + 1).padStart(2, '0')}</span>
          <h3>${esc(it.h)}</h3><p>${esc(it.p)}</p></div>`).join('<div class="map-arrow pop" style="--d:5">→</div>')}</div>`,
    chapter: s => `
      <div class="ghost-no">${esc(s.no)}</div>
      <div class="chapter-text">
        <div class="tag light rise" style="--d:0">SESSION ${esc(s.no)} · ${esc(D.stages[s.stage - 1])}</div>
        <h1 class="big">${lines(s.title)}</h1>
        <p class="sub rise" style="--d:12">${esc(s.sub)}</p>
      </div>${marquee(`STAGE ${s.no}`)}`,
    statement: s => `
      ${art(s, 'art-side')}${s.props ? `<img class="type-props" src="${IMG(s.props)}" alt="">` : ''}
      <div class="statement ${s.img ? 'with-art' : ''}">
        <h2 class="huge">${lines(s.lines)}</h2>${quote(s)}${foot(s)}
      </div>`,
    book: s => `
      <div class="book-wrap pop" style="--d:2"><div class="book"><div class="book-front"><span>추천도서</span><b>${esc(s.title)}</b><i>${esc(s.author)}</i></div><div class="book-side"></div></div></div>
      <div class="book-text"><div class="kicker rise" style="--d:0">『${esc(s.title)}』 ${esc(s.author)}</div><h2 class="huge">${lines(s.line)}</h2></div>`,
    versus: s => `
      ${s.faint ? art(s, 'art-faint') : ''}${kicker(s)}<h2 class="title">${lines([s.title])}</h2>
      <div class="versus">
        <div class="vs-card a pop" style="--d:5"><span class="vs-tag">${esc(s.a.tag)}</span><p>${rich(s.a.h)}</p></div>
        <div class="vs-mid pop" style="--d:7">VS</div>
        <div class="vs-card b pop" style="--d:8"><span class="vs-tag">${esc(s.b.tag)}</span><p>${rich(s.b.h)}</p></div>
      </div>${s.c ? `<p class="vs-c step">${rich(s.c)}</p>` : ''}`,
    list: s => `
      ${art(s, 'art-side')}
      <div class="col ${s.img ? 'with-art' : ''}">
        ${kicker(s)}<h2 class="title">${lines([s.title])}</h2>
        <ol class="rows">${s.items.map((it, i) => `<li class="row slide-in" style="--d:${5 + i * 2.2}"><span class="row-n">${i + 1}</span><b>${esc(it.h)}</b><span>${esc(it.p)}</span></li>`).join('')}</ol>
        ${foot(s, 5 + s.items.length * 2.2 + 2)}
      </div>`,
    grid: s => `
      ${art(s, s.faint ? 'art-faint' : 'art-side')}
      <div class="col ${s.img && !s.faint ? 'with-art' : ''}">
        ${kicker(s)}<h2 class="title">${lines([s.title])}</h2>
        <div class="grid g${s.items.length}">${s.items.map((it, i) => `<div class="cell pop" style="--d:${5 + i * 1.8}"><b>${esc(it.h)}</b><span>${esc(it.p)}</span></div>`).join('')}</div>
      </div>`,
    term: s => `
      ${art(s, 'art-side')}
      <div class="term with-art">
        <div class="term-eng rise" style="--d:0">${esc(s.eng)}</div>
        <h1 class="word">${lines([s.word])}</h1>
        <p class="def rise" style="--d:9">${rich(s.def)}</p>
        <p class="origin rise" style="--d:12">${esc(s.origin)}</p>
      </div>`,
    flow: s => `
      ${s.img ? art(s, 'art-faint') : ''}
      <h2 class="title center">${lines([s.title])}</h2>
      <div class="flow n${s.steps.length} ${s.loop ? 'loop' : ''}">
        <div class="flow-line"></div>
        ${s.steps.map((st, i) => `<div class="node pop" style="--d:${5 + i * 2}"><span class="node-n">${i + 1}</span><b>${esc(st.h)}</b><span>${esc(st.p)}</span></div>`).join('')}
        ${s.loop ? '<div class="flow-back rise" style="--d:16"><span>↺ 다시 한 바퀴</span></div>' : ''}
      </div>`,
    example: s => `
      ${art(s, 'art-side')}
      <div class="col with-art">
        <div class="ex-no rise" style="--d:0">문제 ${esc(s.no)}</div>
        <h2 class="title">${lines([s.title])}</h2>
        <dl class="ex">${s.rows.map(([k, v], i) => `<div class="slide-in" style="--d:${5 + i * 2}"><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <p class="check pop" style="--d:12"><b>내가 확인할 것</b>${esc(s.check)}</p>
      </div>`,
    prompt: s => `
      <h2 class="title">${lines([s.title])}</h2>
      <div class="prompts">
        <div class="pcard bad pop" style="--d:4"><span class="ptag">막연한 요청</span><p>${esc(s.bad)}</p><small>AI가 짐작할 것: 과목? 시험 순서? 축? 빈칸?</small></div>
        <div class="pcard good pop" style="--d:7"><span class="ptag">구체적인 요청</span><p class="type">${esc(s.good)}</p></div>
      </div>`,
    quiz: s => s.single ? `
      ${s.id==='q-memory' ? '<div class="memory-quiz-label">O / X</div>' : `${kicker(s)}<h2 class="title quiz-title">${lines([s.title])}</h2>`}
      <div class="quiz-question">${esc(s.question).replace(/\n/g, '<br>')}</div>
      ${s.img ? `<img class="quiz-art" src="${IMG(s.img)}" alt="" onerror="this.style.display='none'">` : '<div class="memory-quiz-art" aria-hidden="true">↺ <span>대화</span> → <b>AI</b><small>배우기 ≠ 다시 읽기</small></div>'}
      ${s.metric ? `<div class="quiz-metric" data-counter>${esc(s.metric)}</div>` : ''}
      <div class="quiz ox single-quiz" data-answer="${s.answer}">
        <button class="q-opt" type="button" data-k="a" aria-label="O, 맞다"><span class="q-n">O</span><p>맞다</p><span class="q-mark">${s.answer==='a'?'정답':'X'}</span></button>
        <button class="q-opt" type="button" data-k="b" aria-label="X, 아니다"><span class="q-n">X</span><p>아니다</p><span class="q-mark">${s.answer==='b'?'정답':'X'}</span></button>
      </div>
      <div class="quiz-count" aria-live="polite" hidden><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" pathLength="1"/></svg><b>3</b></div>
      <p class="why step">${rich(s.why)}</p><p class="quiz-hint">O / X 선택 또는 → 정답 공개 · 한 번 더 → 해설</p>` : `
      ${s.faint ? art(s, 'art-faint') : ''}${kicker(s)}<h2 class="title">${lines([s.title])}</h2>
      <div class="quiz ${s.ox ? 'ox' : ''}" data-answer="${s.answer}">
        <div class="q-opt" data-k="a"><span class="q-n">${s.ox ? 'Q1' : '①'}</span><p>${esc(s.a).replace(/\n/g, '<br>')}</p><span class="q-mark">${s.ox ? (s.answer === 'a' ? 'O' : 'X') : (s.answer === 'a' ? '정답' : '✕')}</span></div>
        <div class="q-opt" data-k="b"><span class="q-n">${s.ox ? 'Q2' : '②'}</span><p>${esc(s.b).replace(/\n/g, '<br>')}</p><span class="q-mark">${s.ox ? (s.answer === 'b' ? 'O' : 'X') : (s.answer === 'b' ? '정답' : '✕')}</span></div>
      </div>
      <p class="why step">${rich(s.why)}</p>`,
    demo: s => `
      ${art(s, 'art-faint')}
      <div class="demo-head"><span class="live">● LIVE</span><h2 class="title">${lines([s.title])}</h2></div>
      <div class="demo">
        <div class="terminal pop" style="--d:4"><div class="term-bar"><i></i><i></i><i></i><span>AI 코딩 도구 · ${esc(s.dir || 'study-check')}</span><button class="copy" type="button">복사</button></div><p class="type">${esc(s.prompt)}</p></div>
        <ul class="checks">${s.checks.map((c, i) => `<li class="slide-in" style="--d:${8 + i * 2}"><span class="box"></span>${esc(c)}</li>`).join('')}</ul>
      </div>`,
    spot: s => {
      const ser = s.series ? S.filter(x => x.series === s.series) : [], me = ser.indexOf(s);
      const dots = ser.length > 1 ? `<ol class="spot-dots">${ser.map((x, k) => `<li class="${k === me ? 'on' : k < me ? 'done' : ''}">${esc(x.dot || x.y || '')}</li>`).join('')}</ol>` : '';
      return `
      <figure class="art art-full"><img src="${IMG(s.img)}" alt="" onerror="this.closest('figure').classList.add('missing')"><div class="motion" data-motion="${esc(s.motion || s.img)}"></div><div class="art-fallback" aria-hidden="true"><i></i><i></i><i></i></div></figure>
      <div class="spot-text">
        ${kicker(s)}
        ${s.y ? `<div class="spot-y rise" style="--d:1">${esc(s.y)}</div>` : ''}
        <h2 class="spot-h">${lines(Array.isArray(s.h) ? s.h : [s.h])}</h2>
        ${s.p ? `<p class="spot-p rise" style="--d:10">${rich(s.p)}</p>` : ''}
        ${foot(s, 13)}
      </div>${dots}`;
    },
    timeline: s => `
      ${kicker(s)}<h2 class="title">${lines([s.title])}</h2>
      <div class="tl" style="--n:${s.items.length}"><div class="tl-line"></div>
        ${s.items.map((it, i) => `<div class="tl-item pop ${it.now ? 'now' : ''}" style="--d:${5 + i * 1.4}"><span class="tl-y">${esc(it.y)}</span><i class="tl-dot"></i><b>${esc(it.h)}</b><span class="tl-p">${esc(it.p)}</span></div>`).join('')}
      </div>${foot(s, 5 + s.items.length * 1.4 + 2)}`,
    gallery: s => `
      ${kicker(s)}<h2 class="title">${lines([s.title])}</h2>
      <div class="gallery">${s.items.map((it, i) => `<figure class="gcard pop" style="--d:${4 + i * 1.3}"><div class="gimg"><img src="${IMG(it.img)}" alt="" onerror="this.parentNode.classList.add('missing')"></div><figcaption><b>${esc(it.h)}</b><span>${esc(it.p)}</span></figcaption></figure>`).join('')}</div>
      ${foot(s, 4 + s.items.length * 1.3 + 2)}`,
    sort: s => `
      ${kicker(s)}<h2 class="title">${lines([s.title])}</h2>
      <ol class="sort">${s.items.map((it, i) => `<li class="srow slide-in" style="--d:${5 + i * 1.6}"><span class="s-q">${esc(it.q)}</span><span class="s-a step ${esc(it.who)}">${esc(it.a)}</span></li>`).join('')}</ol>
      ${s.foot ? `<p class="foot step">${rich(s.foot)}</p>` : ''}`,
    movie: s => `
      ${kicker(s)}<h2 class="title movie-title">${lines([s.title])}</h2>
      <div class="movie">
        <figure class="movie-frame pop" style="--d:4">
          <video class="movie-v" src="${VID(s.src)}" poster="${POSTER(s.src)}" muted playsinline preload="metadata"
            onerror="this.closest('figure').classList.add('missing')"></video>
          <div class="movie-missing"><b>영상 준비 중</b><span>assets/video/${esc(s.src)}.mp4 를 넣으면 여기서 재생돼요</span></div>
          <button class="movie-play" type="button" aria-label="재생·일시정지">▶</button>
        </figure>
        <ol class="chapters">${s.chapters.map((c, i) => `<li class="slide-in" style="--d:${7 + i * 1.6}"><button type="button" data-t="${c.t}"><span class="ch-t">${Math.floor(c.t / 60)}:${String(c.t % 60).padStart(2, '0')}</span><b>${esc(c.h)}</b><small>${esc(c.p)}</small></button></li>`).join('')}</ol>
      </div>`,
    clear: s => `
      <div class="clear">
        <div class="clear-stage pop" style="--d:0">SESSION ${esc(s.no)}</div>
        <div class="clear-word">${kt('CLEAR', 0)}</div>
        <h2 class="big">${lines(s.lines)}</h2>
        <p class="next rise" style="--d:14">${esc(s.next)} <span>· 쉬는 시간 10분</span></p>
      </div>`,
    reveal: s => `
      ${kicker(s)}
      <div class="reveal">
        <div class="rv ab pop" style="--d:3"><span>A</span>${esc(s.a)}</div>
        <div class="rv ab pop" style="--d:5"><span>B</span>${esc(s.b)}</div>
        <div class="rv c step"><span>C</span><b>${rich(s.c)}</b></div>
      </div>`,
    finale: s => `<div class="finale"><h1>${s.lines.map((l, i) => `<span class="fl" style="--l:${i}">${kt(l, i * 14)}</span>`).join('')}</h1></div>`,
    study: s => `<div class="study-scene" data-scene="0">
      <div class="study-books" aria-hidden="true">${Array.from({length:7},(_,i)=>`<i style="--book:${i}"></i>`).join('')}</div>
      <img class="study-art" src="${IMG('v5-study')}" alt="" onerror="this.style.display='none'">
      <div class="study-panel" data-panel="0"><p class="study-eyebrow">NEXT STAGE · 내일의 나</p><h1>AI가<br><strong>똑똑해질수록</strong></h1></div>
      <div class="study-panel" data-panel="1"><h1><span>내가</span><br><strong>아는 것이</strong></h1></div>
      <div class="study-panel" data-panel="2"><h1>더<br><strong>중요해져요</strong></h1></div>
      <div class="study-panel" data-panel="3"><h1 class="study-link">아는 만큼 <strong>묻고,</strong><br>아는 만큼 <strong>확인해요</strong></h1></div>
      <div class="study-panel study-climax" data-panel="4"><p class="study-eyebrow study-label">그러니까,</p><h1 class="study-final" aria-label="공부 열심히 하세요!"><span class="study-slam-line" aria-hidden="true">${[...'공부 열심히'].map((ch,i)=>ch===' '?'<span class="slam-space"> </span>':`<span class="slam-char" style="--slam:${i}">${ch}</span>`).join('')}</span><strong class="study-slam-line" aria-hidden="true">${[...'하세요!'].map((ch,i)=>`<span class="slam-char" style="--slam:${i+6}">${ch}</span>`).join('')}</strong></h1></div>
      <p class="study-thanks">오늘 고마웠어요 · 수도여고</p><span class="study-complete">MISSION COMPLETE</span>
      <div class="study-progress" aria-hidden="true">${Array.from({length:6},(_,i)=>`<i data-dot="${i}"></i>`).join('')}</div>
    </div>`,
    complete: s => `
      ${s.video ? '' : art(s, 'art-side')}
      <div class="complete">
        <h1 class="arcade">${kt(s.title, 0)}</h1>
        <p class="next rise" style="--d:12">${esc(s.next)}</p>
        <p class="press">${esc(s.press)}</p>
      </div>`,
  };

  window.FX_META.assign(S);
  // 렌더
  const host = $('#slides');
  S.forEach((s, i) => {
    const el = document.createElement('section');
    el.className = `slide t-${s.t} stage-${s.stage}`;
    el.innerHTML = R[s.t](s);
    el.dataset.i = i;
    if(s.id==='q-memory') el.classList.add('memory-quiz');
    el.dataset.fx = s._fx;
    if (s.t==='statement' && s.foot?.includes('54명')) el.insertAdjacentHTML('beforeend','<div class="research-count"><b data-counter>54</b><span>참여자 · 명</span></div>');
    if (s.t==='prompt') el.insertAdjacentHTML('beforeend','<img class="chat-girl" src="assets/img/v5-chat-girl.webp" alt="" onerror="this.style.display=\'none\'"><span class="chat-result bad">X</span><span class="chat-result good">✓</span>');
    if (s.t==='demo') el.insertAdjacentHTML('beforeend','<span class="chat-result good demo-result">✓</span>');
    host.appendChild(el);
  });
  const slides = [...host.children];

  function fitTypography() {
    slides.forEach(el=>{
      const hidden=!el.classList.contains('active');
      if(hidden){el.style.display='flex';el.style.visibility='hidden';}
      el.querySelectorAll('.huge,.big,.word,.mega,.spot-h,.title,.finale h1').forEach(h=>{
        h.style.fontSize='';const max=h.clientWidth, original=parseFloat(getComputedStyle(h).fontSize);
        const ls=[...h.querySelectorAll(':scope > .line,:scope > .fl')];
        const width=Math.max(...(ls.length?ls:[h]).map(n=>{const range=document.createRange();range.selectNodeContents(n);return range.getBoundingClientRect().width;}));
        if(width>max && max>0)h.style.fontSize=`${Math.max(45,original*max/width*.98)}px`;
      });
      if(hidden){el.style.display='';el.style.visibility='';}
    });
  }
  document.fonts.ready.then(fitTypography);

  // 배경 레이어 (영상 → 포스터 → 이미지 → 색)
  const bg = $('#bg');
  function setBg(s) {
    const key = s.video || '';
    if (bg.dataset.key === key) return;
    bg.dataset.key = key;
    const old = [...bg.children];
    old.forEach(o => { o.classList.remove('on'); setTimeout(() => o.remove(), 900); });
    if (!key) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { const im=document.createElement('img'); im.className='bgv on'; im.src=POSTER(key); im.alt=''; bg.append(im); return; }
    const v = document.createElement('video');
    Object.assign(v, { muted: true, loop: true, playsInline: true, autoplay: true, preload: 'auto' });
    v.setAttribute('muted', ''); v.poster = POSTER(key);
    v.className = 'bgv';
    v.src = VID(key);
    v.onerror = () => {
      const im = document.createElement('img'); im.className = 'bgv kb'; im.alt = '';
      im.src = s.img ? IMG(s.img) : POSTER(key);
      im.onerror = () => im.remove();
      v.replaceWith(im); requestAnimationFrame(() => im.classList.add('on'));
    };
    bg.appendChild(v);
    requestAnimationFrame(() => requestAnimationFrame(() => v.classList.add('on')));
    v.play?.().catch(() => {});
  }

  // 상태
  let cur = -1, step = 0;
  const steps = el => [...el.querySelectorAll('.step, .quiz')];
  const total = S.length;
  const fmt = sec => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, '0')}`;
  const plannedBefore = i => S.slice(0, i).reduce((a, s) => a + (s.m || 0), 0);

  // 진행 막대: 스테이지별 구간
  const prog = $('#progress');
  prog.innerHTML = S.map((s, i) => `<i data-i="${i}" class="st${s.stage}" style="flex:${s.m || 1}"></i>`).join('');
  prog.addEventListener('click', e => { const i = e.target.dataset.i; if (i) go(+i); });

  function applyStep(el) {
    const st = steps(el);
    st.forEach((x, k) => x.classList.toggle('shown', k < step));
  }
  // 그림 모션: assets/motion/<이름>.js 가 window.MOTION[이름] = (host, opt) => 정지함수 를 등록해요.
  window.MOTION = window.MOTION || {};
  const motionLoads = {}, PRINT = new URLSearchParams(location.search).has('print');
  const loadMotion = name => motionLoads[name] || (motionLoads[name] = window.MOTION[name] ? Promise.resolve(window.MOTION[name]) : new Promise(res => {
    const sc = document.createElement('script');
    sc.src = `assets/motion/${name}.js`;
    sc.onload = () => res(window.MOTION[name] || null);
    sc.onerror = () => res(null);
    document.head.appendChild(sc);
  }));
  function stopMotion(el) {
    el?.querySelectorAll('.motion').forEach(h => { try { h._stop?.(); } catch (e) { console.warn(e); } h._stop = null; h.replaceChildren(); });
  }
  function startMotion(el) {
    if (PRINT) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.querySelectorAll('.motion').forEach(async h => {
      const f = await loadMotion(h.dataset.motion);
      if (!f || slides[cur] !== el) return;
      stopMotion({ querySelectorAll: () => [h] });
      try { h._stop = f(h, { reduced }) || null; } catch (e) { console.warn('motion', h.dataset.motion, e); }
    });
  }
  function startStudy(el, end = false) {
    const scene = el.querySelector('.study-scene'); if (!scene) return;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let phase = end || reduced ? 5 : 0, timer = 0, burst = null, stopped = false;
    const holds = [3500, 3500, 3500, 4000, 5500];
    function show() {
      clearTimeout(timer); burst?.(); burst = null;
      scene.dataset.scene = phase;
      scene.querySelectorAll('[data-panel]').forEach(n => { const on = +n.dataset.panel === Math.min(phase,4); n.classList.toggle('current',on); n.setAttribute('aria-hidden',!on); });
      scene.querySelectorAll('[data-dot]').forEach(n=>n.classList.toggle('on',+n.dataset.dot<=phase));
      if (phase === 4 && !reduced) burst = window.FX_climax(el);
      if (phase < 5 && !reduced && !stopped) timer = setTimeout(()=>{phase++;show();},holds[phase]);
    }
    show();
    el._study = { next(){if(phase>=5)return false;phase++;show();return true;}, prev(){if(phase<=0)return false;phase--;show();return true;},stop(){stopped=true;clearTimeout(timer);burst?.();} };
  }
  function go(i, fromStep) {
    i = Math.max(0, Math.min(total - 1, i));
    if (i === cur) return;
    const prev = slides[cur];
    if (prev) clearTimeout(prev._movieTimer);
    if (prev) prev.querySelectorAll('.movie-v').forEach(v => v.pause());
    stopMotion(prev);
    prev?._stopFX?.();
    prev?._study?.stop();
    prev?._stopLLM?.();
    prev?._quizRun?.stop();
    prev?._quizBurst?.();
    if (prev?.dataset.fx === "gridwave") prev.querySelector(".map-card,.gcard,.cell")?.classList.add("fx-grid-exit");
    if (prev) { prev.classList.remove('active', 'in'); prev.classList.add('leaving'); clearTimeout(prev._leaveTimer); prev._leaveTimer=setTimeout(() => prev.classList.remove('leaving'), 700); }
    cur = i;
    const el = slides[i], s = S[i];
    step = fromStep === 'end' ? steps(el).length : 0;
    if(s.id==='q-memory' && matchMedia('(prefers-reduced-motion: reduce)').matches) step=steps(el).length;
    delete el.dataset.choice;
    el.querySelectorAll('.single-quiz button').forEach(b=>{b.classList.remove('selected');b.setAttribute('aria-pressed','false');});
    applyStep(el);
    clearTimeout(el._leaveTimer); el.classList.remove('leaving');
    el.classList.add('active');
    void el.offsetWidth;
    el.classList.add('in');
    setBg(s);
    document.body.dataset.type = s.t;
    document.body.dataset.theme = ['chapter', 'clear', 'finale', 'complete'].includes(s.t) ? 'dark' : 'light';
    $('#hud-stage').textContent = s.stage ? `STAGE 0${s.stage} · ${D.stages[s.stage - 1]}` : '오프닝';
    $('#hud-page').textContent = `${i + 1} / ${total}`;
    [...prog.children].forEach((b, k) => b.classList.toggle('done', k <= i));
    $('#notes-title').textContent = `${i + 1}. ${(s.h && [].concat(s.h).join(' ')) || (s.title && (Array.isArray(s.title) ? s.title.join(' ') : s.title)) || s.word || (s.lines || []).join(' ').replace(/\*/g, '')}`;
    $('#notes-time').textContent = `이 장 ${s.m || 0}분 · 계획상 시작 ${fmt(plannedBefore(i) * 60)}`;
    $('#notes-body').textContent = s.n || '';
    const nx = S[i + 1];
    $('#notes-next').textContent = nx ? `다음 → ${(nx.title && (Array.isArray(nx.title) ? nx.title.join(' ') : nx.title)) || nx.word || (nx.lines || []).join(' ').replace(/\*/g, '')}` : '마지막 장';
    try { history.replaceState(null, '', `#${i + 1}`); localStorage.setItem('sudo-vibe-slide', i); } catch (e) {}
    el.querySelectorAll('.copy').forEach(b => b.onclick = () => { navigator.clipboard?.writeText(s.prompt); b.textContent = '복사됨'; });
    el.querySelectorAll(".fx-grid-exit").forEach(n=>n.classList.remove("fx-grid-exit"));
    el._stopFX = window.FX[s._fx]?.(el, { reduced: matchMedia("(prefers-reduced-motion: reduce)").matches, previous: prev });
    startMotion(el);
    startStudy(el, fromStep === "end");
    if (s.t === "llm") el._stopLLM = window.LLM.start(el, fromStep === "end");
    el.querySelectorAll('.single-quiz button').forEach(b=>b.onclick=()=>{
      if(step>0 || el._quizRun)return;
      el.querySelectorAll('.single-quiz button').forEach(n=>{n.classList.toggle('selected',n===b);n.setAttribute('aria-pressed',n===b);});
      el.dataset.choice=b.dataset.k;next();
    });
    const mv = el.querySelector('.movie-v');
    if (mv && !matchMedia("(prefers-reduced-motion: reduce)").matches) el._movieTimer=setTimeout(() => { if (slides[cur] === el) mv.play?.().catch(() => {}); }, 900);
  }

  // 영상 장: 재생·일시정지, 장면 바로가기, 현재 장면 표시
  function toggleMovie() {
    const v = slides[cur]?.querySelector('.movie-v');
    if (!v) return false;
    v.paused ? v.play?.().catch(() => {}) : v.pause();
    return true;
  }
  slides.forEach(el => {
    const v = el.querySelector('.movie-v');
    if (!v) return;
    const fig = v.closest('figure'), btns = [...el.querySelectorAll('.chapters button')];
    const sync = () => {
      fig.classList.toggle('paused', v.paused);
      const t = v.currentTime;
      btns.forEach((b, k) => b.classList.toggle('now', t >= +b.dataset.t && (k === btns.length - 1 || t < +btns[k + 1].dataset.t)));
    };
    ['play', 'pause', 'timeupdate', 'seeked', 'ended'].forEach(e => v.addEventListener(e, sync));
    fig.querySelector('.movie-play').onclick = () => toggleMovie();
    v.addEventListener('click', () => toggleMovie());
    btns.forEach(b => b.onclick = () => { v.currentTime = +b.dataset.t; v.play?.().catch(() => {}); });
    sync();
  });
  function quizCountdown(el, done) {
    let timer=0,stopped=false;const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let ring=el.querySelector('.quiz-count');
    if(!ring){ring=document.createElement('div');ring.className='quiz-count';ring.innerHTML='<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="52" pathLength="1"/></svg><b>3</b>';el.append(ring);}
    ring.hidden=false;let value=3,anim=null;
    const stop=()=>{stopped=true;clearTimeout(timer);anim?.cancel();ring.hidden=true;el._quizRun=null;};
    const tick=()=>{if(stopped)return;if(value===0){stop();done();const answer=el.querySelector('.quiz').dataset.answer;if(!el.dataset.choice||el.dataset.choice===answer)el._quizBurst=window.FX_burst(el,{reduced});return;}
      ring.querySelector('b').textContent=value--;anim?.cancel();if(!reduced)anim=ring.querySelector('circle').animate([{strokeDashoffset:0},{strokeDashoffset:1}],{duration:1000,fill:'both'});timer=setTimeout(tick,1000);
    };
    el._quizRun={stop};if(reduced){value=0;}tick();
  }
  function next() {
    const el = slides[cur], n = steps(el).length;
    if (el._llmScene?.next()) return;
    if (el._study?.next()) return;
    if (el._quizRun) return;
    if (S[cur].t === 'quiz' && step === 0) {quizCountdown(el,()=>{step++;applyStep(el);});return;}
    if (step < n) { step++; applyStep(el); return; }
    go(cur + 1);
  }
  function prev() {
    const el = slides[cur];
    if (el._llmScene?.prev()) return;
    if (el._study?.prev()) return;
    if (el._quizRun) {el._quizRun.stop();return;}
    el._quizBurst?.();
    if (step > 0) { step--; applyStep(el); return; }
    go(cur - 1, 'end');
  }

  // 화면 맞춤 (1920×1080 기준)
  const stageEl = $('#stage');
  function fit() {
    const viewport = $('#viewport');
    const vw = viewport.clientWidth, vh = Math.max(1, viewport.clientHeight - (notesOn ? $('#notes').offsetHeight : 0));
    const k = Math.min(vw / 1920, vh / 1080);
    stageEl.style.transform = `translate(-50%, -50%) scale(${k})`;
    stageEl.style.top = `${vh / 2}px`;
    const notice = $('#rotate-notice');
    if(notice) notice.hidden = !(window.innerWidth <= 600 && window.innerHeight > window.innerWidth && !rotationDismissed);

  }
  let notesOn = false, rotationDismissed = false;
  $('#rotate-dismiss').addEventListener('click',()=>{rotationDismissed=true;$('#rotate-notice').hidden=true;});
  function toggleNotes() { notesOn = !notesOn; $('#notes').hidden = !notesOn; fit(); }

  // 타이머
  let t0 = null;
  setInterval(() => {
    const now = new Date();
    const clock = `${now.getHours()}:${String(now.getMinutes()).padStart(2, '0')}`;
    $('#hud-clock').textContent = t0 ? `${clock} · 경과 ${fmt((Date.now() - t0) / 1000)}` : clock;
  }, 1000);

  // 전체 보기
  const ov = $('#overview');
  function toggleOverview() {
    if (!ov.hidden) { ov.hidden = true; return; }
    ov.innerHTML = S.map((s, i) => `<button data-i="${i}" class="${i === cur ? 'cur' : ''}"><b>${i + 1}</b><span>${esc(((s.title && (Array.isArray(s.title) ? s.title.join(' ') : s.title)) || s.word || (s.lines || []).join(' ')).replace(/\*/g, ''))}</span><i>STAGE ${s.stage || 0} · ${s.m}분</i></button>`).join('');
    ov.hidden = false;
  }
  ov.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { go(+b.dataset.i); ov.hidden = true; } });

  document.addEventListener('keydown', e => {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest('a,button,input,textarea,select,[contenteditable="true"]')) return;
    const k = e.key;
    if (['ArrowRight', 'PageDown', ' ', 'Enter'].includes(k)) { e.preventDefault(); next(); }
    else if (['ArrowLeft', 'PageUp', 'Backspace'].includes(k)) { e.preventDefault(); prev(); }
    else if (k === 'Home') go(0);
    else if (k === 'End') go(total - 1);
    else if (k === 'n' || k === 'N') toggleNotes();
    else if (k === 'o' || k === 'O' || k === 'Escape') toggleOverview();
    else if (k === 'f' || k === 'F') { document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); }
    else if (k === 'h' || k === 'H') document.body.classList.toggle('no-hud');
    else if (k === 't' || k === 'T') t0 = t0 ? null : Date.now();
    else if (k === 'p' || k === 'P') toggleMovie();
  });
  const viewport = $('#viewport');
  const interactive = node => node.closest('button,a,input,textarea,select,video,[contenteditable="true"],[role="button"]');
  let gesture = null, swipeAt = -Infinity;
  viewport.addEventListener('click', e => {
    if(interactive(e.target) || performance.now()-swipeAt < 650) return;
    const box=viewport.getBoundingClientRect(), x=(e.clientX-box.left)/box.width;
    if(x<1/3)prev();else if(x>2/3)next();
  });
  viewport.addEventListener('touchstart', e => {
    gesture = e.touches.length===1 && !interactive(e.target) ? {x:e.touches[0].clientX,y:e.touches[0].clientY} : null;
  }, {passive:true});
  viewport.addEventListener('touchend', e => {
    if(!gesture)return;
    const dx=e.changedTouches[0].clientX-gesture.x,dy=e.changedTouches[0].clientY-gesture.y;
    gesture=null;
    if(Math.abs(dx)>Math.max(30,viewport.clientWidth*.08) && Math.abs(dx)>Math.abs(dy)*1.3){swipeAt=performance.now();(dx<0?next:prev)();}
  }, {passive:true});
  viewport.addEventListener('touchcancel',()=>{gesture=null;},{passive:true});
  window.addEventListener('resize', fit);
  window.visualViewport?.addEventListener('resize', fit);
  window.visualViewport?.addEventListener('scroll', fit);

  const qs = new URLSearchParams(location.search);
  if (qs.has('print')) {
    document.body.classList.add('print');
    slides.forEach((el, i) => { el.classList.add('active', 'in'); steps(el).forEach(x => x.classList.add('shown')); });
    S.forEach((s, i) => {
      if (!s.video) return;
      const im = document.createElement('img'); im.className = 'print-bg'; im.alt = '';
      im.src = POSTER(s.video); im.onerror = () => { im.onerror = () => im.remove(); im.src = s.img ? IMG(s.img) : ''; };
      slides[i].prepend(im);
    });
    return;
  }
  fit();
  const h = parseInt(location.hash.slice(1), 10);
  go(Number.isFinite(h) ? h - 1 : 0);
})();
