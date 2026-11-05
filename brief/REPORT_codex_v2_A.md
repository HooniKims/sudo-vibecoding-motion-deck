# 작업 A 완료 보고 — v2 (2026-11-04)

## 범위와 결과

사용자 지시에 따라 작업 A의 일러스트 6장만 수행했다. 내장 `image_gen.imagegen` 도구로 신규 생성 및 수정 생성했다. 기존 `cover.png`, `vibe-loop.png`, `check-lens.png`를 직접 열어 종이 질감·크림 배경·청록·코랄·머스터드 톤을 확인했다.

| 이미지 | 원본 PNG | 덱용 WebP | 결과 |
|---|---|---|---|
| history-road | `assets/img/_src/history-road.png` | `assets/img/history-road.webp` | 완료 |
| pioneers | `assets/img/_src/pioneers.png` | `assets/img/pioneers.webp` | 완료 |
| punch-cards | `assets/img/_src/punch-cards.png` | `assets/img/punch-cards.webp` | 완료 |
| moth-bug | `assets/img/_src/moth-bug.png` | `assets/img/moth-bug.webp` | 완료 |
| navi | `assets/img/_src/navi.png` | `assets/img/navi.webp` | 완료 |
| dream-tool | `assets/img/_src/dream-tool.png` | `assets/img/dream-tool.webp` | 완료 |

모든 원본은 1672×941 PNG이며, `cwebp -q 82 -resize 1600 0`으로 1600×901 WebP를 만들었다. 생성 원본 비율을 유지한 결과로, 16:9에서 1픽셀 수준의 반올림 차이가 있다. 최종 PNG와 WebP 각 6개의 디코딩·크기를 확인했고, WebP 6장을 각각 직접 열어 최종 검수했다.

## 수정 생성과 이유

각 이미지 신규 생성 1회 후 참조 이미지 수정 생성 1회를 수행했다. 초안은 프로젝트 산출물로 복사하지 않고 도구의 기본 생성 위치에 남겼다.

| 이미지 | 초안의 문제 | 수정 결과 |
|---|---|---|
| history-road | 계산기 상단 롤러에 숫자처럼 보이는 작은 표식 | 롤러를 무표식으로 변경. 6개 정거장 순서와 상단 1/4 여백 유지 |
| pioneers | 책상·드레스·의자가 왼쪽 제목 영역을 침범 | 장면을 축소해 오른쪽에 배치, 3인의 뒷모습·서류 더미·달·로켓 유지 |
| punch-cards | 요청하지 않은 인물과 얼굴이 추가되고 카드 더미가 여백 침범 | 인물을 제거하고 카드 더미·노트북·빈 말풍선만 오른쪽에 배치 |
| moth-bug | 장식 식물과 패널 일부가 왼쪽 여백 침범 | 장식 식물 제거, 패널·일지 전체를 오른쪽으로 이동 |
| navi | 회색 자동차 장면이 왼쪽 여백 침범 | 두 장면을 함께 축소·이동, 회색 풍경과 선명한 풍경 대비 유지 |
| dream-tool | 언덕·사다리·장식 식물이 왼쪽 여백 침범 | 전체를 오른쪽으로 이동, 장식 식물 제거, 학생의 뒷모습과 조수 로봇 유지 |

최종 검수: 6장 모두 읽을 수 있는 글자·숫자·로고·워터마크 없음. 인물이 있는 3장은 얼굴 특징 없이 뒷모습으로 표현됨. `history-road`는 지시된 예외대로 화면 전체를 쓰며 위쪽 1/4이 비어 있고, 나머지 5장은 왼쪽 1/3이 비어 있음. 장면별 핵심 소품과 비유를 확인했다.

## 기록과 협업 경계

- 프롬프트 전문과 수정 프롬프트: `brief/prompts_v2_A.md`.
- 작업 B·C는 수행하거나 수정하지 않았다.
- `assets/PROMPTS.md`, 공용 보고서, `slides.js`, `deck.js`, `style.css`, `index.html`은 수정하지 않았다.
- 접촉 시트는 사용자 지시에 따라 생성하지 않았다. Claude가 담당한다.
- 남은 작업 A 문제: 없음. 덱 반영은 이 작업의 범위에 포함하지 않았다.
