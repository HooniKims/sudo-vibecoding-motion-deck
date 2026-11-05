# 작업 C 이미지 생성 프롬프트

## 최종 생성 시 추가한 구도 제약

수학·과학·영어는 `공통 머리 + 장면 + 아래 구도 제약`으로 생성했습니다. 국어 첫 시안은 `공통 머리 + 장면`으로 생성했으나 왼쪽 여백 침범으로 제외했습니다. 국어 최종본은 `공통 머리 + 장면 + 아래 구도 제약 + 국어 재생성 보정`을 사용했습니다. 각 문단은 줄바꿈으로 연결했습니다.

```text
Strict layout: reserve an uninterrupted vertical blank cream band covering the leftmost 36% of the canvas from top to bottom. No object, shadow, graph or handle may cross into that band. Confine the scene to x=37%-100%.
```

## 국어 재생성 보정

```text
The previous attempt let the book extend too far left. This is a new composition: the entire book including its bottom left corner and all speech-bubble edges must stay strictly to the right of the 36% vertical boundary. Leftmost 36% must be empty cream from top to bottom, with absolutely no book edge or shadow. Make the book narrower to fit on the right while still visually large. Do not add any visible border or divider at the blank-space boundary.
```


도구: 내장 `image_gen.imagegen` (이미지별 개별 생성, 불투명 배경).
기존 톤 확인: `prompt-note.png`, `check-lens.png`, `score-graph.png`.
각 이미지의 실제 프롬프트는 아래 공통 머리와 해당 장면 문단을 순서대로 결합한 문자열입니다.

## 공통 머리

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, ideally 1920x1080. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD is calm plain cream paper with nothing in it (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark.
```

## subj-korean

```text
Scene: A large open Korean-language textbook made from layered cream paper at the lower right. Several long paper sentence ribbons rise from its open pages and sweep upward into one enormous deep-teal outlined speech bubble at the upper right. Inside the bubble the ribbons are arranged in three orderly horizontal rows, clearly communicating precise explanation of what one did and why. All sentence strips and book pages are entirely blank, with no writing or pseudo-writing. Use coral accents on a few ribbon folds. This is one coherent close-up scene, book and speech bubble very large, occupying x=35% through 100%; leftmost third completely empty cream. No decorative objects on the left.
```

## subj-math

```text
Scene: A close-up tactile paper mathematics desk tableau occupying the right two thirds. Large dimensional teal bar and line graphs with coral circular data points, an adjacent cream table grid with blank cells and a few colored dots, a paper ruler and semicircular protractor with simple tick marks only and absolutely no numerals. A very large deep-teal magnifying glass in the foreground closely inspects one coral point on the graph, clearly showing reading and verifying quantitative information. Graph axes have no labels. Make the graphs, lens, and measuring tools big and layered, nearly filling the height and right edge; all items stay right of x=35%. No text or pseudo-text.
```

## subj-science

```text
Scene: A large inquiry workbench made entirely of cut paper fills the right two thirds: a prominent deep-teal microscope, cream-and-teal laboratory flask with a little coral liquid, a small paper globe on a stand with unlabeled simplified continents, and a large survey clipboard with blank geometric response boxes, no writing. In the foreground, several cream evidence cards bear simple coral checkmark shapes and small abstract specimen diagrams, representing investigating and checking evidence. Richly layered thick paper edges and soft physical shadows, instruments large and clearly recognizable, scene extends near the right edge and nearly full frame height. Keep every object and its shadow right of x=35%, left third entirely empty cream.
```

## subj-english

```text
Scene: A large simplified layered paper world map in deep teal lies across the right two thirds. Open cream books with teal and coral covers form a graceful bridge across the map. Blank cream paper documents and cards fly in gentle curved paths from several parts of the map and gather into a student's two paper-cut hands entering from the lower right, conveying access to and reading many sources from around the world. Books, map, flying papers and hands are large, coherent and richly tactile. Absolutely no writing, letters, flag symbols, country labels or faces. Keep the whole scene right of x=35%; left third is completely clear warm cream. Scene reaches near the right edge and fills most of the height.
```

