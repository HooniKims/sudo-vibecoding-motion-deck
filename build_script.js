// slides.js → 발표대본.md (강사용 대본·시간표)
global.window = {};
require('./slides.js');
const D = window.DECK, fs = require('fs');
const strip = s => String(s || '').replace(/\*/g, '');
const head = s => strip((s.title && (Array.isArray(s.title) ? s.title.join(' ') : s.title)) || s.word || (s.lines || []).join(' '));
let out = `# ${D.title} · 발표 대본\n\n${D.school} · ${D.speaker} · ${D.slides.length}장\n\n`;
const tot = [0, 0, 0, 0]; D.slides.forEach(s => tot[s.stage] += s.m);
out += `| 구간 | 계획 |\n|---|---|\n| 오프닝 | ${tot[0]}분 |\n` + D.stages.map((n, i) => `| STAGE 0${i + 1} ${n} | ${tot[i + 1]}분 |`).join('\n') + `\n| 합계(휴식 제외) | ${tot.reduce((a, b) => a + b)}분 |\n\n`;
out += `차시 구성: 1차시 = 오프닝 + STAGE 01 (${tot[0] + tot[1]}분), 2차시 = STAGE 02 (${tot[2]}분), 3차시 = STAGE 03 (${tot[3]}분). 차시 사이 휴식 10분.\n\n조작: → / Space 다음, ← 이전, N 대본 보기, O 전체 장 목록, F 전체화면, H 표시줄 숨기기, T 경과 타이머. 일부 장(퀴즈·VS·C 공개)은 →를 한 번 더 눌러야 답이 나와요.\n\n`;
let stage = -1, t = 0;
D.slides.forEach((s, i) => {
  if (s.stage !== stage) { stage = s.stage; out += `\n## ${stage ? `STAGE 0${stage} · ${D.stages[stage - 1]}` : '오프닝'}\n\n`; }
  out += `### ${i + 1}. ${head(s)}  \n\`${s.m}분 · 누적 ${t}→${t + s.m}분\`\n\n${s.n || ''}\n\n`;
  t += s.m;
});
fs.writeFileSync('발표대본.md', out);
console.log('ok', D.slides.length, tot);
