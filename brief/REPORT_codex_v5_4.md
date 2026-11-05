# v5 작업 4 — 새 그림 9종

- 내장 imagegen으로 9개를 각각 생성: 퀴즈 apollo/web/vibe/answers/sources/privacy, study 책 더미, type-props 종이 소품, chat-girl 학생 캐릭터.
- 원본 `assets/img/_src/v5-*.png`, 덱용 `assets/img/v5-*.webp` (`cwebp -q 84`). 모두 RGBA 및 실제 투명 픽셀 존재 확인.
- v3 공통 프롬프트 머리를 그대로 사용하고 투명 배경·중앙 컷아웃 지시를 뒤에 추가. 원문 전체 `prompts_v5.md`, 생성 경로 `v5_image_manifest.json`.
- 6개 퀴즈, study, 코드/판단 statement, prompt에 연결. 캐릭터는 새로 만든 비실사 일러스트이며 교복 엠블럼 없음. 그림 안에 글자·숫자·브랜드 없음. CSS 유광 입체 아이콘/테이프/라벨도 별도 구현.
- 검증: 생성 결과 9종 육안 확인, WebP alpha 검사, cdpshot 채팅 장1/4초. 채팅 글자와 캐릭터가 겹치지 않는지 확인하고 캐릭터 투명 여백을 CSS object-fit으로 조정.
- 모델명·비용은 내장 도구가 공개하지 않음. 전체 오프라인 로딩과 새 퀴즈 그림 배치는 최종 검사에서 확인.
