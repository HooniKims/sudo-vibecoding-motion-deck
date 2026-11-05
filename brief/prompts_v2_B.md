# 작업 B 이미지 프롬프트

## v2 (2026-11-04)

생성 도구: built-in `image_gen.imagegen` (image_generation). 기존 `cover.png`, `vibe-loop.png`를 열어 종이 질감과 배색을 확인한 후 생성. 이미지 참조 입력은 사용하지 않음.

아래 각 코드 블록은 해당 최종 이미지 생성에 사용한 프롬프트 전문이다. PNG 원본은 `assets/img/_src/`, WebP는 `assets/img/`에 저장했다.

### make-quiz

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene: A deep teal laptop screen unfolds outward into a tactile paper card-flipping vocabulary study game. Several upright or gently tilted cards show simple cut-paper pictograms of an apple, a star, and a cat silhouette; some cards remain face-down. Exactly three small coral heart life tokens sit above the screen. Make the feeling of studying becoming a playful game immediately clear. The cat is a plain profile silhouette without facial features. All objects occupy the right two-thirds; the left third is completely empty cream paper.
CRITICAL OVERRIDES: The entire leftmost 40% of the canvas must show ONLY uninterrupted cream paper background, from top to bottom. Every prop, shadow, stand, carpet and person stays between x=42% and x=97%. Use a smaller, complete, comfortably framed diorama with clear margins, no cropped objects. There are NO people, NO students, NO human figures, NO characters, NO robots, NO faces, NO eyes or mouths anywhere. The scene is an object-only still life.
Include only the requested props, no additional characters. Single finished 16:9 landscape illustration.
```

<details>
<summary>검수 탈락한 1차 생성 프롬프트</summary>

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene: A deep teal laptop screen unfolds outward into a tactile paper card-flipping vocabulary study game. Several upright or gently tilted cards show simple cut-paper pictograms of an apple, a star, and a cat silhouette; some cards remain face-down. Exactly three small coral heart life tokens sit above the screen. Make the feeling of studying becoming a playful game immediately clear. The cat is a plain profile silhouette without facial features. All objects occupy the right two-thirds; the left third is completely empty cream paper.
Output: a single finished 16:9 landscape illustration, matching tactile layered cut-paper editorial art.
```

</details>

### make-dday

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene: A wall-mounted paper calendar made of blank square cells, with small coral deadline flags attached to selected cells. Beside the calendar a clear series of paper countdown bars becomes progressively shorter from left to right, ending in a simple teal check mark. Convey managing school assignment deadlines through shapes alone. No dates, no weekday initials, no written labels, no numeral-shaped marks. Keep calendar and bars within the right two-thirds, leaving the left third entirely empty cream paper.
Output: a single finished 16:9 landscape illustration, matching tactile layered cut-paper editorial art.
```

### make-club

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene: An upright deep teal smartphone screen unfolds into a layered paper poster webpage. The webpage contains only abstract blank layout panels and a large simple star image, no writing. Around the phone are clearly recognizable miniature cut-paper club props: a camera, an acoustic guitar, a laboratory flask and an open book with blank pages. Calm coherent arrangement in the right two-thirds; the entire left third is empty cream paper.
CRITICAL OVERRIDES: The entire leftmost 40% of the canvas must show ONLY uninterrupted cream paper background, from top to bottom. Every prop, shadow, stand, carpet and person stays between x=42% and x=97%. Use a smaller, complete, comfortably framed diorama with clear margins, no cropped objects. There are NO people, NO students, NO human figures, NO characters, NO robots, NO faces, NO eyes or mouths anywhere. The scene is an object-only still life.
Include only the requested props, no additional characters. Single finished 16:9 landscape illustration.
```

