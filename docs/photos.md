# 사진과 그림 기록

사진과 그림은 모두 Codex의 내장 이미지 생성으로 만들었습니다. 실제 현장이나 업체, 사람이 아닙니다.

## 현장 사진

파일은 `public/site/{현장}-{before,after}.webp`와 `public/site/work-{일}.webp`(1448×1086)이고, `-s`가 붙은 것은 목록에 쓰는 작은 파일(720×540)입니다. 원본을 `{현장}/{before,after}.png`로 두고 `node scripts/photos.mjs <원본 폴더>`를 실행하면 두 크기가 만들어집니다.

- 한 곳의 두 장은 한 대화에서 만듭니다. 뒤의 장은 "앞 사진을 고친 것"이라고 말해야 벽과 창이 같은 자리에 남고, 둥근 구멍으로 들여다볼 때 어긋나지 않습니다.
- 작업한 자리는 사진 가운데에 둡니다. 전후 비교의 구멍이 가운데에서 시작합니다.
- 읽히는 글자가 없는지, 손과 장비 모양이 자연스러운지 열어 보고 확인합니다.

## 바탕

`texture/{wall,bore,sky}.png`를 같은 명령이 `public/site/{wall,bore,sky}.webp`로 바꿉니다. 벽은 밝기가 고르고 자국이 없어야 글씨가 읽힙니다.

## 크기를 견주는 그림

파일은 `public/site/compare/{이름}.webp`(배경 없음)입니다. 자홍색 배경으로 만든 뒤 `node scripts/cutout.mjs <그림.png> <이름> 640`을 실행하면 배경을 뺍니다. 손바닥은 손목 끝을 흐리게 지웠습니다.

- 위아래 여백 없이 꽉 차야 합니다. 관리자에 적는 세로 길이가 그림의 높이입니다.
- 손바닥 190mm, 100mm 배관 114mm(바깥지름), 에어컨 배관 묶음 62mm로 잡은 어림값입니다.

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

## 작업 종류와 원통 (`work`)

**코어 천공**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. The worker is a fictional ordinary Korean adult in a plain charcoal work jacket, plain grey trousers, bright safety-orange helmet without any marking, clear safety goggles, dust mask and grey gloves; face mostly hidden or turned away. Hands and tools anatomically and mechanically correct. Square-safe composition with the subject in the center: a worker guides a professional diamond core drill mounted on a steel stand that is anchored to a bare light-grey concrete wall; the thick steel core barrel (about 20 cm wide) is entering the wall horizontally, a little clean water runs down, water-collection ring attached.

**벽체 절단**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. The worker is a fictional ordinary Korean adult in a plain charcoal work jacket, plain grey trousers, bright safety-orange helmet without any marking, clear safety goggles, dust mask and grey gloves; face mostly hidden or turned away. Hands and tools anatomically and mechanically correct. A track-mounted diamond wall saw with a large round blade under a guard cutting a straight vertical line in a light-grey concrete wall; the straight steel rail is bolted on the wall in the center of the frame; the worker stands beside it holding the remote control, seen from the side.

**바닥 절단**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. The worker is a fictional ordinary Korean adult in a plain charcoal work jacket, plain grey trousers, bright safety-orange helmet without any marking, clear safety goggles, dust mask and grey gloves; face mostly hidden or turned away. Hands and tools anatomically and mechanically correct. A worker walks behind a push-type diamond floor saw cutting a perfectly straight line in a grey concrete floor, seen from the front three-quarter at low height, thin wet cut line leading to the camera in the center.

**문·창 개구부**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. The worker is a fictional ordinary Korean adult in a plain charcoal work jacket, plain grey trousers, bright safety-orange helmet without any marking, clear safety goggles, dust mask and grey gloves; face mostly hidden or turned away. Hands and tools anatomically and mechanically correct. Two workers carefully tilt a large rectangular sawn-out concrete slab away from a fresh doorway opening in a light-grey concrete wall using a chain hoist frame; bright room visible through the opening in the center.

**배관 구멍**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. Close, straight-on view of a light-grey concrete wall with three perfectly round drilled holes in a row in the center of the frame; clean light-grey PVC pipes already run through two of the holes, the third is still empty with sliced aggregate visible inside. No people.

**잘려 나온 원통**

> Landscape 4:3 photo. Honest documentary work-record photograph taken on a phone by a small Korean concrete coring and sawing crew: eye-level, handheld but level, slightly wide 26mm lens, deep focus, bright clear natural daylight, clean true-to-life colors, light grey concrete, no cinematic grading, no HDR glow, NOT dark. Ordinary Korean building, not a stylish interior. No readable text, letters, numbers, logos, stickers or watermarks anywhere. Five solid concrete cylinders (drilled-out cores) of clearly different diameters, from a thin one about 5 cm wide to a thick one about 35 cm wide, standing upright neatly in a row by size on a clean light concrete floor against a light-grey concrete wall, smooth cut sides showing sliced pebbles, long soft daylight shadows. Beautiful, calm, precise still life. No people.
