// 자홍색(#FF00FF) 배경으로 만든 그림에서 배경을 빼고 물건마다 한 파일로 나눈다.
//   node scripts/cutout.mjs <그림.png> <이름,이름,...> [긴 변 크기]
// 이름은 왼쪽부터 적는다. 결과: public/site/compare/<이름>.webp 와 목록용 <이름>-s.webp
import { mkdirSync } from 'node:fs'
import sharp from 'sharp'

const [source, list, edge = '560'] = process.argv.slice(2)
if (!source || !list) throw new Error('사용법: node scripts/cutout.mjs <그림.png> <이름,이름,...> [긴 변]')
const names = list.split(',')
const { data, info } = await sharp(source).removeAlpha().raw().toBuffer({ resolveWithObject: true })
const { width, height } = info
const out = Buffer.alloc(width * height * 4)
const filled = new Uint32Array(width)
for (let i = 0; i < width * height; i++) {
  const [r, g, b] = [data[i * 3], data[i * 3 + 1], data[i * 3 + 2]]
  // 자홍색이 섞인 만큼 투명하게 한다. 회색 물건에 살짝 비친 자홍빛은 투명하게 하지 않고 색만 뺀다.
  const spill = Math.min(r, b) - g
  const alpha = spill < 70 ? 1 : Math.max(0, 1 - (spill - 70) / 150)
  if (alpha < 0.06) continue
  const tint = Math.max(0, spill)
  out[i * 4] = r - tint
  out[i * 4 + 1] = g
  out[i * 4 + 2] = b - tint
  out[i * 4 + 3] = alpha * 255
  if (alpha > 0.5) filled[i % width] += 1
}
const spans = []
for (let x = 0, start = -1; x <= width; x++) {
  const solid = x < width && filled[x] > 2
  if (solid && start < 0) start = x
  if (!solid && start >= 0) {
    if (x - start > 20) spans.push([start, x])
    start = -1
  }
}
if (spans.length !== names.length)
  throw new Error(`물건 ${spans.length}개를 찾았는데 이름은 ${names.length}개입니다.`)
mkdirSync('public/site/compare', { recursive: true })
for (const [index, [left, right]] of spans.entries()) {
  const cut = await sharp(out, { raw: { width, height, channels: 4 } })
    .extract({ left: Math.max(0, left - 2), top: 0, width: Math.min(width, right + 2) - Math.max(0, left - 2), height })
    .png()
    .toBuffer()
  const trimmed = await sharp(cut).trim({ background: { r: 0, g: 0, b: 0, alpha: 0 }, threshold: 40 }).png().toBuffer()
  const size = Number(edge)
  const save = (long, suffix, quality) =>
    sharp(trimmed)
      .resize(long, long, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality, alphaQuality: 90 })
      .toFile(`public/site/compare/${names[index]}${suffix}.webp`)
  const full = await save(size, '', 84)
  await save(Math.min(240, size), '-s', 82)
  console.log(names[index], full.width, full.height)
}