<details>
<summary>검수 탈락한 1차 생성 프롬프트</summary>

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene: An upright deep teal smartphone screen unfolds into a layered paper poster webpage. The webpage contains only abstract blank layout panels and a large simple star image, no writing. Around the phone are clearly recognizable miniature cut-paper club props: a camera, an acoustic guitar, a laboratory flask and an open book with blank pages. Calm coherent arrangement in the right two-thirds; the entire left third is empty cream paper.
Output: a single finished 16:9 landscape illustration, matching tactile layered cut-paper editorial art.
```

</details>

### make-booth

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene: A miniature Korean school festival booth with a restrained coral and cream striped canopy and a deep teal counter. In front stand a small paper ticket dispenser and a short orderly queue of simple faceless paper human silhouettes, viewed from behind or side. Tickets are blank without numbers. An upright smartphone nearby displays one large simple cut-paper notification bell icon. Convey festival booth queue management. All people have entirely featureless heads, no faces. No sign text or symbols resembling lettering. Booth, queue, dispenser and phone occupy only the right two-thirds; left third completely empty cream paper.
CRITICAL OVERRIDES: The entire leftmost 40% of the canvas must show ONLY uninterrupted cream paper background, from top to bottom. Every prop, shadow, stand, carpet and person stays between x=42% and x=97%. Use a smaller, complete, comfortably framed diorama with clear margins, no cropped objects. The queue consists of only small, abstract single-color teal paper human pawn silhouettes viewed strictly from behind, with round blank heads: no skin details, no eyes or mouths, no detailed portraits.
Include only the requested props, no additional characters. Single finished 16:9 landscape illustration.
```

<details>
<summary>검수 탈락한 1차 생성 프롬프트</summary>

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene: A miniature Korean school festival booth with a restrained coral and cream striped canopy and a deep teal counter. In front stand a small paper ticket dispenser and a short orderly queue of simple faceless paper human silhouettes, viewed from behind or side. Tickets are blank without numbers. An upright smartphone nearby displays one large simple cut-paper notification bell icon. Convey festival booth queue management. All people have entirely featureless heads, no faces. No sign text or symbols resembling lettering. Booth, queue, dispenser and phone occupy only the right two-thirds; left third completely empty cream paper.
Strict composition: leftmost 34 percent is empty cream background. Include only the specifically requested objects. No extra people, no student portrait, no robots, no faces, no eyes, no mouths. If people are requested, only featureless paper silhouettes. Output a single finished 16:9 landscape illustration.
```

</details>

### make-interview

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene: A small welcoming interview-practice room made of cut paper: two deep teal chairs face each other across a small desk. Above one chair floats a blank paper speech bubble beside an hourglass representing a one-minute response timer entirely without numerals or text. A modest bundle of blank activity-record sheets rests on the desk. No people. The chairs, desk, speech bubble and hourglass form a clear single scene entirely in the right two-thirds. Left third is uninterrupted empty warm cream paper.
CRITICAL OVERRIDES: The entire leftmost 40% of the canvas must show ONLY uninterrupted cream paper background, from top to bottom. Every prop, shadow, stand, carpet and person stays between x=42% and x=97%. Use a smaller, complete, comfortably framed diorama with clear margins, no cropped objects. There are NO people, NO students, NO human figures, NO characters, NO robots, NO faces, NO eyes or mouths anywhere. The scene is an object-only still life.
Include only the requested props, no additional characters. Single finished 16:9 landscape illustration.
```

<details>
<summary>검수 탈락한 1차 생성 프롬프트</summary>

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene: A small welcoming interview-practice room made of cut paper: two deep teal chairs face each other across a small desk. Above one chair floats a blank paper speech bubble beside an hourglass representing a one-minute response timer entirely without numerals or text. A modest bundle of blank activity-record sheets rests on the desk. No people. The chairs, desk, speech bubble and hourglass form a clear single scene entirely in the right two-thirds. Left third is uninterrupted empty warm cream paper.
Strict composition: leftmost 34 percent is empty cream background. Include only the specifically requested objects. No extra people, no student portrait, no robots, no faces, no eyes, no mouths. If people are requested, only featureless paper silhouettes. Output a single finished 16:9 landscape illustration.
```

</details>

### make-timetable

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene: A tactile school timetable board composed of a neat grid filled with movable colored paper blocks, mainly deep teal with restrained coral, muted mustard and pale sage. A simple cut-paper hand enters from the upper right and slides one block into a clearly open slot. A pencil and a highlighter rest beside the board. All timetable blocks are completely blank: no subject labels, no time labels, no letters or numbers. All elements on right two-thirds; left third entirely empty cream paper.
Strict composition: leftmost 34 percent is empty cream background. Include only the specifically requested objects. No extra people, no student portrait, no robots, no faces, no eyes, no mouths. If people are requested, only featureless paper silhouettes. Output a single finished 16:9 landscape illustration.
```

