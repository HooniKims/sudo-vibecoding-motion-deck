# 이미지·영상 제작 프롬프트

도구: Codex 내장 image_gen. 개별 이미지 독립 호출 32회(최초 16회 + 구도 수정 16회). 실제 모델 식별자와 과금 정보는 도구에서 제공하지 않아 확인 불가. API 별도 호출 없음. Higgsfield 미사용, 크레딧 0. ffmpeg 로컬 처리.

## cover

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 밤 공부 책상 위 노트북. 화면에서 종이로 만든 말풍선들이 나와 작은 블록(코드 조각)으로 접히고, 블록이 다시 작은 그래프·표·앱 카드로 펼쳐지는 흐름. 설렘.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 밤 공부 책상 위 노트북. 화면에서 종이로 만든 말풍선들이 나와 작은 블록(코드 조각)으로 접히고, 블록이 다시 작은 그래프·표·앱 카드로 펼쳐지는 흐름. 설렘.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## lens

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 급식실 앞 긴 줄 미니어처를 두 개의 종이 돋보기가 바라봄. 한쪽 렌즈엔 줄만, 다른 쪽 렌즈엔 줄이 생기는 원인(한꺼번에 몰리는 시계, 좁은 입구)이 보임. 관점 바꾸기.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 급식실 앞 긴 줄 미니어처를 두 개의 종이 돋보기가 바라봄. 한쪽 렌즈엔 줄만, 다른 쪽 렌즈엔 줄이 생기는 원인(한꺼번에 몰리는 시계, 좁은 입구)이 보임. 관점 바꾸기.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## vibe-loop

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 말풍선 → 코드 블록 → 화면 카드 → 돋보기 확인 → 다시 말풍선으로 도는 종이 컨베이어 고리. 순환 구조가 한눈에 보이게.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 말풍선 → 코드 블록 → 화면 카드 → 돋보기 확인 → 다시 말풍선으로 도는 종이 컨베이어 고리. 순환 구조가 한눈에 보이게.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## prompt-note

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 손이 종이 주문서(빈 칸 4개짜리 체크 카드)를 작은 종이 로봇 셰프에게 건넴. 주문이 구체적일수록 요리가 정확해진다는 비유. 카드에는 글자 대신 아이콘(그릇, 숫자 없는 눈금, 체크).
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 손이 종이 주문서(빈 칸 4개짜리 체크 카드)를 작은 종이 로봇 셰프에게 건넴. 주문이 구체적일수록 요리가 정확해진다는 비유. 카드에는 글자 대신 아이콘(그릇, 숫자 없는 눈금, 체크).
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## check-lens

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 종이 그래프와 원본 종이 표를 나란히 놓고 큰 청록 돋보기로 한 칸을 대조하는 손. 한 점이 살짝 어긋나 코랄 동그라미 표시.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 종이 그래프와 원본 종이 표를 나란히 놓고 큰 청록 돋보기로 한 칸을 대조하는 손. 한 점이 살짝 어긋나 코랄 동그라미 표시.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## major-compare

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 대학 학과를 상징하는 세 개의 종이 건물/문(책·플라스크·붓 아이콘)과 그 앞의 비교표 카드. 학생 손이 한 칸에 체크.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 대학 학과를 상징하는 세 개의 종이 건물/문(책·플라스크·붓 아이콘)과 그 앞의 비교표 카드. 학생 손이 한 칸에 체크.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## score-graph

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 종이 꺾은선 그래프 입체 모형, 선이 올라가는 구간과 내려가는 구간, 한 곳은 빈 점선(자료 없음). 숫자 없음.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 종이 꺾은선 그래프 입체 모형, 선이 올라가는 구간과 내려가는 구간, 한 곳은 빈 점선(자료 없음). 숫자 없음.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## file-mess

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 책상 위에 비슷하게 생긴 종이 파일이 산처럼 쌓여 서로 헷갈리는 모습 → 옆에서 작은 종이 로봇이 같은 파일들을 날짜 순서 칸에 정리. 유머.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 책상 위에 비슷하게 생긴 종이 파일이 산처럼 쌓여 서로 헷갈리는 모습 → 옆에서 작은 종이 로봇이 같은 파일들을 날짜 순서 칸에 정리. 유머.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## prd-blueprint

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 한 장짜리 청사진 종이 위에 네 칸(과녁, 자료 상자, 결과 화면, 체크 표시) 아이콘. 그 위로 작은 앱 모형이 세워지는 중.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 한 장짜리 청사진 종이 위에 네 칸(과녁, 자료 상자, 결과 화면, 체크 표시) 아이콘. 그 위로 작은 앱 모형이 세워지는 중.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## mvp-bowl

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 거대한 풀코스 요리 대신 작은 그릇 하나에 꼭 필요한 재료만 담긴 라면/국수. 옆에 나중에 넣을 토핑이 대기 중. 첫 버전 비유.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 거대한 풀코스 요리 대신 작은 그릇 하나에 꼭 필요한 재료만 담긴 라면/국수. 옆에 나중에 넣을 토핑이 대기 중. 첫 버전 비유.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## privacy-lock

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 개인 서류 봉투가 종이 자물쇠로 잠겨 있고, 가상 연습 카드(물음표 얼굴 아이콘)만 노트북으로 들어감.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 개인 서류 봉투가 종이 자물쇠로 잠겨 있고, 가상 연습 카드(물음표 얼굴 아이콘)만 노트북으로 들어감.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## api-key

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 두 개의 종이 건물 사이에 놓인 다리(통로)와, 다리 입구를 여는 코랄 열쇠. 열쇠를 주머니에 숨기는 손. 비밀 키.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 두 개의 종이 건물 사이에 놓인 다리(통로)와, 다리 입구를 여는 코랄 열쇠. 열쇠를 주머니에 숨기는 손. 비밀 키.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## git-save

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 종이 게임 지도 위 세이브 포인트 깃발이 여러 개. 길을 잘못 들었을 때 이전 깃발로 돌아가는 화살표.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 종이 게임 지도 위 세이브 포인트 깃발이 여러 개. 길을 잘못 들었을 때 이전 깃발로 돌아가는 화살표.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## deploy-share

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 작은 종이 웹페이지 카드가 종이 비행기가 되어 여러 친구 기기(휴대폰·태블릿 실루엣)로 날아감.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 작은 종이 웹페이지 카드가 종이 비행기가 되어 여러 친구 기기(휴대폰·태블릿 실루엣)로 날아감.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## domain-ladder

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 국어·수학·과학·사회·영어를 상징하는 책 다섯 권이 계단/사다리가 되어, 그 위에서 소녀 실루엣(얼굴 없음, 뒷모습)이 멀리 빛나는 아이디어 별을 바라봄.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 국어·수학·과학·사회·영어를 상징하는 책 다섯 권이 계단/사다리가 되어, 그 위에서 소녀 실루엣(얼굴 없음, 뒷모습)이 멀리 빛나는 아이디어 별을 바라봄.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## stage-clear

