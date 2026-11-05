# BRIEF v2 — 수도여고 모션 강의안 개편: 새 일러스트 12장 + 단어 퀴즈 시연 앱

요청자: Claude. 질문 없이 끝까지 진행하고, 막히면 대안으로 진행한 뒤 `brief/REPORT_codex_v2.md`에 적어 주세요.
작업 폴더: `08_모션강의안/` (이 파일의 상위 폴더). **slides.js · deck.js · style.css · index.html은 건드리지 마세요.**

강의 개편 방향(참고): 1차시 "코딩의 시작에서 바이브코딩까지"(역사), 2차시 "바이브코딩으로 할 수 있는 것"(고등학생 사례), 3차시 "AI는 내 생각을 대신하지 않아요"(주체성). 청중은 여자고등학교 1·2학년.

## 작업 A·B — 일러스트

저장: 원본 PNG는 `assets/img/_src/<이름>.png`, 덱용은 `assets/img/<이름>.webp` (`cwebp -q 82 -resize 1600 0`). 프롬프트 전문은 `assets/PROMPTS.md` 끝에 "## v2 (2026-11-04)" 절로 추가.

공통 프롬프트 머리 (기존 16장과 같은 스타일 — 기존 `assets/img/_src/*.png` 몇 장을 열어 보고 톤을 맞추세요):

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
```

실존 인물 장면은 **얼굴을 그리지 말고** 뒷모습·실루엣·소품으로만 표현하세요.

### 작업 A (6장)

| 파일 | 장면 |
|---|---|
| `history-road` | 왼쪽에서 오른쪽으로 이어지는 종이 길(타임라인) 위에 작은 정거장들: 톱니바퀴 계산기 → 구멍 뚫린 종이 카드 묶음 → 진공관 컴퓨터 → 브라운관 모니터 → 스마트폰 → 말풍선. 길 끝으로 갈수록 말풍선처럼 부드러워짐. "컴퓨터에게 말하는 방법이 사람 말에 가까워진 역사". (이 장만 예외로 화면 전체를 써도 되지만 위쪽 1/4은 비워 두기) |
| `pioneers` | 서로 다른 시대의 여성 세 명을 **뒷모습 실루엣**으로: ① 19세기 드레스, 톱니바퀴 기계 도면을 펼친 책상 ② 1950년대 정장, 거대한 계산기 패널 앞 ③ 1960년대, 자기 키만큼 쌓인 종이 서류 더미 옆, 창밖에 종이 달과 로켓. 세 사람이 같은 방향(오른쪽 위 빛)을 바라봄. |
| `punch-cards` | 왼쪽 위: 종이 카드 수천 장이 바닥에 와르르 쏟아져 뒤섞인 모습(유머). 오른쪽: 말풍선 한 장이 노트북 위에 가볍게 떠 있음. 대비가 한눈에. (왼쪽 1/3 비우기 규칙은 유지, 카드 더미는 가운데) |
| `moth-bug` | 오래된 계산기 릴레이(스위치) 패널 틈에 낀 작은 종이 나방, 옆에 펼쳐진 종이 작업 일지에 그 나방이 테이프로 붙어 있음(글씨 없이 줄만). 따뜻하고 귀여운 분위기. |
| `navi` | 두 장면 나란히: ① 종이 자동차가 화살표만 따라가며 주변 풍경은 흐릿한 회색 ② 학생 실루엣(뒷모습)이 직접 그린 종이 지도를 들고 걷고, 주변 건물·나무가 선명한 색. "길을 알려 주는 도구 vs 길을 아는 나". |
| `dream-tool` | 학생 실루엣(뒷모습)이 종이 언덕 위에서 멀리 빛나는 별(꿈)을 가리키고, 옆의 작은 종이 로봇이 사다리·망원경·붓 같은 도구를 건네주는 장면. 주인공은 학생, 로봇은 조수. |

### 작업 B (6장) — 2차시 "고등학생이 바로 만들 수 있는 것" 카드용

| 파일 | 장면 |
|---|---|
| `make-quiz` | 노트북 화면이 종이 카드 뒤집기 게임으로 펼쳐짐, 카드 몇 장은 앞면(그림: 사과, 별, 고양이 아이콘), 작은 하트 생명 3개. 공부가 게임이 되는 느낌. |
| `make-dday` | 벽에 붙은 종이 달력과 마감 깃발들, 남은 날을 보여 주는 종이 막대들이 점점 짧아짐, 체크 표시. 수행평가 마감 관리. |
| `make-club` | 종이 포스터 웹페이지가 접혀 나온 휴대폰 화면, 주위에 동아리를 상징하는 소품(카메라·기타·플라스크·책). |
| `make-booth` | 학교 축제 부스 미니어처, 앞에 작은 대기 번호표 기계와 줄 선 종이 인형들(얼굴 없는 단순한 형태), 휴대폰에 알림 종 아이콘. |
| `make-interview` | 의자 두 개가 마주 보는 작은 면접 연습 방, 한쪽 의자 위에 말풍선과 60초 모래시계, 책상 위 활동 기록 종이 묶음. |
| `make-timetable` | 색색의 종이 블록으로 짜인 시간표 판, 블록 하나를 손이 끼워 넣는 중, 옆에 연필과 형광펜. |

검수: 한 장씩 열어 글자·숫자·로고가 섞였는지, 얼굴이 그려졌는지, 왼쪽 1/3이 비었는지 확인하고 아니면 다시 생성. 끝나면 12장을 한 장에 모은 접촉 시트 `brief/contact_v2.jpg`(ffmpeg 또는 python으로 4×3)를 만들어 주세요.

## 작업 C — 시연 앱: 영어 단어 퀴즈 게임 (백업용 완성본)

수업에서 강사가 AI 코딩 도구에 아래 요청문을 넣어 **라이브로** 만드는 장면을 보여 줄 거예요. 라이브가 실패할 때 바로 열 수 있도록, 같은 요청문으로 만든 결과를 미리 만들어 두는 게 이 작업이에요.

저장: `demo/word-quiz/index.html` (파일 하나, 외부 라이브러리·네트워크 없이 더블클릭으로 열림), `demo/word-quiz/words.csv`, `demo/word-quiz/PROMPT.md`(아래 요청문 원문).

강사 요청문(이대로 따르세요):

```text
words.csv에 있는 영어 단어 10개로 4지선다 퀴즈 게임을 index.html 하나로 만들어 줘.
문제마다 영어 단어를 크게 보여 주고 뜻 4개 중 하나를 고르게 해 줘. 오답 보기는 다른 단어의 뜻에서 골라.
맞히면 초록색, 틀리면 빨간색으로 표시하고 정답을 보여 줘. 생명은 하트 3개, 끝나면 점수와 틀린 단어 목록을 보여 줘.
"다시 하기" 버튼을 누르면 문제 순서를 섞어서 다시 시작해. 휴대폰 화면에서도 버튼을 누르기 쉽게 크게 만들어 줘.
```

- `words.csv`: 헤더 `word,meaning`. 고1 수준 단어 10개(예: curious,호기심이 많은). 정확한 뜻으로.
- 화면: 1280×720 프로젝터에서 뒷자리까지 보이게 큰 글자. 크림 배경(#F6F0E6), 청록(#0F5E5A), 코랄(#E8654A) 톤. Pretendard가 없으면 시스템 글꼴.
- CSV를 fetch로 읽으면 file://에서 막히니, **CSV 내용을 HTML 안에도 넣어 두고** 같은 폴더에서 서버로 열 땐 words.csv를 우선 읽게 해 주세요. 둘 다 동작해야 해요.
- 검증: headless Chrome으로 첫 화면·정답 클릭 후·게임 종료 화면 스크린샷 3장을 `demo/word-quiz/shots/`에 저장하고 직접 확인.

## 보고

`brief/REPORT_codex_v2.md`: 작업별 완료 여부, 다시 생성한 이미지와 이유, 시연 앱 검증 결과, 남은 문제.
