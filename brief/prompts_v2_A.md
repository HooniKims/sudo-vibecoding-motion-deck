# 작업 A 이미지 프롬프트 — v2 (2026-11-04)

도구: 내장 `image_gen.imagegen` (image generation). 기존 `cover.png`, `vibe-loop.png`, `check-lens.png`를 열어 톤을 확인했다. 각 이미지별 신규 생성 1회, 참조 이미지 수정 생성 1회. 아래는 실제 사용한 프롬프트 전문이다.

## history-road

최종 원본: `assets/img/_src/history-road.png`  
덱용: `assets/img/history-road.webp`

### 최초 생성

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene specification:
Composition exception for this image only: use the full width for the history road, but leave the entire TOP QUARTER completely empty cream for a headline. Across the lower three quarters, a continuous handmade paper road connects exactly six miniature stations in a clear left-to-right sequence: a mechanical gear calculator; a stack of punched paper cards with rectangular holes; a vacuum-tube computer cabinet with visible glass tubes; a CRT desktop monitor; a smartphone; a large blank speech bubble. No symbols on screens. The road gradually changes from angular mechanical strips on the left to a soft curving speech-bubble-like ribbon at the right. The metaphor is the history of communicating with computers becoming closer to human speech. Each station distinct and visible, no writing.

Output a single wide 16:9 illustration, not a collage or contact sheet. Match a refined editorial paper-cut diorama with cream textured paper, clean silhouettes, restrained colors, gentle dimensional shadows.
```

### 수정 생성

참조 원본: `/Users/hoonikim/.codex/generated_images/01a1a6cc-7afd-7803-83cf-b5e1eff6595a/exec-7888fb9c-b378-4208-af54-c837d1401228.png`

```text
Edit this reference image while preserving its handmade textured paper diorama style, warm cream background, deep teal, coral and muted mustard palette, 16:9 canvas, soft studio light. No text, letters, numerals, logos, watermarks or human faces.

Edit only the mechanical calculator at the far left: remove every numeral-like mark from its upper counter rollers and replace those counter faces with completely blank cream paper disks. Preserve the six-station sequence, road, empty top quarter, colors, texture and all other objects.
```

## pioneers

최종 원본: `assets/img/_src/pioneers.png`  
덱용: `assets/img/pioneers.webp`

### 최초 생성

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene specification:
Keep the entire left third empty cream. In the remaining right two thirds, three women from different historical eras shown strictly FROM BEHIND as elegant simplified faceless paper silhouettes, each with her own small scene. Left of this group: a woman in a nineteenth-century dress at a desk with an unfolded mechanical gear drawing, only geometric gear shapes with no writing. Middle: a woman in a 1950s suit at a huge vintage computing panel with unlabeled switches. Right: a woman in 1960s clothing beside a stack of paper documents as tall as herself, with a paper crescent moon and small rocket visible through a window. All three women look toward the same warm light at the upper right. Every head seen from the back, no facial features or profiles. Figures and document stack fit inside frame. Historic pioneers represented by eras and props, no portrait likeness.

Output a single wide 16:9 illustration, not a collage or contact sheet. Match a refined editorial paper-cut diorama with cream textured paper, clean silhouettes, restrained colors, gentle dimensional shadows.
```

### 수정 생성

참조 원본: `/Users/hoonikim/.codex/generated_images/01a1a6cc-7afd-7803-83cf-b5e1eff6595a/exec-456594f9-d137-4c5a-8338-874f170566d9.png`

```text
Edit this reference image while preserving its handmade textured paper diorama style, warm cream background, deep teal, coral and muted mustard palette, 16:9 canvas, soft studio light. No text, letters, numerals, logos, watermarks or human faces.

Keep the three historical women and their existing props, strictly back views without faces. Scale the entire assembled scene DOWN together and move it RIGHT so that every object, every shadow and every light ray is contained between 38% and 97% of canvas width. The entire left 35% of the canvas must be pure empty textured cream from top to bottom. No desk, chair, dress, ray or shadow in that area. Include the full paper stack within frame and as tall as the standing woman. Preserve all three eras. Do not add anything.
```

## punch-cards

최종 원본: `assets/img/_src/punch-cards.png`  
덱용: `assets/img/punch-cards.webp`

### 최초 생성

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene specification:
Keep the entire LEFT THIRD empty cream without objects. In the middle of the frame, thousands of small punched paper cards tumble out of a tipped teal archive box into a comically sprawling jumbled pile, layered cream and muted teal cards with clearly visible rectangular punched holes, no print. Contrast on the RIGHT: one single lightweight cream speech bubble floating above a tidy open teal laptop. The bubble is entirely blank; laptop has a blank screen and blank keys. Clear visual contrast between the laborious physical card pile and a light conversational request. Keep all scattered cards within the middle and right, none on left third.

Output a single wide 16:9 illustration, not a collage or contact sheet. Match a refined editorial paper-cut diorama with cream textured paper, clean silhouettes, restrained colors, gentle dimensional shadows.
```

### 수정 생성

참조 원본: `/Users/hoonikim/.codex/generated_images/01a1a6cc-7afd-7803-83cf-b5e1eff6595a/exec-9d87ac7d-2a97-41e3-89a9-5066382f936e.png`

```text
Edit this reference image while preserving its handmade textured paper diorama style, warm cream background, deep teal, coral and muted mustard palette, 16:9 canvas, soft studio light. No text, letters, numerals, logos, watermarks or human faces.

