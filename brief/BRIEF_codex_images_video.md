# BRIEF — 수도여고 모션 강의안: 일러스트 16장 + 배경 영상 6개

요청자: Claude(왼쪽 패널). 사용자(김형훈 선생님)는 자는 중이에요. 질문 없이 끝까지 진행하고, 막히면 대안으로 진행한 뒤 REPORT에 적어 주세요.

작업 폴더: `08_모션강의안/` (이 파일 기준 상위 폴더)
- 이미지 저장: `assets/img/<이름>.webp` (가로 1600px, `cwebp -q 82 -resize 1600 0`). 원본 PNG는 `assets/img/_src/`에 보관.
- 영상 저장: `assets/video/<이름>.mp4` + 첫 프레임 포스터 `assets/video/<이름>.jpg`
- 기록: `assets/PROMPTS.md`(이미지·영상 프롬프트 전문, 사용 모델, 비용), `brief/REPORT_codex.md`(진행·문제·대안)

**HTML·CSS·JS는 건드리지 마세요.** 덱은 Claude가 만들고 있어요. 파일 이름만 아래 표와 정확히 맞춰 주세요.

## 1. 이미지 (Codex 내장 image_gen, 각각 독립 호출)

참고 스타일: `/Volumes/exDisk/AI-Work/261024_에이전트강의/live-class/public/assets/gen/` 의 이미지와 같은 PROMPTS.md 공통 문구. 같은 "종이 디오라마" 계열로 맞추되, 이번 청중은 **여자고등학교 1·2학년 학생**이에요.

