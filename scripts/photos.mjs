// 원본 사진을 홈페이지에 쓰는 크기로 만든다: 본 사진(긴 변 1448)과 목록용 작은 사진(720, `-s`).
//   node scripts/photos.mjs <원본 폴더>     원본 폴더: {장소}/{before,after}.png
// texture 폴더의 벽·잘린 면·하늘은 바탕으로 쓰는 크기로 만들고, compare 폴더의 그림은 scripts/cutout.mjs 로 만든다.
import { existsSync, mkdirSync, readdirSync } from 'node:fs'
import { join, parse } from 'node:path'
import sharp from 'sharp'

const [source] = process.argv.slice(2)
if (!source) throw new Error('사용법: node scripts/photos.mjs <원본 폴더>')
mkdirSync('public/site', { recursive: true })
for (const [name, width, quality] of [['wall', 1536, 72], ['bore', 800, 76], ['sky', 1100, 80]]) {
  const file = join(source, 'texture', `${name}.png`)
  if (existsSync(file)) await sharp(file).resize(width).webp({ quality }).toFile(`public/site/${name}.webp`)
}
// 첫 화면: 넓은 사진(hero)과 휴대폰 사진(hero-tall). 벽이 너무 어둡지 않게 조금 밝힌다.
for (const name of ['hero', 'hero-tall']) {
  const file = join(source, 'hero', `${name}.png`)
  if (!existsSync(file)) continue
  const photo = sharp(file).modulate({ brightness: 1.1 })
  const { width, height } = await photo.clone().webp({ quality: 82 }).toFile(`public/site/${name}.webp`)
  await photo.clone().resize(720).webp({ quality: 74 }).toFile(`public/site/${name}-s.webp`)
  console.log(name, width, height)
}
const places = readdirSync(source, { withFileTypes: true }).filter(
  (entry) => entry.isDirectory() && !['texture', 'compare', 'hero'].includes(entry.name),
)
for (const { name: place } of places)
  for (const file of readdirSync(join(source, place)).filter((file) => /\.(png|jpe?g|webp)$/.test(file))) {
    // 파일 이름이 장소로 시작하면 되풀이하지 않는다: work/work-office.png → work-office
    const { name } = parse(file)
    const out = `public/site/${name.startsWith(place) ? name : `${place}-${name}`}`
    const photo = sharp(join(source, place, file)).rotate().resize(1448, 1086, { fit: 'cover' })
    await photo.clone().webp({ quality: 78 }).toFile(`${out}.webp`)
    await photo.clone().resize(720).webp({ quality: 74 }).toFile(`${out}-s.webp`)
    console.log(out)
  }
