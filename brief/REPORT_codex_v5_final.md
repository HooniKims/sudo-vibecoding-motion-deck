# v5 전체 모션 작업 완료 보고서

2026-11-05 · `BRIEF_codex_v5_fullmotion.md` + `BRIEF_codex_v5_addendum_ref.md`

## 완료 결과

요청 순서 **1 → 5 → 3 → 2 → 4 → 6**으로 완료했습니다. 단계별 보고서 `REPORT_codex_v5_1.md`, `_5.md`, `_3.md`, `_2.md`, `_4.md`, `_6.md`를 남겼습니다.

- 72장 → **78장**. O/X 퀴즈 6장 추가, 기존 complete는 20초 study 엔딩으로 통합.
- 화면 효과 **24종 등록**, 최종 덱에서 **21종 사용**. 모든 장에 효과 배정, 인접 동일 효과 없음.
- 참고 영상의 9가지 연출을 모두 라이브러리와 실제 장에 반영. 영상 속 사람·로고·화면을 복사하지 않았습니다.
- 새 투명 그림 **9종**, 기존 그림 모션 **25개**에 진입·광선·링·서사 반복 변주.
- Paperlogy 400–900만 사용. 로컬 자산만 참조하며 CDN 의존성 없음.
- README 장 수·시간·장 목록 갱신, `build_script.js`로 발표대본 재생성.

## 시간

| 차시 | 장 | 계획 |
|---|---|---:|
| 1차시 · 오프닝 + STAGE 01 | 1–30 | 50분 (7+43) |
| 2차시 · STAGE 02 | 31–54 | 45분 |
| 3차시 · STAGE 03 | 55–78 | 50분 |
| 합계 | 78장 | **145분** |

2차시 여유 5분은 시연 지연·질문에 사용합니다. 차시 사이 쉬는 시간 각10분은 위 합계에서 제외했습니다. 오프닝 지도3→2분, 밸런스4→3분, 코드 뜻2→1분, C공개3→2분으로 조정했습니다.

## 조작과 정지 모드

- →/Space: 단계 공개. 퀴즈에서 첫 →는 3·2·1 후 정답, 다음 →는 해설, 그다음 →는 다음 장입니다. O/X 버튼으로 답 선택도 됩니다.
- 퀴즈 카운트다운 중 ←는 취소합니다. 오답 선택 시 색종이는 생략합니다. 장을 떠나면 남은 공개 예약도 취소합니다.
- 엔딩은 0/3.5/7/10.5/14.5/20초에 여섯 단계가 이어집니다. →/←로 수동 진행 가능하며, 마지막 “공부 열심히 하세요!”와 감사 문장에서 멈춥니다.
- 어떤 장도 자동으로 다음 장으로 넘어가지 않습니다.
- `prefers-reduced-motion`: 효과·영상 자동재생 없음, 엔딩 최종 상태. `?print`: 78장 모두 최종 공개 상태, 엔딩 패널은 마지막 것만 표시.

## 추가 브리프 1–9 적용

| 번호 | 참고 연출 | 구현 및 적용 |
|---:|---|---|
| 1 | 종이 스크랩북 | 흰8–9px 테두리, 찢어진 clip-path, 2° 액자·테이프, 스티커 컷아웃 그림자. spot25장 및 example/list/새 퀴즈 공통 질감, scrapbook 진입은 개별 배정 |
| 2 | 기울어진 라벨 | labels: 노랑/진청록 그림자 판, scale slam, 빨간 SVG 손그림 밑줄. 시연 체크는 순차 ✓ |
| 3 | 카운터·막대·배지 | counter: 숫자 증가 + 여백 막대 + ↗ 배지. 아폴로 퀴즈4KB는 공개 후 증가, MIT54명 카운터 |
| 4 | 원형 타이머 | 모든 퀴즈의 수동 공개 직전 3·2·1 링. timer 모듈도 등록 |
| 5 | 영수증 | list/sort 행 스태거 + CHECKLIST 누적합, 노랑 합계 테두리 |
| 6 | 유광3D·원형 와이프 | CSS 입체 구·큐브·링, 제목 원형 마스크. 표지·2025 등 glossy 배정 |
| 7 | 채팅UI·캐릭터 | 61장 요청 비교 카드 타이핑, 새 학생 컷아웃, X/✓ 도장; 시연46/63장 카드·결과 팝 |
| 8 | SESSION | chapter4/31/55, clear30/54: 큰 번호, 900/400 대비, 이전 장 DOM을 흐린 배경으로 복제·이탈 시 제거 |
| 9 | 카드 물결·확대 | 지도2/47, 만들기39 및 퀴즈45의 gridwave. 카드 진입 시차, 실제 카드가 있는 장은 이탈 시 첫 카드 확대 |