최초 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 게임 스테이지 클리어 분위기: 종이 별, 리본, 컨페티, 작은 트로피와 노트북. 축하.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
```

최종 재생성 프롬프트 전문:
```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding (describing what you want to an AI coding tool, running the result, and checking it). A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape composition, main subject slightly right of center, calm empty cream space on the LEFT third for overlaid headline typography. No text, no letters, no numerals, no logos, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark. The picture must explain the metaphor without any written labels.
Scene: 게임 스테이지 클리어 분위기: 종이 별, 리본, 컨페티, 작은 트로피와 노트북. 축하.
Keep all objects entirely in the RIGHT two thirds. Left third is empty cream. Render a single wide landscape image.
STRICT LAYOUT CORRECTION: Reserve the entire LEFT 40% as completely empty cream paper, from top to bottom. No tabletop, shadows, decorative foliage or body parts in that area. Make the entire diorama smaller to fit between 45% and 95% of canvas width, with generous margins. Only depict the requested metaphor and objects. No extra girl or person; hands only if requested. For domain-ladder only, keep the required small girl seen from behind. Do not depict video play buttons or unrelated screens. 
```

## Higgsfield 교체용 영상 프롬프트 (2026-11-03 실행 전 초안 — 실제 사용 프롬프트는 아래 "Higgsfield 실제 실행")

모델은 교체 시점의 사용 가능한 최저 크레딧 image-to-video 모델로 선택. 현재 모델·가격 확인 및 사용 없음.

### bg-cover

시작 이미지: img/cover.webp
```text
Use the supplied paper diorama image as the exact starting frame. 5 seconds, 16:9, 720p, silent. Preserve cream, teal, coral paper textures and empty LEFT third. Motion: 말풍선 종이 조각이 천천히 떠오름, 느린 push-in. Extremely subtle slow background motion. No cuts, no new people, no new objects, no text or logos. Preserve composition and metaphor.
```

### bg-stage1

시작 이미지: img/lens.webp
```text
Use the supplied paper diorama image as the exact starting frame. 5 seconds, 16:9, 720p, silent. Preserve cream, teal, coral paper textures and empty LEFT third. Motion: 돋보기가 아주 살짝 흔들리고 빛이 이동. Extremely subtle slow background motion. No cuts, no new people, no new objects, no text or logos. Preserve composition and metaphor.
```

### bg-stage2

시작 이미지: img/prd-blueprint.webp
```text
Use the supplied paper diorama image as the exact starting frame. 5 seconds, 16:9, 720p, silent. Preserve cream, teal, coral paper textures and empty LEFT third. Motion: 앱 모형 블록이 한 층씩 천천히 쌓임. Extremely subtle slow background motion. No cuts, no new people, no new objects, no text or logos. Preserve composition and metaphor.
```

### bg-stage3

시작 이미지: img/vibe-loop.webp
```text
Use the supplied paper diorama image as the exact starting frame. 5 seconds, 16:9, 720p, silent. Preserve cream, teal, coral paper textures and empty LEFT third. Motion: 컨베이어 고리가 천천히 돌아감. Extremely subtle slow background motion. No cuts, no new people, no new objects, no text or logos. Preserve composition and metaphor.
```

### bg-ending

시작 이미지: img/domain-ladder.webp
```text
Use the supplied paper diorama image as the exact starting frame. 5 seconds, 16:9, 720p, silent. Preserve cream, teal, coral paper textures and empty LEFT third. Motion: 별빛이 반짝, 아주 느린 tilt-up. Extremely subtle slow background motion. No cuts, no new people, no new objects, no text or logos. Preserve composition and metaphor.
```

### bg-clear

시작 이미지: img/stage-clear.webp
```text
Use the supplied paper diorama image as the exact starting frame. 5 seconds, 16:9, 720p, silent. Preserve cream, teal, coral paper textures and empty LEFT third. Motion: 컨페티가 천천히 떨어짐. Extremely subtle slow background motion. No cuts, no new people, no new objects, no text or logos. Preserve composition and metaphor.
```

## 실제 대체 영상

ffmpeg zoompan, 30fps 300프레임 10초. 코사인으로 1.00→1.06→1.00 확대 및 미세 좌우 이동. 시작과 끝 구도를 동일하게 하여 반복 연결. H.264 CRF26 preset slow, yuv420p, faststart, 오디오 없음. 정확한 재현 명령은 ../brief/build_loops.py에 보관. 포스터는 인코딩된 영상 첫 프레임 추출.


## Higgsfield 실제 실행 (2026-11-03)

모델 kling3_0, mode std, 5초, 16:9, sound off, start_image = end_image = 해당 PNG. 1개 7.5크레딧, 총 45크레딧.
공통 끝 문장: "Preserve the exact cream, teal, coral paper textures and composition; the left third stays empty cream. Calm, subtle background loop. No cuts, no people, no new objects, no text, no logos." (bg-clear는 "no new objects" 제외)

- bg-cover: Handmade cut-paper diorama, static locked-off camera with an extremely slow gentle push-in. The paper speech bubbles gently float upward a little and drift back, soft paper flutter.
- bg-stage1: Handmade cut-paper diorama, static camera. The paper magnifying glass sways very slightly and a soft light glint slowly sweeps across its lens.
- bg-stage2: Handmade cut-paper diorama, static camera with a very slow drift. The paper app-model blocks gently lift and settle back into place one by one, soft paper flutter on the blueprint sheets.
- bg-stage3: Handmade cut-paper diorama, static camera. The paper conveyor loop slowly rotates, small paper pieces travel gently along the loop.
- bg-ending: Handmade cut-paper diorama, static camera with an extremely slow subtle tilt. Small paper stars twinkle softly, gentle glow pulses.
- bg-clear: Handmade cut-paper diorama, static camera. Small paper confetti pieces drift down slowly and gently through the scene on the right side.


## v2 (2026-11-04) — 개편용 일러스트 12장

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



## v3 (2026-11-04) — 한 장에 그림 하나: 17장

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


# 작업 B 이미지 생성 프롬프트

## 실행 시 추가한 구도 제약 (tool-agent, tool-builder, svc-message, svc-phone 초안, svc-delivery)

```text
Strict composition: all objects and shadows must lie to the RIGHT of the 36%-width vertical line. Left 36% completely empty cream. No decorative flowers or plants. Use the whole height on the right. Render at 16:9.
```

## tool-chat 최종 재생성

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, 1920x1080 composition. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD (x=0 through 34% of the canvas) is calm plain cream paper with nothing in it, no objects or cast shadows (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark.
Scene: A large open teal paper laptop sits beneath two oversized paper speech bubbles facing one another as a dialogue, one coral and one teal with cream interiors. Between the bubbles float a glowing mustard idea lightbulb and a few small interlocking blank geometric coding blocks. All screens, bubbles and blocks are unlettered; use no code punctuation or writing. Clear visual metaphor of asking questions and receiving answers. Close-up paper sculpture, scene starts after x=35%, occupies most of the right side, with bubbles high and laptop low.
Strict composition correction: the entire left 37% of the canvas must be uninterrupted empty cream paper. ALL objects and their shadows are confined to x=38%-100%. No plants, flowers, ground decorations or scenery. Exactly the laptop, two speech bubbles, bulb and blank coding blocks only. Large composition filling the right side, no item crosses the 37% vertical line.
```

