# Codex 제작 결과

완료: WebP 16장, 최종 원본 PNG 16장, 배경 MP4 6개, 첫 프레임 JPG 포스터 6개. HTML/CSS/JS는 수정하지 않았습니다.

## 생성·검수

Codex 내장 image_gen으로 각각 독립 호출했습니다. 최초 16장 모두 일부 소품·인물·바닥이 왼쪽 1/3을 침범하여 16장 전부 한 차례 재생성했습니다. 왼쪽 40%를 비우고 장면을 작게 배치하도록 강화했습니다. 최종 16장 각각 도구 출력 이미지를 눈으로 검수했습니다. 읽을 수 있는 글자·숫자·브랜드 로고 없음, 왼쪽 1/3 크림 여백 확인. 체크·물음표·산술·코드 괄호는 개념을 나타내는 기호입니다. 일부 장면에 생성 모델이 추가한 창작 종이 인물이 있으나 실존 인물은 아닙니다. 최종 PNG는 assets/img/_src에 보관.

## 영상·대안

Higgsfield 미사용, 이유: 현재 세션에 Higgsfield 연결 플러그인/도구가 제공되지 않음, 대체: ffmpeg 루프. 로그인·크레딧 구매 없이 브리프의 대안을 적용했습니다. 사용 모델 없음, 쓴 크레딧 0.

6개 모두 10초, 1280×720, 30fps H.264, yuv420p, CRF26 preset slow, faststart, 오디오 스트림 없음, 각 3MB 이하를 ffprobe 및 파일 크기로 검증했습니다. 1.00→1.06→1.00 확대와 미세 좌우 이동을 코사인 주기로 적용하여 시작·끝 구도가 이어집니다. 포스터는 MP4 첫 프레임입니다.

## 비용·남은 제한

내장 이미지 생성 총 32회. 도구가 실제 모델명·비용·크레딧 내역을 제공하지 않아 이미지 비용은 확인 불가입니다(무료라고 추정하지 않음). 영상은 로컬 ffmpeg 처리입니다. 대체 영상은 카메라 확대·이동만 구현하며, 종이 조각·컨베이어·블록 자체가 움직이지는 않습니다. 추후 Higgsfield 교체용 프롬프트 전문과 이미지 최초·최종 프롬프트 전문은 assets/PROMPTS.md에 기록했습니다. 누락된 납품 파일은 없습니다.

## 파일 목록

| 파일 | 크기(bytes) |
|---|---:|
| assets/img/_src/api-key.png | 2090684 |
| assets/img/_src/check-lens.png | 1877522 |
| assets/img/_src/cover.png | 2200881 |
| assets/img/_src/deploy-share.png | 1659102 |
| assets/img/_src/domain-ladder.png | 1968570 |
| assets/img/_src/file-mess.png | 1980606 |
| assets/img/_src/git-save.png | 2210590 |
| assets/img/_src/lens.png | 2200062 |
| assets/img/_src/major-compare.png | 2168437 |
| assets/img/_src/mvp-bowl.png | 2052850 |
| assets/img/_src/prd-blueprint.png | 2230148 |
| assets/img/_src/privacy-lock.png | 2043478 |
| assets/img/_src/prompt-note.png | 1984984 |
| assets/img/_src/score-graph.png | 1980381 |
| assets/img/_src/stage-clear.png | 2153627 |
| assets/img/_src/vibe-loop.png | 2080470 |
| assets/img/api-key.webp | 59886 |
| assets/img/check-lens.webp | 31170 |
| assets/img/cover.webp | 66612 |
| assets/img/deploy-share.webp | 34626 |
| assets/img/domain-ladder.webp | 36986 |
| assets/img/file-mess.webp | 48642 |
| assets/img/git-save.webp | 64820 |
| assets/img/lens.webp | 61494 |
| assets/img/major-compare.webp | 60466 |
| assets/img/mvp-bowl.webp | 41338 |
| assets/img/prd-blueprint.webp | 55920 |
| assets/img/privacy-lock.webp | 39622 |
| assets/img/prompt-note.webp | 43820 |
| assets/img/score-graph.webp | 35596 |
| assets/img/stage-clear.webp | 48970 |
| assets/img/vibe-loop.webp | 41080 |
| assets/video/bg-clear.jpg | 80145 |
| assets/video/bg-clear.mp4 | 495170 |
| assets/video/bg-cover.jpg | 103699 |
| assets/video/bg-cover.mp4 | 626392 |
| assets/video/bg-ending.jpg | 55164 |
| assets/video/bg-ending.mp4 | 380103 |
| assets/video/bg-stage1.jpg | 98161 |
| assets/video/bg-stage1.mp4 | 520130 |
| assets/video/bg-stage2.jpg | 88833 |
| assets/video/bg-stage2.mp4 | 532403 |
| assets/video/bg-stage3.jpg | 68305 |
| assets/video/bg-stage3.mp4 | 438983 |

## 2026-11-03 추가: Higgsfield 영상으로 교체 (Claude)

- 모델: Kling 3.0 std, 5초, 16:9, 1280×720 24fps, 무음. 시작 프레임과 끝 프레임을 같은 그림(assets/img/_src/*.png)으로 지정해서 이음매 없이 반복되게 함.
- 비용: 1개 7.5크레딧 × 6 = 45크레딧 (178.75 → 133.75). 가장 싼 Grok Video 1.5 Lite는 5크레딧이었지만 끝 프레임을 지정할 수 없어서 Kling을 고름.
- 후처리: `brief/build_loops_higgsfield.py` — 30fps로 맞추고 2회 반복해 10초, H.264 CRF26 slow, faststart, 오디오 없음, 포스터는 첫 프레임. 전부 3MB 이하(0.35–1.03MB).
- 이전 ffmpeg 확대 루프: `assets/video/_ffmpeg_fallback/`에 보관.
- 작업 번호: `brief/higgsfield_jobs.json`.
- 눈으로 확인한 결과: 6개 모두 왼쪽 1/3 비어 있고 글자·로고 없음.
  - bg-stage3: 컨베이어가 실제로 돌면서 카드 모양이 중간에 바뀜. 배경색이 루프 이음매에서 아주 살짝 밝아짐(약 8단계).
  - bg-clear: 위쪽 아이콘(게임·결과 카드)이 중간에 종이 조각으로 흩어졌다가 다시 생김. 컨페티처럼 보이지만 원래 그림과는 다름.
  - 마음에 들지 않으면 그 장면만 다시 만들면 됨(1개 7.5크레딧).