`gridwave`/`tileflip`은 O/X 카드와 그림 figure도 대상으로 포함합니다. spot에서는 그림 모션의 개별 진입을 먼저 보여 준 뒤 배정된 화면 효과로 이어집니다. 큰 화면 효과1개 + 그림/콘텐츠 연출1개를 기본으로 하며 종이 테두리는 공통 질감입니다.

## 검증

- 제공된 **`brief/motion_check/cdpshot.mjs`** 사용. Playwright 미사용.
- 기존 모션25개 × 0.5/3.5/9초 = **75개 실제 재생 프레임**. `motion-sheet-1.jpg`~`5.jpg`로 전부 육안 확인. 영어는 별도로2/4.5/7/10/14초도 확인했습니다.
- 엔딩1/5/12/16/22초, 지도·용어·새 퀴즈·채팅·종이 카드 실제 재생 확인. 글자 위 색종이 침범과 캐릭터 말풍선 잘림을 최종 조정했습니다.
- 직접 CDP 검사 `v5_qa.mjs`: **78장 글자 경계 위반0, 이미지 누락0, 런타임 예외0**. 초기 sort/privacy 하단 넘침2건은 수정 후 재검사0건.
- **25/25 모션 생명주기 통과**: stop 후 rAF0/timer0/자식DOM0/WAAPI0. 두 번 stop, 재시작, reduced-mode 검사 포함.
- 퀴즈 정답 공개 성공, 장 이탈 후 quiz timer0/orphanFX0. 엔딩 →2단계/←1단계/이탈 후 단계 고정 확인.
- reduced: scene5, FX0, 재생 중 영상0. print: 78장, FX0, 엔딩 최종패널만 block.
- 증거: `motion_check/v5/qa.json`, `modes.json`, `capture.log`, `motion-sheet-*.jpg`, `final-*.jpg`, `quiz-count3.jpg`, `quiz-count2.jpg`, `quiz-answer.jpg`, `quiz-why.jpg`.
- 60fps는 설계 목표입니다. 파티클은 최대64개, 주로 transform/opacity 사용. 다양한 실제 강의용 노트북의 프레임률을 보장하는 성능 측정은 하지 않았습니다.

## 내용 정확성

