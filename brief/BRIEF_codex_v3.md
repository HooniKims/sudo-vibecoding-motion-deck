# BRIEF v3 — 한 장에 그림 하나, 크게: 일러스트 17장

요청자: Claude. 질문 없이 끝까지 진행하고, 막히면 대안으로 진행한 뒤 `brief/REPORT_codex_v3_<작업>.md`에 적어 주세요.
작업 폴더: `08_모션강의안/`. **slides.js · deck.js · style.css · index.html · assets/PROMPTS.md는 건드리지 마세요.** 프롬프트 기록은 `brief/prompts_v3_<작업>.md`에.

## 왜 바뀌나

목록 한 장에 여러 항목을 몰아넣던 부분을 **항목마다 한 장씩, 그림을 화면 가득** 보여 주는 방식으로 바꿔요. 그림은 1920×1080 슬라이드 **전체 배경**으로 깔리고, 왼쪽에 큰 연도·제목 글자가 올라가요(왼쪽은 크림색으로 서서히 덮여요). 그래서 이번 그림은 **주제가 크고 화면 오른쪽 2/3를 꽉 채우게**, 왼쪽 1/3은 비워 두세요.

저장: 원본 PNG `assets/img/_src/<이름>.png`, 덱용 `assets/img/<이름>.webp` (`cwebp -q 84 -resize 1920 0`).

공통 프롬프트 머리(기존 `assets/img/_src/*.png` 몇 장을 열어 톤을 맞추세요):

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD is calm plain cream paper with nothing in it (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces (historical people only as back views or silhouettes), no school uniforms with emblems, no existing characters or memes, no watermark.
```

검수: 글자·숫자·로고·얼굴이 없는지, 왼쪽 1/3이 비었는지, 주제가 충분히 큰지 확인하고 아니면 다시 생성.

## 작업 A — 코딩의 역사 (7장)

| 파일 | 장면 |
|---|---|
| `era-1843` | 19세기 촛불 켜진 서재. 긴 드레스의 여성 **뒷모습**이 책상 앞에서 거대한 황동·청록 톱니바퀴 계산 기계 모형과 도면을 바라봄. 기계 위로 종이 음표 몇 개가 떠오름(기계가 음악도 만들 거라는 상상). |
| `era-1950s` | 1950년대 방만 한 컴퓨터 앞. 정장 차림 여성 **뒷모습**이 손에 든 종이 카드 묶음에서 작은 종이 단어 블록들(글자 없는 둥근 블록)이 줄지어 기계 입구로 들어감. "숫자 대신 단어로". |
| `era-1969` | 밤하늘에 큰 종이 달과 이륙하는 로켓. 앞쪽에 자기 키만큼 높이 쌓인 종이 프로그램 출력물 더미 옆에 선 여성 **뒷모습**. 웅장하고 자랑스러운 분위기. |
| `era-1991` | 종이 지구본을 거미줄 같은 실이 감싸고, 실 끝마다 작은 종이 웹페이지 창이 매달림. 앞쪽에 오래된 브라운관 데스크톱 컴퓨터. |
| `era-2007` | 손바닥 위 종이 스마트폰에서 무늬만 있는 앱 아이콘 타일들이 팝업북처럼 튀어나와 펼쳐짐. 주변에 카메라·음악·지도 소품이 폰으로 빨려 들어감. |
| `era-2022` | 노트북 화면에서 종이 말풍선이 번갈아 쌓여 탑이 됨(왼쪽 사람 말풍선은 코랄, 오른쪽 AI 말풍선은 청록). 글자 없음. 학생 손이 키보드 위에. |
| `era-2025` | 학생 **뒷모습** 실루엣이 말풍선 하나를 던지면, 공중에서 종이 블록들이 조립되며 작은 게임 화면·그래프·웹페이지가 완성됨. 설렘. |

## 작업 B — 도구 세 종류 + 익숙한 서비스 (6장)

| 파일 | 장면 |
|---|---|
| `tool-chat` | 노트북과 큰 종이 말풍선 두 개가 대화하듯 마주 봄, 그 사이에 아이디어 전구와 작은 코드 조각 블록. "묻고 답하는 대화형 AI". |
| `tool-agent` | 노트북 옆 종이 폴더들이 열려 있고, 작은 종이 로봇이 파일을 읽고 코드 블록을 조립하고 큰 재생(삼각형) 버튼을 누름. "내 폴더에서 일하는 AI 코딩 도구". |
| `tool-builder` | 말풍선 하나가 펼쳐지면서 바로 완성된 종이 웹앱 카드가 되고, 종이 사슬(링크)이 여러 휴대폰으로 이어짐. "설명하면 앱을 만들어 주소로 공개". |
| `svc-message` | 종이 편지 봉투·옛날 집 전화기에서 출발한 선이 휴대폰 속 말풍선 대화로 이어짐. 연락이 편해진 변화. 특정 메신저 모양·색 금지. |
| `svc-phone` | 전화기·음악 플레이어·카메라·종이 지도·계산기가 한가운데 스마트폰 하나로 빨려 들어가 합쳐짐. 특정 제품 모양 금지. |
| `svc-delivery` | 여러 가게의 종이 메뉴판 카드가 휴대폰 화면 하나로 모이고, 화면 밖으로 작은 종이 오토바이가 도시락 상자를 싣고 출발. 특정 앱 색·로고 금지. |

## 작업 C — 교과가 무기 (4장)

| 파일 | 장면 |
|---|---|
| `subj-korean` | 펼친 국어책에서 종이 문장 띠들이 나와 말풍선 안에 순서대로 또박또박 정리됨. "내가 한 일과 이유를 정확히 설명하는 힘". |
| `subj-math` | 입체 종이 그래프와 표, 자·각도기, 큰 돋보기가 그래프의 점 하나를 확인함. "수치·그래프를 읽는 힘". |
| `subj-science` | 플라스크·현미경·종이 지구본·설문 클립보드가 놓인 탐구 책상, 체크 표시가 붙은 증거 카드. "조사하고 근거를 확인하는 힘". |
| `subj-english` | 종이 세계 지도 위로 책들이 다리처럼 이어지고, 여러 나라에서 날아온 종이 문서·카드가 학생 손으로 모임. "더 많은 자료를 읽는 힘". |

## 보고

`brief/REPORT_codex_v3_<작업>.md`: 완료 여부, 다시 생성한 그림과 이유, 남은 문제.
