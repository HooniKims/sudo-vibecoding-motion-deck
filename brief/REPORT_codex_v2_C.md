# 작업 C 보고 — 영어 단어 퀴즈 백업 앱

## 완료 및 산출물

- `demo/word-quiz/index.html`: 외부 의존성 없는 단일 HTML 퀴즈 앱.
- `demo/word-quiz/words.csv`: word,meaning 헤더 + 고1 수준 단어 10개.
- `demo/word-quiz/PROMPT.md`: 브리프의 강사 요청문 원문 그대로.
- `brief/prompts_v2_C.md`: 요청문과 구현·디자인 기준.
- `demo/word-quiz/verify.cjs`: 실제 headless Chrome 재검증 및 스크린샷 저장용 스크립트.

작업 A·B, assets/PROMPTS.md, 공용 보고서, 접촉 시트, 루트 slides.js/deck.js/style.css/index.html은 수정하지 않았습니다. 작업 C에는 생성 일러스트 요구가 없어 image_generation 호출 및 이미지 재생성은 없습니다. 검증 스크린샷을 생성 이미지로 대체하지 않았습니다.

## 동작

- 문제마다 영어 단어와 뜻 보기 4개. 오답은 나머지 단어의 뜻에서 3개 선택.
- 정답 초록색, 오답 빨간색. 문구와 기호도 함께 표시하며 정답 뜻 공개.
- 하트 3개. 10문제 완료 또는 생명 0이면 종료. 정오답 확인 후 다음/결과 버튼으로 진행.
- 결과에 점수(/10), 실제 풀이 수, 틀린 단어와 뜻 표시. 조기 종료 때 미풀이 수 별도 표시.
- 다시 하기는 점수·하트·오답 목록 초기화, 문제 순서 재섞기. 직전 순서와 같으면 한 칸 회전해 다른 순서를 보장.
- file://는 내장 CSV만 사용. HTTP(S)는 같은 폴더 words.csv 우선 사용, 2초 제한 또는 누락·잘못된 CSV·네트워크 실패 시 내장 데이터 사용.
- 서버 CSV는 헤더와 고유한 단어·뜻 10쌍을 검증. BOM/CRLF/따옴표 지원.
- 브리프 팔레트, Pretendard→시스템 글꼴, 데스크톱 보기 2열·모바일 1열, 보기 높이 데스크톱 86px/모바일 68px, 키보드 포커스 및 상태 알림 적용.

## 검증 결과

Node + linkedom DOM 환경에서 실제 HTML의 스크립트를 실행해 아래 항목 통과:

- 내장 CSV와 words.csv 내용 일치, file:// 실행 분기에서 fetch 미호출.
- 보기 4개·중복 없음·정답 포함, 정답/오답 상태와 버튼 비활성화.
- 같은 답 연속 클릭 시 중복 점수 방지.
- 10개 단어가 한 번씩 출제, 9점 결과와 실제 틀린 단어 목록 일치.
- 3회 오답 시 종료 및 미풀이 7개 표시.
- 10점 만점 시 틀린 단어 없음 표시.
- 재시작 초기화 및 이전과 다른 문제 순서.
- HTTP 분기는 fetch 응답을 모의하여 CSV 뜻 변경 반영과 우선 사용 확인.
- 누락·잘못된 CSV·네트워크 오류의 내장 데이터 대체 및 BOM/CRLF 파싱 확인.

**실제 Chrome 렌더링 검증과 스크린샷은 미완료입니다.** headless Chrome은 이 세션의 제한 환경에서 실행 직후 SIGABRT로 종료했습니다. ego-browser도 OS 서비스 연결 오류로 시작하지 못했습니다. GUI 도구는 Google Chrome 접근 자동 승인을 거부했습니다(`Computer Use was not approved to use Google Chrome`). 따라서 1280×720 실제 배치·모바일 실제 배치·화면 직접 확인을 통과했다고 보고하지 않습니다. `shots/`에 가짜 이미지나 생성 이미지도 저장하지 않았습니다.

## 남은 확인 및 재실행

Chrome 실행이 허용된 환경에서 프로젝트 루트에서 실행:

```sh
node demo/word-quiz/verify.cjs
```

Playwright는 로컬 패키지 또는 이 컴퓨터의 전역 설치를 사용합니다. macOS Chrome 기본 경로를 사용하며 다른 환경은 `CHROME_PATH`를 지정할 수 있습니다. 검증 스크립트는 로컬 HTTP 서버와 file://를 모두 사용하며 다음을 저장합니다:

- `shots/01-first.png` — 첫 화면 (1280×720)
- `shots/02-correct.png` — 정답 클릭 후 (1280×720)
- `shots/03-result.png` — 종료 화면 (1280×720)
- `shots/04-wrong.png` — 오답 클릭 후
- `shots/05-mobile.png` — 390px 모바일 화면

스크립트에는 320/390/768px 가로 넘침·버튼 높이와 실제 HTTP CSV 우선 사용/대체 확인도 포함했습니다. 생성 후 첫 화면·정답·종료 스크린샷을 직접 열어 확인해야 작업 C의 시각 검증 요구가 완료됩니다.

참고: words.csv를 바꿔 수업에 쓸 때 file://용 내장 CSV도 함께 바꿔야 합니다. 서버로 열면 words.csv 변경이 우선 반영됩니다.