- 아폴로4KB는 **작업 기억(RAM)**입니다. 고정 프로그램 메모리는 별도라고 질문·해설·발표 노트에 명시했습니다. [NASA 자료](https://ntrs.nasa.gov/api/citations/19660019469/downloads/19660019469.pdf)
- 최초 웹사이트는 CERN이 복원한 초기 사이트입니다. [CERN](https://home.cern/science/computing/the-birth-of-the-web/where-web-was-born/)
- Collins2025 선정은 연도 고정 발표로 확인했습니다. [Collins 발표](https://blog.collinsdictionary.com/language-lovers/collins-word-of-the-year-2025-ai-meets-authenticity-as-society-shifts/)
- 개인정보 퀴즈는 가상 자료 사용을 권하고 이름만 삭제해도 다른 정보로 재식별될 수 있음을 유지했습니다.

## 새 그림

공통 프롬프트 전체: `prompts_v5.md`. 원본 PNG: `assets/img/_src/`, 덱용 WebP: `assets/img/`. 9개 모두 실제 alpha 포함, `cwebp -q 84` 변환. 내장 도구는 모델명·비용을 노출하지 않았습니다.

| 파일 stem | 배치 |
|---|---|
| v5-quiz-apollo | 13 |
| v5-quiz-web | 15 |
| v5-quiz-vibe | 21 |
| v5-quiz-answers | 45 |
| v5-quiz-sources | 66 |
| v5-quiz-privacy | 69 |
| v5-study | 78 |
| v5-type-props | 59 |
| v5-chat-girl | 61 |

## 장별 효과 배정표

참고 번호는 추가 브리프1–9입니다. “—”는 기본 브리프의 키네틱/배경 효과입니다. spot에는 이 효과와 별도로 기존 그림 모션+진입 변주가 실행됩니다.

| 장 | 제목 | 유형 | 화면 FX | 참고 번호 | 분 |
|---:|---|---|---|---|---:|
| 1 | 요즘 바이브코딩 | cover | glossy | 6 | 2 |
| 2 | 오늘의 지도 | map | gridwave | 9 | 2 |
| 3 | 둘 중 하나만 고른다면? | versus | parallax | — | 3 |
| 4 | 컴퓨터에게 말 거는 법의 역사 | chapter | session | 8 | 1 |
| 5 | 코드 | term | wordzoom | — | 1 |
| 6 | 에이다 러브레이스, 기계에게 순서를 적다 | spot | labels | 1, 2 | 2 |
| 7 | 계산기 속에서 진짜 벌레가 나왔다 | spot | scrapbook | 1 | 1 |
| 8 | 버그(bug), 진짜 벌레였을까? | quiz | timer | 4 | 2 |
| 9 | 그레이스 호퍼, 숫자 대신 단어로 | spot | tileflip | 1 | 2 |
| 10 | 펀치카드, 한 줄에 카드 한 장 | spot | fold | 1 | 1 |
| 11 | 코드 한 줄 = 종이 카드 한 장 | versus | parallax | — | 1 |
| 12 | 마거릿 해밀턴, 코드로 달에 가다 | spot | spotlight | 1 | 2 |
| 13 | 사진 한 장보다 작았을까요? | quiz | counter | 1, 3, 4 | 1 |
| 14 | 월드와이드웹, 누구나 만드는 페이지 | spot | ink | 1 | 1 |
| 15 | 첫 웹사이트, 지금도 열릴까요? | quiz | tileflip | 1, 4 | 1 |
| 16 | 스마트폰, 손안의 컴퓨터 | spot | parallax | 1 | 1 |
| 17 | ChatGPT, 우리말로 묻고 답하는 AI | spot | mask | 1 | 1 |
| 18 | 바이브코딩, 말로 만드는 시대 | spot | glossy | 1, 6 | 1 |
| 19 | 말 거는 법이 사람 말을 닮아 갔어요 | statement | wordzoom | — | 2 |
| 20 | 바이브코딩 | term | labels | 2 | 3 |
| 21 | 생각보다 최근에 생긴 말? | quiz | stickers | 1, 4 | 1 |
| 22 | 시작하는 순서가 바뀌었어요 | versus | parallax | — | 2 |
| 23 | 바이브코딩은 이렇게 돌아요 | flow | underline | — | 3 |
| 24 | 대화형 AI | spot | scrapbook | 1 | 1 |
| 25 | AI 코딩 도구 | spot | labels | 1, 2 | 1 |
| 26 | 앱 만들기 서비스 | spot | tileflip | 1 | 1 |
| 27 | 화면 · 서버 · 데이터베이스 | grid | scan | — | 4 |
| 28 | 게임 속에서 본 화면 · 서버 · DB | movie | spotlight | — | 2 |
| 29 | 그럼 이제 코딩 공부는 필요 없을까? | statement | wordzoom | — | 3 |
| 30 | 컴퓨터에게 말 거는 법, 이제 우리말이에요 | clear | session | 8 | 1 |
| 31 | 말로 무엇까지 만들 수 있을까 | chapter | wordzoom | — | 1 |
| 32 | 코딩보다 먼저 불편을 알아차리는 눈 | statement | sparkles | — | 1 |
| 33 | 관점을 디자인하라 | book | stickers | — | 2 |
| 34 | 급식 줄이 길 때 | versus | parallax | — | 3 |
| 35 | 메신저 | spot | scrapbook | 1 | 1 |
| 36 | 스마트폰 | spot | chat | 1, 7 | 1 |
| 37 | 배달 앱 | spot | stickers | 1 | 1 |
| 38 | 불편을 "어떻게 하면?"으로 | list | receipt | 1, 5 | 3 |
| 39 | 단어 퀴즈 게임 | spot | gridwave | 1, 9 | 1 |
| 40 | 수행평가 마감판 | spot | counter | 1, 3 | 1 |
| 41 | 동아리 홍보 페이지 | spot | scrapbook | 1 | 1 |
| 42 | 축제 부스 대기번호 | spot | tileflip | 1 | 1 |
| 43 | 면접 연습장 | spot | fold | 1 | 1 |
| 44 | 나만의 공부 시간표 | spot | labels | 1, 2 | 1 |
| 45 | 잘 돌아가면, 정답도 맞을까요? | quiz | gridwave | 1, 4, 9 | 1 |
| 46 | 단어장을 퀴즈 게임으로 바꿔 봐요 | demo | chat | 7 | 8 |
| 47 | 생활 속 문제도 풀 수 있어요 | map | gridwave | 9 | 1 |
| 48 | 나와 맞는 학과, 비교하며 찾기 | example | scrapbook | 1 | 3 |
| 49 | 성적을 살펴 다음 공부 정하기 | example | labels | 1, 2 | 3 |
| 50 | 최종_진짜최종_이게최종.pdf | example | scrapbook | 1 | 2 |
| 51 | MVP | term | labels | 2 | 3 |
| 52 | 꼭 앱이 필요한 일일까요? | versus | parallax | — | 2 |
| 53 | 나눌 결과물에 맞춰 공유해요 | list | receipt | 1, 5 | 2 |
| 54 | 무엇을 만들지 보이면, 말로 만들 수 있어요 | clear | session | 8 | 1 |
| 55 | AI는 내 생각을 대신하지 않아요 | chapter | wordzoom | — | 1 |
| 56 | 길 찾기를 내비에만 맡기면 길을 못 외워요 | statement | sparkles | — | 3 |
| 57 | AI로 글을 쓴 사람은 자기 글을 잘 기억하지 못했어요 | statement | counter | 3 | 3 |
| 58 | AI에게 맡길 일, 내가 할 일 | sort | receipt | 5 | 4 |
| 59 | AI는 코드 초안을, 나는 문제와 판단을 | statement | wordzoom | — | 1 |
| 60 | "성적 좀 분석해 줘" 에 빠진 것은? | statement | sparkles | — | 2 |
| 61 | 같은 부탁, 다른 결과 | prompt | chat | 7 | 3 |
| 62 | 모르는 조건은 AI에게 물어보게 해요 | statement | wordzoom | — | 2 |
| 63 | 점수표를 그래프로 바꿔 봐요 | demo | chat | 7 | 7 |
| 64 | 하나만 골라 다시 요청해요 | versus | parallax | — | 2 |
| 65 | AI는 가끔 자신 있게 틀려요 | statement | wordzoom | — | 3 |
| 66 | 책 제목이 그럴듯하다면? | quiz | scan | 1, 4 | 1 |
| 67 | 둘 다 그래프인데, 어느 쪽이 맞을까요? | quiz | timer | 4 | 2 |
| 68 | 자료를 넣기 전에 물어볼 것 | list | receipt | 1, 5 | 2 |
| 69 | 친구의 자료, 그대로 넣어도 될까요? | quiz | fold | 1, 4 | 1 |
| 70 | 국어 | spot | underline | 1 | 1 |
| 71 | 수학 | spot | counter | 1, 3 | 1 |
| 72 | 과학 · 사회 | spot | spotlight | 1 | 1 |
| 73 | 영어 | spot | confetti | 1 | 1 |
| 74 | AI는 내 꿈을 대신 꾸지 않아요 | statement | wordzoom | — | 2 |
| 75 |  | reveal | fold | — | 2 |
| 76 | 아는 만큼 말할 수 있고, 말하는 만큼 만들 수 있습니다. | finale | mask | — | 2 |
| 77 | 오늘 밤 숙제는 딱 한 문장 | statement | wordzoom | — | 2 |
| 78 | 공부 열심히 하세요! | study | sparkles | — | 1 |

## 변경·보존 범위

변경: `slides.js`, `deck.js`, `style.css`, `index.html`, `README.md`, `발표대본.md`, `assets/fx/`, 그림 모션25개와 `_preview.html`, 새 이미지9종, 브리프 보고서·QA 파일.

백업: `brief/_backup/{slides,deck,style,index}_v4.*`, `brief/_backup/motion_before_v5/`25개. 참고 PPTX/PDF·타이포 도구·motion_vibe/motion_fbd·ref_yt 원본은 수정하지 않았습니다.

미완료 기능이나 알려진 재생 오류는 없습니다. 실제 프로젝터·저사양 강의 노트북의 시인성/프레임률 확인은 이 환경의 검증 범위 밖입니다.
