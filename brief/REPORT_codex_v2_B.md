# 작업 B 완료 보고

작성일: 2026-11-04

작업 B의 카드용 일러스트 6장만 완료했다. 생성은 모두 built-in `image_gen.imagegen`(image_generation) 도구를 사용했다. 기존 `assets/img/_src/cover.png`, `vibe-loop.png`를 열어 종이 질감·크림 배경·청록/코랄 배색을 확인했다.

## 산출물

| 이름 | PNG 원본 | 덱용 WebP | 검수 |
|---|---|---|---|
| make-quiz | `assets/img/_src/make-quiz.png` | `assets/img/make-quiz.webp` | 사과·별·고양이 카드, 하트 3개, 얼굴 없음 |
| make-dday | `assets/img/_src/make-dday.png` | `assets/img/make-dday.webp` | 빈 달력, 마감 깃발, 짧아지는 막대, 체크 표시 |
| make-club | `assets/img/_src/make-club.png` | `assets/img/make-club.webp` | 휴대폰에서 펼쳐진 웹페이지, 카메라·기타·플라스크·책 |
| make-booth | `assets/img/_src/make-booth.png` | `assets/img/make-booth.webp` | 축제 부스, 빈 번호표 기계, 얼굴 없는 인형 대기 줄, 알림 종 |
| make-interview | `assets/img/_src/make-interview.png` | `assets/img/make-interview.webp` | 마주 보는 의자, 빈 말풍선, 모래시계, 기록지 묶음 |
| make-timetable | `assets/img/_src/make-timetable.png` | `assets/img/make-timetable.webp` | 빈 색상 블록 시간표, 끼워 넣는 손, 연필·형광펜 |

프롬프트 전문 및 탈락한 1차 프롬프트: `brief/prompts_v2_B.md`.

## 검증 및 재생성

최종 이미지 6장을 각각 눈으로 확인했다. 글자·숫자·로고·워터마크·사람의 얼굴이 없으며, 왼쪽 약 1/3은 헤드라인을 위한 크림색 여백이다. 축제 인형들은 단순한 단색 실루엣으로 처리했다. 면접 타이머는 숫자 없이 모래시계로 표현하여 실제 60초 표시는 넣지 않았다.

총 10회 생성, 최종 6장 채택. 다음 4장은 각각 한 번씩 재생성했다.

- `make-quiz`: 첫 결과에 요청하지 않은 학생 얼굴이 생기고 왼쪽 여백을 침범했다. 인물·로봇·얼굴 제외와 여백 조건을 강화해 재생성했다.
- `make-club`: 첫 결과에 학생 얼굴과 로봇이 추가되고 여백을 침범했다. 소품만 있는 장면으로 다시 생성했다.
- `make-booth`: 첫 결과에서 대기 인물과 소품이 왼쪽 1/3을 침범하고 부스 상단이 잘렸다. 단순 인형, 작은 미니어처, 넉넉한 프레임을 지정해 재생성했다.
- `make-interview`: 첫 결과의 의자·러그가 왼쪽 여백 경계를 침범했다. 전체 장면을 더 작게 오른쪽에 배치하도록 재생성했다.

PNG 6개와 WebP 6개 모두 Pillow로 디코딩·크기 검증을 통과했다. WebP는 지정된 `cwebp -q 82 -resize 1600 0` 명령으로 변환했다. 원본은 1672×941, 변환본은 1600×901이다. 생성 도구 출력의 비율과 자동 높이 반올림 때문에 정확한 1600×900이 아닌 약 16:9이며, 별도 자르기는 하지 않았다. 변환 후 `make-booth.webp`, `make-timetable.webp`도 직접 열어 확인했다. WebP 용량은 약 54–81KB이다.

## 범위 및 남은 문제

작업 A·C, `slides.js`, `deck.js`, `style.css`, `index.html`, `assets/PROMPTS.md`, 공용 보고서는 수정하지 않았다. 접촉 시트는 사용자 지시대로 만들지 않았다. 다른 작업의 파일 정리·커밋도 수행하지 않았다. 남은 작업 B 문제는 없다.

