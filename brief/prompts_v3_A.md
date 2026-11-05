# 작업 A — 이미지 생성 프롬프트

도구: 내장 `image_gen.imagegen`. 각 파일에 공통 프롬프트와 개별 장면을 합쳐 독립적으로 생성.
스타일 확인: `assets/img/_src/punch-cards.png`, `assets/img/_src/cover.png`.

## 공통 프롬프트

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, 1920x1080 composition. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD is calm plain cream paper with nothing in it (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces (historical people only as back views or silhouettes), no school uniforms with emblems, no existing characters or memes, no watermark.
```

## era-1843

```text
19th-century candlelit study. A woman in a long period dress seen strictly from behind sits at a desk, contemplating an enormous brass and deep teal cogwheel calculating machine model and schematic sheets showing ONLY unlabelled geometric mechanical diagrams. Several cut-paper musical notes float above the machine, imagining its potential to compose music. The intricate machine, desk and woman's back fill the right two thirds; all objects and candlelight vignette stay right of the blank left third. Warm, thoughtful, inventive.
```

## era-1950s

```text
A room-sized 1950s computer made of large deep teal cabinets with tactile paper panels, blank switches and reel shapes, no labels. A woman in a period business suit seen strictly from behind holds a bundle of plain punched paper cards. A line of small rounded paper blocks without any lettering flows from the cards into the machine input slot, conveying words instead of numbers. Close, monumental cabinets and woman fill right two thirds. Left third entirely blank cream.
```

## era-1969

```text
A monumental paper moon and an ascending unbranded rocket in a deep teal cut-paper night-sky backdrop confined to the right two thirds. In front, a woman seen strictly from behind stands proudly beside an immense stack of folded continuous computer program paper as tall as herself. Sheets have only tiny punched edge holes and abstract unlettered dash patterns, absolutely no readable characters or numbers. Cream moon, coral rocket flame, subtle mustard stars, heroic and proud mood. Keep left third fully empty cream.
```

## era-1991

```text
An enormous handmade paper globe with deep teal continents wrapped in spiderweb-like fine cream threads; at the ends of threads hang small paper browser-window cards with blank abstract rectangular layout panels and image shapes, without letters, numerals or logos. In the foreground a large early-1990s CRT desktop computer with thick rounded cream casing, deep teal screen and blank keyboard keys. Globe, web and computer fill the right two thirds almost edge to edge. Left third fully blank cream.
```

## era-2007

```text
A large generic paper smartphone resting upright above an open cut-paper palm. Pattern-only colorful app tiles spring out of its screen in a dramatic pop-up book arrangement; simple circles, stripes and geometric shapes only, no letters or numerals. Small paper camera, musical note and folded map with an unlabelled winding route are swept toward the phone along curved paper trails, conveying convergence. Deep teal phone, cream palm, restrained coral and tiny mustard details. Right two thirds packed with large scene; left third completely blank cream.
```

## era-2022

```text
A large deep teal handmade paper laptop, viewed from a slightly elevated front angle. A student's two cut-paper hands rest on blank keyboard keys, with no face or body visible. From the laptop screen rises a tall alternating conversation tower of blank paper speech bubbles: coral human bubbles on the left of the tower, teal AI bubbles on the right. Both sides of the tower remain inside the right two thirds of the overall frame. The bubbles have absolutely empty interiors. Rich tactile layered paper, inviting collaborative mood. Left third entirely blank cream.
```

## era-2025

```text
A teenage student in casual unbranded clothes, seen strictly from behind as a cut-paper silhouette, tosses one blank coral speech bubble toward the upper right. In midair, deep teal and cream paper blocks assemble along its trajectory into three small finished panels: a playful generic geometric game scene, an unlabelled bar-and-line chart, and a web page made only of image shapes and blank layout rectangles. Scene feels magical and exciting, tactile pop-up paper construction. Student and large suspended construction fill right two thirds edge to edge; left third entirely blank cream. No faces, no text anywhere.
```

## 최종 생성 시 추가한 제약

각 최종 프롬프트는 위 공통 프롬프트 + `Scene: ` 뒤의 개별 장면 + 아래 추가 제약으로 구성했습니다.

### era-1843

```text
CRITICAL correction: Entire left 40% is empty flat cream paper, including bottom-left. Start ALL scenery at x=40% and crop it at right edge. Woman seen EXACTLY from behind, looking straight away from camera, only back of head visible, ZERO face or profile. Desk, chair, dress and curtain all stay within right 60%. Do not reuse any earlier composition.
```

### era-1950s

```text
Strict layout: keep EVERY object and its shadows strictly to the right of 35% of the image width. Human heads must be straight rear views with no cheek, nose, eye or facial profile visible.
```

### era-1969

```text
Strict layout: keep EVERY object and its shadows strictly to the right of 35% of the image width. Human heads must be straight rear views with no cheek, nose, eye or facial profile visible.
```

### era-1991

```text
CRITICAL: Entire left 40% must be completely empty cream paper from top to bottom. All objects begin beyond x=40% and extend to the right edge. Include NO people, NO students, NO heads, NO bodies, NO plants, NO books, NO cups, NO backpacks. Only globe, threads, webpage cards and CRT computer with keyboard are present.
```

### era-2007

```text
CRITICAL: Entire left 40% must be completely empty cream paper from top to bottom. All objects begin beyond x=40% and extend to the right edge. Include NO people, NO students, NO heads, NO bodies, NO plants, NO books, NO cups, NO backpacks. Only one isolated paper hand holding the phone is allowed, entering from right edge; there are no other human body parts.
```

### era-2022

```text
CRITICAL: Entire left 42% is completely empty cream paper, no shadows or objects even at bottom-left. All content in rightmost 58% only, large and cropped at right edge. No books, cups, plants, backpacks or decorative clouds. The laptop is at bottom right and its screen is short and low. The blank speech bubbles MUST physically rise OUTSIDE and ABOVE the screen as a three-dimensional vertical tower of alternating coral left/teal right bubbles, extending nearly to top of image. They are NOT chat rows displayed inside the laptop screen. Only hands enter from bottom right; no people or heads.
```

### era-2025

```text
CRITICAL: Entire left 42% is completely empty cream paper, no shadows or objects even at bottom-left. All content in rightmost 58% only, large and cropped at right edge. No books, cups, plants, backpacks or decorative clouds. Exactly ONE small student silhouette at lower right, entire body AND hair strictly to right of center. Compact short hairstyle with no flying hair. A truly featureless rear silhouette, no face. Student throws blank coral speech bubble upwards into the three finished panels. Game panel uses blank circular tokens, no imprinted numbers.
```

## 재생성 기록

- era-1843: 첫 결과에 옆얼굴과 왼쪽 여백 침범이 있어 완전한 뒷모습과 왼쪽 40% 여백으로 재생성.
- era-1991: 첫 결과에 불필요한 학생·화분·컵이 추가되어 인물과 장식 소품을 금지하고 재생성.
- era-2007: 첫 결과에 불필요한 학생들과 여백 침범이 있어 손 하나만 허용하고 재생성.
- era-2022: 첫 결과가 화면 내부의 대화 목록으로 표현되어 화면 밖 말풍선 탑과 여백을 강조하고 재생성.
- era-2025: 첫 결과의 머리카락이 왼쪽 여백을 침범하고 게임 동전에 숫자처럼 보이는 흔적이 있어 짧은 머리·오른쪽 배치·빈 토큰으로 재생성.


