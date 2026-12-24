# 사진과 그림 기록

사진과 그림은 모두 Codex의 내장 이미지 생성으로 만들었습니다. 실제 현장이나 업체, 사람이 아닙니다.

## 현장 사진

파일은 `public/site/{현장}-{before,after}.webp`와 `public/site/craft-{일}.webp`, `work-cores.webp`(1448×1086)이고, `-s`가 붙은 것은 목록에 쓰는 작은 파일(720×540)입니다. 원본을 `{현장}/{before,after}.png`로 두고 `node scripts/photos.mjs <원본 폴더>`를 실행하면 두 크기가 만들어집니다.

- 한 곳의 두 장은 한 대화에서 만듭니다. 뒤의 장은 "앞 사진을 고친 것"이라고 말해야 벽과 창이 같은 자리에 남고, 둥근 구멍으로 들여다볼 때 어긋나지 않습니다.
- 작업한 자리는 사진 가운데에 둡니다. 전후 비교의 구멍이 가운데에서 시작합니다.
- 읽히는 글자가 없는지, 손과 장비 모양이 자연스러운지 열어 보고 확인합니다.

## 첫 화면

`hero/{hero,hero-tall}.png`를 같은 명령이 조금 밝혀 `public/site/hero.webp`(넓은 화면)와 `hero-tall.webp`(휴대폰)로 만듭니다. 넓은 사진은 왼쪽 절반, 휴대폰 사진은 위쪽 3분의 1이 빈 벽이어야 큰 글씨가 읽힙니다. 원의 자리를 바꾸면 `src/services/app/page/home/home.module.css`의 `--hole`도 고칩니다.

## 바탕

`texture/{wall,bore,sky}.png`를 같은 명령이 `public/site/{wall,bore,sky}.webp`로 바꿉니다. 벽은 밝기가 고르고 자국이 없어야 글씨가 읽힙니다.

## 크기를 견주는 그림

파일은 `public/site/compare/{이름}.webp`(배경 없음)입니다. 자홍색 배경으로 만든 뒤 `node scripts/cutout.mjs <그림.png> <이름> 640`을 실행하면 배경을 뺍니다. 손바닥은 손목 끝을 흐리게 지웠습니다.

- 위아래 여백 없이 꽉 차야 합니다. 관리자에 적는 세로 길이가 그림의 높이입니다.
- 손바닥 190mm, 100mm 배관 114mm(바깥지름), 에어컨 배관 묶음 62mm로 잡은 어림값입니다.

## 첫 화면 (`hero`)

**넓은 화면**

> Quiet high-end architectural editorial photograph for a design magazine, medium-format camera, natural morning daylight, restrained palette of pale warm-grey concrete, soft white and deep neutral shadow, generous empty space, crisp fine texture, calm and precise, true-to-life, no color grading tricks, no haze, NOT dark. No text, letters, numbers, logos or signs anywhere. Landscape 3:2, camera level and straight-on. A tall, minimal empty room of smooth pale exposed concrete. In the RIGHT half of the frame the thick back wall has ONE single perfectly circular opening, drilled cleanly right through it, about half as tall as the image, its center at 70 percent of the width and 44 percent of the height; the bore is about 30 cm thick with smooth cut concrete, and clear light-blue morning sky is visible through it. Strong sunlight enters through the circle and lays one clean bright elongated ellipse of light on the pale polished concrete floor, falling toward the lower left. The entire LEFT half of the wall is plain, evenly lit, empty concrete with no features, so large type can sit on it. Perfect geometry, perfectly round circle. No people, no furniture.

**휴대폰**

> Quiet high-end architectural editorial photograph for a design magazine, medium-format camera, natural morning daylight, restrained palette of pale warm-grey concrete, soft white and deep neutral shadow, generous empty space, crisp fine texture, calm and precise, true-to-life, no color grading tricks, no haze, NOT dark. No text, letters, numbers, logos or signs anywhere. Portrait 2:3, same room, same wall, same light and same circular opening as the previous photo, camera level and straight-on. The single perfectly circular opening is horizontally centered, its center at 56 percent of the height, its diameter about 72 percent of the image width, clear light-blue morning sky through it, thick smooth bore visible. The upper 30 percent of the frame is plain empty evenly lit concrete wall for type. At the bottom the pale concrete floor carries one bright ellipse of sunlight. No people, no furniture.

