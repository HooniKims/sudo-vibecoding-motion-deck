# 작업 C 완료 보고

## 완료 여부

완료. 내장 `image_gen.imagegen` 도구로 교과 일러스트 4장을 생성하고 PNG 원본과 덱용 WebP를 저장했습니다.

| 장면 | PNG 원본 | 덱용 WebP |
|---|---|---|
| 국어: 책에서 나온 문장 띠가 말풍선에 정렬 | `assets/img/_src/subj-korean.png` | `assets/img/subj-korean.webp` |
| 수학: 그래프·표·자·각도기·돋보기 | `assets/img/_src/subj-math.png` | `assets/img/subj-math.webp` |
| 과학: 탐구 책상·현미경·플라스크·지구본·설문·증거 카드 | `assets/img/_src/subj-science.png` | `assets/img/subj-science.webp` |
| 영어: 세계 지도·책 다리·모여드는 자료·학생 손 | `assets/img/_src/subj-english.png` | `assets/img/subj-english.webp` |

프롬프트: `brief/prompts_v3_C.md`.

## 검수와 재생성

- 기존 `prompt-note.png`, `check-lens.png`, `score-graph.png`를 열어 종이 디오라마 질감과 크림·청록·코랄 색감을 확인했습니다.
- 최종 4장 모두 육안 검수: 글자·숫자·로고·얼굴·워터마크 없음. 왼쪽 1/3은 비어 있고, 오른쪽에 주제를 크게 배치했습니다. 과학의 체크 표시와 수학의 눈금은 요청한 시각 기호입니다.
- 국어는 1회 재생성했습니다(총 생성 5회). 첫 시안은 책과 말풍선이 왼쪽 제목 영역을 침범해 제외하고, 왼쪽 36%를 비우도록 구도 제약을 강화했습니다. 최종본만 프로젝트에 저장했습니다.
- PNG 원본 4개는 모두 도구 출력 그대로인 1672×941입니다. 요청한 `cwebp -q 84 -resize 1920 0`으로는 1920×1081이 되어, 최종 WebP는 `cwebp -q 84 -resize 1920 1080`으로 변환했습니다. 원본을 보존하면서 덱 배경을 정확히 1920×1080으로 맞췄습니다.
- 최종 WebP 4개 모두 파일 디코딩과 1920×1080 크기를 확인했습니다.

## 남은 문제 및 작업 범위

남은 문제 없음. 생성 원본 크기와 변환 명령의 1픽셀 높이 차이는 위와 같이 처리했습니다.

작업 C의 PNG 4개·WebP 4개 및 지정된 보고서·프롬프트 파일만 작성했습니다. 작업 A/B 자산과 `slides.js`, `deck.js`, `style.css`, `index.html`, `assets/PROMPTS.md`는 수정하지 않았습니다. 덱 연결 작업은 수행하지 않았습니다.
