# v5 작업 1 — 화면 효과 라이브러리

- 변경: `assets/fx/fx.js`, `fx.css`, `deck.js`, `index.html`.
- 24종 등록: scrapbook, labels, counter, timer, receipt, glossy, chat, session, gridwave, letterdrop, wordzoom, mask, marquee, confetti, sparkles, ink, tileflip, parallax, spotlight, scan, fold, underline, blobs, stickers.
- `window.FX[name]=(slideEl,opt)=>stop`, 장 종류 기본값 + `s.fx` 지정 + 연속 동일 효과 회피. 장을 나갈 때 WAAPI/rAF/추가 DOM 정리. 파티클 최대 64개, 글자 바깥 여백에 배치.
- 추가 브리프 1–9 모두 라이브러리에 반영. spot/example/list 공통 흰 테두리·찢어진 가장자리·테이프, chapter/clear SESSION, prompt/demo chat, map/grid 물결 카드 등. 숫자·퀴즈 타이머·채팅 캐릭터의 실제 데이터 연결은 후속 단계에서 진행.
- 참고: ref_yt 대표 시트 및 t016→t017의 라벨 교체·컷아웃 구성 확인. 영상 사람·로고·스크린은 복사하지 않음.
- 검증: JS 구문 검사, `cdpshot.mjs` 실제 지도 장 0.7/2초 캡처 (`motion_check/v5/step1-map_*`). 전체 장 적용표는 최종 보고서에 갱신.
- 남은 검증: 후속 퀴즈·엔딩·이미지 연결 이후 전체 장 넘침/생명주기/인쇄 확인.