## svc-phone 2차 생성

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, 1920x1080 composition. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD (x=0 through 34% of the canvas) is calm plain cream paper with nothing in it, no objects or cast shadows (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark.
Scene: One very large generic original teal paper smartphone is the central focal point OF THE RIGHT TWO THIRDS. A household telephone with blank buttons, a small unbranded music player with plain circular control, a camera with a large layered paper lens, a folded paper map with abstract roads but no labels, and a calculator with entirely blank keys surround it in a curved inward flow. Curved cream paper ribbons sweep all five objects INTO the central phone, showing devices merging into one. On the phone screen are five small abstract pictogram tiles echoing those five objects without text or numerals. No product-specific silhouette or brand. Keep everything in right two thirds, big immersive close-up.
Strict composition: all objects and shadows lie right of x=36%. Left 36% empty cream. No plants or flowers. Product-shape correction: design a GENERIC small boxy portable cassette music player with a visible cassette window, two reels and three rectangular playback buttons. NO circular click-wheel, NO iPod-like silhouette, NO earbuds. The large smartphone must have a plain rectangular bezel, NO circular home button, NO notch, NO familiar product styling. All objects original papercraft abstractions.
```

## svc-phone 최종 3차 생성

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, 1920x1080 composition. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD (x=0 through 34% of the canvas) is calm plain cream paper with nothing in it, no objects or cast shadows (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark.
Scene: One very large generic original teal paper smartphone is the central focal point OF THE RIGHT TWO THIRDS. A household telephone with blank buttons, a small unbranded music player with plain circular control, a camera with a large layered paper lens, a folded paper map with abstract roads but no labels, and a calculator with entirely blank keys surround it in a curved inward flow. Curved cream paper ribbons sweep all five objects INTO the central phone, showing devices merging into one. On the phone screen are five small abstract pictogram tiles echoing those five objects without text or numerals. No product-specific silhouette or brand. Keep everything in right two thirds, big immersive close-up.
Strict composition: all objects and shadows lie right of x=36%. Left 36% empty cream. No plants or flowers. Product-shape correction: design a GENERIC small boxy portable cassette music player with a visible cassette window, two reels and three rectangular playback buttons. NO circular click-wheel, NO iPod-like silhouette, NO earbuds. The large smartphone must have a plain rectangular bezel, NO circular home button, NO notch, NO familiar product styling. All objects original papercraft abstractions.
HIGHEST PRIORITY: reserve the LEFT FORTY PERCENT as totally blank cream. Nothing at all in x=0%-40%: no coral backdrop, no paper sheet, no camera edge, no map edge, no shadow. Shrink the small peripheral devices enough to keep them at x=42%-65%; phone at x=67%-98%. Vertical column of five small old devices just to the left of the huge phone. No sprawling background shapes. This strict empty-left layout overrides all other fullness requests.
```


도구: 내장 `image_gen.imagegen` (image_generation). 각 파일마다 별도 생성.
기존 톤 확인: `assets/img/_src/cover.png`, `deploy-share.png`, `prompt-note.png`.

## tool-chat

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, 1920x1080 composition. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD (x=0 through 34% of the canvas) is calm plain cream paper with nothing in it, no objects or cast shadows (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark.
Scene: A large open teal paper laptop sits beneath two oversized paper speech bubbles facing one another as a dialogue, one coral and one teal with cream interiors. Between the bubbles float a glowing mustard idea lightbulb and a few small interlocking blank geometric coding blocks. All screens, bubbles and blocks are unlettered; use no code punctuation or writing. Clear visual metaphor of asking questions and receiving answers. Close-up paper sculpture, scene starts after x=35%, occupies most of the right side, with bubbles high and laptop low.
```

## tool-agent

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, 1920x1080 composition. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD (x=0 through 34% of the canvas) is calm plain cream paper with nothing in it, no objects or cast shadows (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark.
Scene: A large open teal laptop beside several open paper file folders with visible blank file sheets. A small original handmade paper robot helper, with a blank visor and no face, is reading an open file with one hand and assembling colorful interlocking blank code blocks with the other; beside it a prominent circular cream button with a coral triangular play symbol is being pressed by its extended mechanical arm. A coherent single busy workbench scene showing an AI working inside local folders. No text or punctuation on files or blocks. Place the full large scene only in the right two thirds.
```

## tool-builder

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, 1920x1080 composition. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD (x=0 through 34% of the canvas) is calm plain cream paper with nothing in it, no objects or cast shadows (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark.
Scene: One large coral paper speech bubble unfolds through accordion paper folds directly into a large completed teal-framed web application card, showing only an abstract image tile, simple colored panels and blank rounded buttons, absolutely no typography. A clearly visible handmade chain of cream and mustard paper loops links the finished app to three separate generic teal mobile phones displaying the same geometric app layout. The unfolding transition and paper chain are the focal story. Large detailed scene filling the right two thirds only.
```

## svc-message

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, 1920x1080 composition. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD (x=0 through 34% of the canvas) is calm plain cream paper with nothing in it, no objects or cast shadows (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark.
Scene: A cream paper envelope with a coral flap and an old teal household landline telephone with a curved receiver and a grid of blank cream keys appear toward the left edge OF THE RIGHT TWO THIRDS, connected by a curling paper ribbon path to one very large generic teal smartphone at the far right. On the phone are alternating coral and cream speech bubbles with no text, dots or symbols. Tell the progression from letters and landline calls to easy mobile conversation. Avoid any familiar messaging app bubble logo or signature app colors; no bright yellow or green app interface. Main objects large, all in right two thirds.
```

## svc-phone

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, 1920x1080 composition. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD (x=0 through 34% of the canvas) is calm plain cream paper with nothing in it, no objects or cast shadows (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark.
Scene: One very large generic original teal paper smartphone is the central focal point OF THE RIGHT TWO THIRDS. A household telephone with blank buttons, a small unbranded music player with plain circular control, a camera with a large layered paper lens, a folded paper map with abstract roads but no labels, and a calculator with entirely blank keys surround it in a curved inward flow. Curved cream paper ribbons sweep all five objects INTO the central phone, showing devices merging into one. On the phone screen are five small abstract pictogram tiles echoing those five objects without text or numerals. No product-specific silhouette or brand. Keep everything in right two thirds, big immersive close-up.
```

## svc-delivery

```text
Use case: illustration-story. Original illustration for a Korean high school lecture about vibe coding. A handmade paper diorama photographed in soft studio light: tactile cut-paper surfaces, clean layered edges, warm cream background, deep teal main objects, restrained coral highlights, tiny muted mustard details. Playful, bright, respectful toward teenage girls, consistent editorial illustration style. Wide 16:9 landscape, 1920x1080 composition. The main scene is LARGE and fills the RIGHT TWO THIRDS of the frame edge to edge, close-up and rich in detail; the LEFT THIRD (x=0 through 34% of the canvas) is calm plain cream paper with nothing in it, no objects or cast shadows (big headline text will sit there). No text, no letters, no numerals, no logos or brand marks, no real people's faces, no school uniforms with emblems, no existing characters or memes, no watermark.
Scene: Three large paper restaurant menu cards from different tiny shopfronts converge toward a large generic teal smartphone. Menu cards show only colorful cut-paper food illustrations such as noodles, bowl and sandwich, with no writing or price marks. The phone screen shows a simple food-card grid without text. From the lower edge of the phone, a small carefully crafted teal paper delivery motorcycle rides outward toward the lower right carrying a cream lidded lunchbox secured on its rear rack, with curved paper motion ribbons and a minimal paper roadway. No rider or face. Original unbranded service, no recognizable delivery-app logo or signature colors. Rich large scene filling right two thirds with left third completely empty.
```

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