## 작업 종류 (`craft`)

**코어 천공**

> Quiet high-end architectural editorial photograph for a design magazine, medium-format camera, natural morning daylight, restrained palette of pale warm-grey concrete, soft white and deep neutral shadow, generous empty space, crisp fine texture, calm and precise, true-to-life, no color grading tricks, no haze, NOT dark. No text, letters, numbers, logos or signs anywhere. Square-safe landscape 4:3, subject centered. Extreme precision close-up: the clean steel cylinder of a diamond core bit, about 20 cm wide, just entering a pale concrete wall straight-on in side view, a thin film of clear water glistening on the steel, a perfect circular groove. No hands.

**배관 구멍**

> Quiet high-end architectural editorial photograph for a design magazine, medium-format camera, natural morning daylight, restrained palette of pale warm-grey concrete, soft white and deep neutral shadow, generous empty space, crisp fine texture, calm and precise, true-to-life, no color grading tricks, no haze, NOT dark. No text, letters, numbers, logos or signs anywhere. Landscape 4:3, straight-on view. Three identical perfectly round holes in one precise horizontal row through a pale smooth concrete wall, evenly spaced at one sixth, one half and five sixths of the width, vertically centered, each hole about 22 percent of the width, crisp edges, sliced aggregate softly visible inside, daylight from behind and soft shadows.

**벽체 절단**

> Quiet high-end architectural editorial photograph for a design magazine, medium-format camera, natural morning daylight, restrained palette of pale warm-grey concrete, soft white and deep neutral shadow, generous empty space, crisp fine texture, calm and precise, true-to-life, no color grading tricks, no haze, NOT dark. No text, letters, numbers, logos or signs anywhere. Landscape 4:3. A tall, thick pale concrete wall sliced by ONE perfectly straight, floor-to-ceiling vertical cut about 25 cm wide exactly in the center of the frame; bright daylight pours through the slot and draws a long narrow line of light on the floor toward the camera. Clean sharp cut edges.

**문·창 개구부**

> Quiet high-end architectural editorial photograph for a design magazine, medium-format camera, natural morning daylight, restrained palette of pale warm-grey concrete, soft white and deep neutral shadow, generous empty space, crisp fine texture, calm and precise, true-to-life, no color grading tricks, no haze, NOT dark. No text, letters, numbers, logos or signs anywhere. Landscape 4:3. A pale thick concrete wall with ONE sharp-edged tall rectangular doorway cut out exactly in the center of the frame, reaching the floor, no frame or door; through it a second bright sunlit empty room; a crisp parallelogram of sunlight on the floor.

**바닥 절단**

> Quiet high-end architectural editorial photograph for a design magazine, medium-format camera, natural morning daylight, restrained palette of pale warm-grey concrete, soft white and deep neutral shadow, generous empty space, crisp fine texture, calm and precise, true-to-life, no color grading tricks, no haze, NOT dark. No text, letters, numbers, logos or signs anywhere. Landscape 4:3, low camera. A wide smooth pale concrete floor with ONE perfectly straight narrow sawn channel running horizontally across the whole frame in the lower-middle third, sharp clean edges, raking sunlight revealing its depth; plain pale wall behind.

## 바탕 (`texture`)

**콘크리트 벽**

