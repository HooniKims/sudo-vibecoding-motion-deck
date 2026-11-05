# 작업 B 완료 보고

## 완료 여부

완료. `brief/BRIEF_codex_v3.md`의 작업 B만 수행했습니다. 내장 이미지 생성 도구 `image_gen.imagegen`으로 6개 장면을 각각 생성했고, 원본 PNG와 덱용 WebP를 저장했습니다.

| 장면 | 원본 PNG | 덱용 WebP |
|---|---|---|
| 대화형 AI | `assets/img/_src/tool-chat.png` | `assets/img/tool-chat.webp` |
| 폴더에서 일하는 AI | `assets/img/_src/tool-agent.png` | `assets/img/tool-agent.webp` |
| 앱 생성·공개 | `assets/img/_src/tool-builder.png` | `assets/img/tool-builder.webp` |
| 연락 서비스 | `assets/img/_src/svc-message.png` | `assets/img/svc-message.webp` |
| 스마트폰 통합 | `assets/img/_src/svc-phone.png` | `assets/img/svc-phone.webp` |
| 배달 서비스 | `assets/img/_src/svc-delivery.png` | `assets/img/svc-delivery.webp` |

프롬프트 및 재생성 프롬프트: `brief/prompts_v3_B.md`.

## 검수

- 기존 `cover.png`, `deploy-share.png`, `prompt-note.png`를 열어 종이 질감, 레이어, 크림 배경·청록·코랄 색감을 확인했습니다.
- 최종 6장 모두 생성 결과를 눈으로 검수했습니다. 글자·숫자·브랜드 로고·사람 얼굴은 보이지 않습니다. 로봇도 얼굴 없는 바이저로 표현했습니다.
- 왼쪽 1/3은 크림 배경으로 비우고 장면을 오른쪽에 크게 배치했습니다. `svc-phone`은 여백 확보를 위해 주변 기기를 세로로 정렬했습니다.
- PNG 6개는 도구 원본 그대로 1672×941입니다. WebP 6개 모두 1920×1080이며 파일을 다시 열어 크기와 디코딩을 확인했습니다.
- WebP 품질은 요청대로 84입니다. 원본 비율이 정확한 16:9가 아니므로 `-resize 1920 0` 대신 `cwebp -q 84 -resize 1920 1080`으로 변환했습니다. 높이가 약 1픽셀 어긋나는 것을 방지하는 미세한 비율 보정입니다.

## 다시 생성한 그림과 이유

- `tool-chat`: 총 2회 생성. 첫 결과에서 추가된 꽃·배경 장식이 왼쪽 1/3을 침범해 제외했습니다. 장식 제거와 빈 왼쪽 영역을 강조한 두 번째 결과를 최종 채택했습니다.
- `svc-phone`: 총 3회 생성. 첫 결과의 원형 조작부 음악 플레이어가 특정 제품을 연상시켜 일반 카세트 형태로 변경했습니다. 두 번째 결과는 종이 지도와 코랄 배경이 왼쪽 여백을 침범해 제외했습니다. 세 번째 결과에서 기기들을 세로로 배치하고 비어 있는 왼쪽 영역을 확보했습니다.
- 나머지 4장은 첫 생성 결과를 채택했습니다. 총 생성 호출은 9회입니다.

## 남은 문제 및 범위

남은 제작 문제는 없습니다. 슬라이드 코드 연결은 이번 작업 범위에 포함하지 않았습니다.

작업 A·C 파일과 `slides.js`, `deck.js`, `style.css`, `index.html`, `assets/PROMPTS.md`는 수정하지 않았습니다. 작성한 파일은 위 PNG·WebP 12개와 B 전용 프롬프트·보고서 2개입니다.