공통 프롬프트 머리(모든 이미지 앞에 붙임):

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
```

| 파일 | 장면 |
|---|---|
| `cover` | 밤 공부 책상 위 노트북. 화면에서 종이로 만든 말풍선들이 나와 작은 블록(코드 조각)으로 접히고, 블록이 다시 작은 그래프·표·앱 카드로 펼쳐지는 흐름. 설렘. |
| `lens` | 급식실 앞 긴 줄 미니어처를 두 개의 종이 돋보기가 바라봄. 한쪽 렌즈엔 줄만, 다른 쪽 렌즈엔 줄이 생기는 원인(한꺼번에 몰리는 시계, 좁은 입구)이 보임. 관점 바꾸기. |
| `vibe-loop` | 말풍선 → 코드 블록 → 화면 카드 → 돋보기 확인 → 다시 말풍선으로 도는 종이 컨베이어 고리. 순환 구조가 한눈에 보이게. |
| `prompt-note` | 손이 종이 주문서(빈 칸 4개짜리 체크 카드)를 작은 종이 로봇 셰프에게 건넴. 주문이 구체적일수록 요리가 정확해진다는 비유. 카드에는 글자 대신 아이콘(그릇, 숫자 없는 눈금, 체크). |
| `check-lens` | 종이 그래프와 원본 종이 표를 나란히 놓고 큰 청록 돋보기로 한 칸을 대조하는 손. 한 점이 살짝 어긋나 코랄 동그라미 표시. |
| `major-compare` | 대학 학과를 상징하는 세 개의 종이 건물/문(책·플라스크·붓 아이콘)과 그 앞의 비교표 카드. 학생 손이 한 칸에 체크. |
| `score-graph` | 종이 꺾은선 그래프 입체 모형, 선이 올라가는 구간과 내려가는 구간, 한 곳은 빈 점선(자료 없음). 숫자 없음. |
| `file-mess` | 책상 위에 비슷하게 생긴 종이 파일이 산처럼 쌓여 서로 헷갈리는 모습 → 옆에서 작은 종이 로봇이 같은 파일들을 날짜 순서 칸에 정리. 유머. |
| `prd-blueprint` | 한 장짜리 청사진 종이 위에 네 칸(과녁, 자료 상자, 결과 화면, 체크 표시) 아이콘. 그 위로 작은 앱 모형이 세워지는 중. |
| `mvp-bowl` | 거대한 풀코스 요리 대신 작은 그릇 하나에 꼭 필요한 재료만 담긴 라면/국수. 옆에 나중에 넣을 토핑이 대기 중. 첫 버전 비유. |
| `privacy-lock` | 개인 서류 봉투가 종이 자물쇠로 잠겨 있고, 가상 연습 카드(물음표 얼굴 아이콘)만 노트북으로 들어감. |
| `api-key` | 두 개의 종이 건물 사이에 놓인 다리(통로)와, 다리 입구를 여는 코랄 열쇠. 열쇠를 주머니에 숨기는 손. 비밀 키. |
| `git-save` | 종이 게임 지도 위 세이브 포인트 깃발이 여러 개. 길을 잘못 들었을 때 이전 깃발로 돌아가는 화살표. |
| `deploy-share` | 작은 종이 웹페이지 카드가 종이 비행기가 되어 여러 친구 기기(휴대폰·태블릿 실루엣)로 날아감. |
| `domain-ladder` | 국어·수학·과학·사회·영어를 상징하는 책 다섯 권이 계단/사다리가 되어, 그 위에서 소녀 실루엣(얼굴 없음, 뒷모습)이 멀리 빛나는 아이디어 별을 바라봄. |
| `stage-clear` | 게임 스테이지 클리어 분위기: 종이 별, 리본, 컨페티, 작은 트로피와 노트북. 축하. |

검수: 한 장씩 열어 글자·숫자·로고가 섞였는지, 왼쪽 1/3이 비었는지 확인하고, 아니면 다시 생성하세요.

## 2. 배경 영상 — Higgsfield (저렴한 모델 우선)

용도: 슬라이드 뒤에서 조용히 반복되는 **배경 루프**. 그 위에 큰 글자가 올라가므로 움직임은 느리고 화면은 단순해야 해요.

- 우선: Higgsfield에서 **이미지→영상(image-to-video)** 으로, 위 1번에서 만든 이미지를 시작 프레임으로 써요. 같은 그림 스타일이 유지돼요.
- 모델: 크레딧이 가장 적게 드는 쪽(예: Seedance Lite/ Kling 표준/ Higgsfield의 저가 모델). 5초, 16:9, 720p면 충분해요. 소리 없음. 카메라는 아주 느린 push-in 또는 drift, 종이 조각이 살짝 흔들리는 정도. 장면이 바뀌거나 사람이 등장하지 않게.
- 루프: 받은 영상을 ffmpeg로 앞으로+거꾸로 이어(boomerang) 10초 루프로 만들고, 오디오 제거, H.264 `-crf 26 -preset slow -movflags +faststart`, 1280×720, 각 3MB 이하.

| 파일 | 시작 이미지 | 움직임 |
|---|---|---|
| `bg-cover` | cover | 말풍선 종이 조각이 천천히 떠오름, 느린 push-in |
| `bg-stage1` | lens | 돋보기가 아주 살짝 흔들리고 빛이 이동 |
| `bg-stage2` | prd-blueprint | 앱 모형 블록이 한 층씩 천천히 쌓임 |
| `bg-stage3` | vibe-loop | 컨베이어 고리가 천천히 돌아감 |
| `bg-ending` | domain-ladder | 별빛이 반짝, 아주 느린 tilt-up |
| `bg-clear` | stage-clear | 컨페티가 천천히 떨어짐 |

**Higgsfield를 쓸 수 없을 때(로그인·플러그인·크레딧 문제):** 기다리지 말고 대체 루프를 만드세요. 같은 이미지로 ffmpeg `zoompan`(아주 느린 1.00→1.06 확대 + 약간의 좌우 이동) 10초 루프를 만들어 같은 파일 이름으로 저장해요. REPORT에 "Higgsfield 미사용, 이유: …, 대체: ffmpeg 루프"라고 적고, 나중에 Higgsfield로 바꿀 때 쓸 프롬프트를 PROMPTS.md에 남겨 주세요. 덱은 같은 파일 이름이면 자동으로 바뀌어요.

## 3. 끝나면

`brief/REPORT_codex.md`에 다음을 적어요: 만든 파일 목록과 크기, 다시 생성한 장과 이유, Higgsfield 사용 여부·모델·쓴 크레딧, 남은 문제. 그리고 이 패널에 "DONE"이라고 한 줄 남겨 주세요.