> Photographic material texture, shot perfectly straight-on (orthographic), flat even daylight, crisp fine detail, no vignette, no objects, no people, no text, letters, numbers or logos. Landscape 3:2. A large, clean, light warm-grey architectural exposed concrete wall surface, fine-grained and smooth with subtle tonal clouding, a few tiny air-bubble pinholes, and very faint hairline formwork panel joints. Very uniform brightness from edge to edge (average tone around #d4d3cf). No tie holes, no cracks, no stains, no drips.

**잘린 면**

> Photographic material texture, shot perfectly straight-on (orthographic), flat even daylight, crisp fine detail, no vignette, no objects, no people, no text, letters, numbers or logos. Square. The smooth, wet-polished cut surface of concrete left by a diamond core drill: light grey cement matrix with densely packed, cleanly sliced aggregate pebbles in greys, beige and brown, faint parallel fine drilling grooves running horizontally. Even light.

**하늘**

> Square photograph looking out to an open sky on a clear bright morning: fresh saturated blue sky with a few soft bright white cumulus clouds, warm sunlight glow coming from the upper right, tiny sunlit green treetops only along the very bottom edge. Luminous, airy, optimistic. No buildings, no birds, no planes, no text.

## 크기를 견주는 그림 (`compare`)

**손바닥**

> Real photograph of one single object isolated on a perfectly flat, uniform pure magenta (#FF00FF) background filling the whole frame: NO floor, NO cast shadow, NO reflection, NO gradient, no magenta tint on the object. Camera exactly straight-on, no tilt. Soft even daylight from the upper left, true-to-life neutral colors, crisp focus. The object is fully visible, centered, filling about 85 percent of the frame height. No text, letters, numbers or logos. Portrait. An adult's bare right hand, palm facing the camera, fingers pointing straight up and held naturally close together, thumb slightly apart, cut off cleanly at the wrist crease at the bottom. Realistic light East Asian skin, natural palm lines, exactly five correct fingers, no jewelry, no sleeve.

**100mm 배관**

> Real photograph of one single object isolated on a perfectly flat, uniform pure magenta (#FF00FF) background filling the whole frame: NO floor, NO cast shadow, NO reflection, NO gradient, no magenta tint on the object. Camera exactly straight-on, no tilt. Soft even daylight from the upper left, true-to-life neutral colors, crisp focus. The object is fully visible, centered, filling about 85 percent of the frame height. No text, letters, numbers or logos. Square. A short cut length (15 cm long) of dark slate-grey PVC drain pipe, open at BOTH ends, seen end-on looking straight through it: a perfect circular front ring with a clearly visible 8 mm thick, smooth cut edge in medium-dark grey (#6f7780), the inner surface visible in gentle perspective with soft daylight shading, and through the open far end only the flat pure magenta background is visible as a large clean magenta circle in the middle. Perfect circles, outer edge crisp.

**에어컨 배관**

> Real photograph of one single object isolated on a perfectly flat, uniform pure magenta (#FF00FF) background filling the whole frame: NO floor, NO cast shadow, NO reflection, NO gradient, no magenta tint on the object. Camera exactly straight-on, no tilt. Soft even daylight from the upper left, true-to-life neutral colors, crisp focus. The object is fully visible, centered, filling about 85 percent of the frame height. No text, letters, numbers or logos. Square. The cut end of an air-conditioner line-set bundle seen exactly end-on, wrapped together in white vinyl finishing tape forming one round bundle: inside are two round black foam-insulated copper pipes (one bigger, one smaller), one small grey corrugated drain hose and one thin black power cable. Compact and round.

## 안방 에어컨 배관 (`aircon`)

**작업 전**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. An ordinary apartment room, CLOSE straight-on view (camera about one metre from the wall, only about 60 cm of wall width visible) of a plain white-painted concrete exterior wall that fills the frame, with a sliver of a white window frame at the far left edge. A neat hand-drawn orange marker circle about 7 cm wide with a cross in it is drawn exactly in the center of the frame, so the circle is about one eighth of the frame width. No people.

**작업 후**

> Edit of the previous photo of this same place: EXACT same camera position, lens, framing, light and perspective so that both photos line up perfectly when overlaid. Every wall edge, ceiling line, floor line, window and fixture stays at the same pixel position and keeps the same material and color. Only this changes: where the marker was there is now one clean, perfectly round drilled hole about 7 cm in diameter going straight through the thick concrete wall, with crisp edges, the grey concrete inside of the bore visible and bright daylight shining in from outside. The marker drawing is gone. The floor is clean.

## 지하 기계실 배관 (`pipes`)

**작업 전**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. A basement machine room with a bare light-grey concrete wall seen straight-on, bright LED light, clean concrete floor. In the center of the frame four orange marker circles in one horizontal row are drawn on the wall, each about 15 cm wide with a cross in it, joined by a snapped orange chalk line. No people, no machines.

**작업 후**

> Edit of the previous photo of this same place: EXACT same camera position, lens, framing, light and perspective so that both photos line up perfectly when overlaid. Every wall edge, ceiling line, floor line, window and fixture stays at the same pixel position and keeps the same material and color. Only this changes: the four marked circles are now four identical perfectly round clean holes about 15 cm in diameter in a precise straight row, drilled through the 30 cm thick concrete wall, smooth cut concrete with sliced aggregate visible inside each bore and light coming from the room behind. Marker lines are gone. Floor clean.

## 두 매장을 잇는 문 (`door`)

**작업 전**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. An empty commercial unit under renovation with a plain bare light-grey concrete partition wall seen straight-on across the whole frame, concrete floor, daylight from a window on the right. A door-sized upright rectangle is marked on the center of the wall with thin orange chalk lines reaching the floor. No people.

**작업 후**

> Edit of the previous photo of this same place: EXACT same camera position, lens, framing, light and perspective so that both photos line up perfectly when overlaid. Every wall edge, ceiling line, floor line, window and fixture stays at the same pixel position and keeps the same material and color. Only this changes: the marked rectangle has been sawn out completely, leaving a sharp-edged, perfectly rectangular doorway opening reaching the floor in the center of the concrete wall. The thick straight cut edges show clean sliced aggregate. Through the opening a bright, sunlit empty room is visible. Chalk lines are gone, floor swept.

## 가게 바닥 배수로 (`floor`)

**작업 전**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. The bare smooth grey concrete floor of an empty ground-floor shop, camera looking slightly down along the room, shutter door open at the back with bright daylight. Two long parallel straight orange chalk lines about 30 cm apart run on the floor from the center foreground toward the back. No people.

**작업 후**

> Edit of the previous photo of this same place: EXACT same camera position, lens, framing, light and perspective so that both photos line up perfectly when overlaid. Every wall edge, ceiling line, floor line, window and fixture stays at the same pixel position and keeps the same material and color. Only this changes: the strip between the two lines has been saw-cut and lifted out, leaving one long, perfectly straight, clean-edged trench about 30 cm wide and 20 cm deep in the concrete floor running from the center foreground to the back, with crisp vertical cut sides showing sliced aggregate and flat compacted sand at the bottom. Chalk lines gone, floor around it clean and dry.

## 작업실 가로 창 (`window`)

**작업 전**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. A plain empty room with a light-grey bare concrete exterior wall seen straight-on, plain concrete floor, soft light from the left side. A wide window-sized horizontal rectangle is marked on the center of the wall with thin orange chalk lines. No people.

**작업 후**

> Edit of the previous photo of this same place: EXACT same camera position, lens, framing, light and perspective so that both photos line up perfectly when overlaid. Every wall edge, ceiling line, floor line, window and fixture stays at the same pixel position and keeps the same material and color. Only this changes: the marked rectangle has been sawn out, leaving a sharp-edged rectangular opening in the center of the thick concrete wall, with no frame or glass yet; blue sky and green treetops are visible outside, sunlight falling on the floor. Thick cut edges show sliced aggregate. Chalk lines gone.

## 주방 후드 덕트 (`hood`)

**작업 전**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. A small Korean restaurant kitchen being fitted out, one wall covered with plain white square tiles seen straight-on, empty stainless steel worktop along the bottom of the frame, bright light. A round orange marker circle about 20 cm wide with a cross is drawn on the tiles in the center of the frame, upper middle. No people, no food.

**작업 후**

> Edit of the previous photo of this same place: EXACT same camera position, lens, framing, light and perspective so that both photos line up perfectly when overlaid. Every wall edge, ceiling line, floor line, window and fixture stays at the same pixel position and keeps the same material and color. Only this changes: the marked circle is now one perfectly round clean hole about 20 cm in diameter cut through the tiles and the concrete wall behind them, tile edges not chipped, grey concrete with sliced aggregate visible inside the bore, daylight visible through it. Marker gone, worktop clean.

## 잘려 나온 원통 (`work`)

**잘려 나온 원통**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. Five solid concrete cylinders (drilled-out cores) of clearly different diameters, from a thin one about 5 cm wide to a thick one about 35 cm wide, standing upright neatly in a row by size on a clean light concrete floor against a light-grey concrete wall, smooth cut sides showing sliced pebbles, long soft daylight shadows. Beautiful, calm, precise still life. No people.
