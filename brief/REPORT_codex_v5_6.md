# v5 작업 6 — 기존 그림 모션 25개 변주

- 변경: `assets/motion/*.js` 25개, 공통 `assets/fx/motion-variants.js`, `_preview.html`, `index.html`, `fx.css`.
- 6가지 진입(zoom/fold/slide/pop/circle/lift)을 강의 순서대로 순환. 각 그림의 원래 서사 + 광선 스윕 + 초점 링을 조합. 12/13.5/15/16.5초 주기로 원래 SVG 서사를 재시작해 오래 머물러도 큰 움직임이 돌아옴.
- 원본 그림과 모션 SVG를 같은 figure 단위로 변환해 좌표가 어긋나지 않음. 기존 v4 fix1의 로켓·펀치카드·나방·시간표·영어 문서 비행을 보존.
- reduced-motion은 원본 모듈의 정지 처리만 사용. stop은 기본 SVG/rAF + 재시작 타이머 + WAAPI + 보조 DOM 전부 정리, 2번 호출해도 안전.
- 백업: `brief/_backup/motion_before_v5/`. 각 모듈의 진입 종류/반복 시간: `motion_check/v5/motion-variants.json`.
- 확인: 제공된 `cdpshot.mjs`로 25개 모두 0.5/3.5/9초, 총75프레임 캡처. `motion-sheet-1.jpg`~`5.jpg` 전체 육안 확인. 영어 추가0.5/2/4.5/7/10/14초에서 문서 수렴·다리 빛·반복 확인.
- 실제 Chrome CDP 생명주기 검사 25/25 통과: stop 후 rAF=0, timer=0, 자식 DOM=0, WAAPI=0. 재시작 및 reduced모드에서도 잔여 예약 없음 (`qa.json`).
- 60fps는 설계 목표이며 여러 실제 강의용 노트북에서 성능을 보장하는 측정은 하지 않음.
