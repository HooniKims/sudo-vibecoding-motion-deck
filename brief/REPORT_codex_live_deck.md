# 태블릿 실습 초대장 · 덱 반영 결과

2026-11-06. `09_태블릿실습/BRIEF_codex_live.md` 추가 요청 2를 반영했다.

- 기존 46장 단어 퀴즈 시연 바로 뒤에 새 **47장 ‘이제 여러분 차례!’**를 추가했다. 총 92장이다.
- 주소: **https://sudoai.alluser.kr**. MIT Nayuki 단일 파일로 오프라인 생성한 SVG QR을 `assets/img/live-class-qr.svg`에 넣었다. 흰 여백은 SVG에 포함된다.
- 주소는 target="_blank", rel="noopener noreferrer" 링크다. 클릭·모바일 터치·포커스 후 Enter가 덱 다음 장 처리를 일으키지 않음을 CDP로 확인했다.
- `slides.js` 말미 practice 객체의 `classCode`와 `showClassCode`로 수업 코드(기본 2026)와 표시 여부를 바꾼다. NAS CLASS_CODE와 일치시켜야 한다.
- 46장 8→7분, 새 47장 1분. 50 / 45 / 50분, 총 145분 유지. 기존 v6의 번호 기반 시간 조정이 끝난 다음 삽입해 다른 장의 배정이 밀리지 않도록 했다.
- README, N 키 노트용 `발표대본.md`, 별도 `발표대본_발표용.md` 갱신. 새 대본에는 질문·받는 말·웃음·무반응 멘트를 넣었다. 웃음 포인트는 기존 33개 + 새 1개 = 34개다.
- 발표용 PDF는 A4 **95쪽**(차시 안내 3쪽 + 92장). Paperlogy 포함. 장별 시간과 누적 시간이 현재 slides.js와 모두 일치한다.

## 검사

v7 `layout-audit.mjs`를 재사용한 `09_태블릿실습/test/deck-audit.mjs`로 전체 92장, 기본·공개 단계 145개 상태씩 검사했다.

| 뷰포트 | 상태 수 | 넘침·겹침·잘림·외톨이 줄 등 | JS 예외 |
|---|---:|---:|---:|
| 1920×1080 | 145 | 0 | 0 |
| 390×844 모바일 | 145 | 0 | 0 |

첫 감사에서 발견한 기존 장의 외톨이 줄과 AI 재입력 그림의 화살표·라벨 겹침도 수정했다. 발표 단어를 바꾸지 않고 의미 단위 줄바꿈을 적용하고 화살표를 옆으로 옮겼다. 새 장 추가로 밀리는 수업 시간 문제는 삽입 순서 조정으로 해결했다.

QR 화면 캡처와 덱 47장 캡처를 macOS Vision QR 인식기로 해독해 두 이미지 모두 `https://sudoai.alluser.kr`임을 확인했다. PDF 전 95쪽의 텍스트 경계를 검사해 본문 여백 밖 0건, 누락 장 제목 0건. 48·49·72·80·95쪽 이미지에서 시연·새 장·클라이맥스·시연 2·엔딩을 직접 확인했다.

증거: `../09_태블릿실습/shots/deck/`, `deck-link.json`, `deck-content-check.json`, `qr-decoded.jsonl`, `pdf-validation.json`, `pdf-review.jpg`. 실제 모바일 기기가 아닌 Chrome CDP 에뮬레이션이다.

## 배포

- 실행: `./build_dist.sh && npx -y wrangler@latest deploy`
- Wrangler 4.158.0 · Worker `sudo-vibecoding`
- 주소: **https://sudogh.alluser.kr/#47**
- Version ID: **7dd4f253-7740-45d6-aa80-2252d3f4a5ea**
- 배포된 slides.js, deck.js, style.css, assets/motion/llm.js, QR SVG의 HTTP 200과 dist SHA-256 일치를 확인했다.
- 기존 main에 커밋·push한다. 정확한 최종 커밋은 완료 응답과 `git log -1`에서 확인할 수 있다.

태블릿 앱은 별도 NAS 서비스다. 이 덱 배포에 NAS 앱은 포함되지 않으며, 앱은 요청대로 로컬 테스트·로컬 git 커밋까지만 수행한다.