REMOVE THE GIRL ENTIRELY: this composition contains NO PEOPLE and NO FACES. Preserve the tipped card box, overflowing pile of punched cards, laptop and floating blank speech bubble. Scale these objects DOWN and arrange card pile centrally and laptop at right, with every object and shadow contained between 38% and 97% canvas width. Entire left 35% stays completely empty cream from top to bottom. Cards are unprinted punched cards. Blank screen, blank keys, blank bubble.
```

## moth-bug

최종 원본: `assets/img/_src/moth-bug.png`  
덱용: `assets/img/moth-bug.webp`

### 최초 생성

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene specification:
Keep the entire LEFT THIRD empty cream. On the right two thirds, a charming old computer relay switch panel of teal paper layers, copper-colored contacts and cream switches. A tiny cute paper moth is caught in a narrow gap between the relay contacts. Beside the panel lies an open paper maintenance logbook. A small preserved paper moth is attached on one page by two little translucent tape strips; the other page has only a few simple horizontal ruling lines, absolutely no writing or date. The moth in the relay and the specimen in the logbook are a visual before-and-after explanation, not a giant insect. Warm friendly atmosphere, crisp tactile paper wings, soft shadows, no human faces.

Output a single wide 16:9 illustration, not a collage or contact sheet. Match a refined editorial paper-cut diorama with cream textured paper, clean silhouettes, restrained colors, gentle dimensional shadows.
```

### 수정 생성

참조 원본: `/Users/hoonikim/.codex/generated_images/01a1a6cc-7afd-7803-83cf-b5e1eff6595a/exec-86ddb228-1777-4b5a-b9cd-44cdd90c2b7d.png`

```text
Edit this reference image while preserving its handmade textured paper diorama style, warm cream background, deep teal, coral and muted mustard palette, 16:9 canvas, soft studio light. No text, letters, numerals, logos, watermarks or human faces.

Scale the complete relay-panel-and-logbook composition DOWN and move it RIGHT so that every object and every shadow is inside 38% to 97% of canvas width. Entire left 35% must be pure empty cream from top to bottom. Remove the unnecessary flowers and foliage. Preserve the tiny moth caught in the relay, and the specimen taped in the blank lined logbook. No text, no symbols resembling letters or numerals. Show full objects within the right area.
```

## navi

최종 원본: `assets/img/_src/navi.png`  
덱용: `assets/img/navi.webp`

### 최초 생성

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene specification:
Keep the entire LEFT THIRD empty cream. Within the right two thirds, two distinct adjacent miniature scenes on two paper ground islands, left island smaller, right island larger. Scene one: a small teal paper car blindly follows a chain of coral directional arrows along a simple road; its surrounding buildings and trees are indistinct pale gray paper shapes with subdued low contrast. Scene two: a teenage student seen strictly from behind walking with a handmade paper map held open in her hands; the map has simple paths and shapes without text. Around her the paper buildings and trees are crisp, vivid teal, coral and tiny mustard accents. Her head shows only the back of her hair, no face or profile. The student is navigating knowingly and actively, the car merely follows guidance. No labels or divider text.

Output a single wide 16:9 illustration, not a collage or contact sheet. Match a refined editorial paper-cut diorama with cream textured paper, clean silhouettes, restrained colors, gentle dimensional shadows.
```

### 수정 생성

참조 원본: `/Users/hoonikim/.codex/generated_images/01a1a6cc-7afd-7803-83cf-b5e1eff6595a/exec-2dc9df0c-1e86-4fba-a597-0705cf4a05bb.png`

```text
Edit this reference image while preserving its handmade textured paper diorama style, warm cream background, deep teal, coral and muted mustard palette, 16:9 canvas, soft studio light. No text, letters, numerals, logos, watermarks or human faces.

Scale BOTH ground islands and all their objects DOWN together and move them RIGHT so every building, tree, ground shape and shadow is contained between 38% and 97% canvas width. Entire left 35% must be pure empty textured cream from top to bottom. Keep two side-by-side scenes: gray surroundings and arrow-following car on left island; colorful surroundings and student holding her map on right island. Student strictly from behind with only hair visible on head, no face or profile.
```

## dream-tool

최종 원본: `assets/img/_src/dream-tool.png`  
덱용: `assets/img/dream-tool.webp`

### 최초 생성

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.

Scene specification:
Keep the entire LEFT THIRD empty cream. On the right two thirds, a teenage student, seen strictly from behind with no visible facial features or profile, stands confidently atop a layered teal paper hill. She is the largest and primary character, pointing toward a distant luminous mustard paper star in the upper-right as her dream. Beside and lower than her, a much smaller friendly paper robot assistant offers tools: a small ladder leaning beside it, a telescope held out toward the student, and a paintbrush in a tool carrier. The robot is clearly a helper, the student sets the direction. Robot face is an unmarked teal panel, no face glyphs. Warm hopeful soft light, tactile handmade cut-paper scene, no typography.

Output a single wide 16:9 illustration, not a collage or contact sheet. Match a refined editorial paper-cut diorama with cream textured paper, clean silhouettes, restrained colors, gentle dimensional shadows.
```

### 수정 생성

참조 원본: `/Users/hoonikim/.codex/generated_images/01a1a6cc-7afd-7803-83cf-b5e1eff6595a/exec-3c02a916-4df3-4787-8536-a2b7d45f0d65.png`

```text
Edit this reference image while preserving its handmade textured paper diorama style, warm cream background, deep teal, coral and muted mustard palette, 16:9 canvas, soft studio light. No text, letters, numerals, logos, watermarks or human faces.

Scale the whole hill, student, robot, tools and star DOWN together and move them RIGHT so that every object, hill edge, cloud and shadow lies between 38% and 97% of canvas width. Entire left 35% must be pure empty cream from top to bottom. Remove extraneous plants. Student remains tallest and primary, robot smaller assistant. Student head seen strictly from behind: remove any visible cheek, nose or profile, only back of hair. Preserve telescope, ladder and paintbrush.
```


