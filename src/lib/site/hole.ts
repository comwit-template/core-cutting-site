/**
 * 구멍 크기 맞춰 보기의 계산. 길이는 모두 mm 다.
 * 가격과 구조 안전은 계산하지 않는다. 무게는 부피에 관리자가 정한 밀도를 곱한 어림값이다.
 */
import type { HoleSpec } from './index'

/** 지름 150mm · 벽 두께 200mm · 4개 */
export const holeLine = ({ diameter, thickness, count }: HoleSpec) =>
  `지름 ${diameter}mm · 벽 두께 ${thickness}mm · ${count}개`

/** Ø150 × 4 */
export const holeShort = ({ diameter, count }: HoleSpec) => `Ø${diameter} × ${count}`

/** 잘려 나오는 원통의 무게(kg). */
export const coreWeight = ({ diameter, thickness, count }: HoleSpec, density: number) =>
  (Math.PI / 4) * diameter ** 2 * thickness * 1e-9 * density * count

export function weightLabel(kg: number) {
  if (kg < 1) return '1kg 안쪽'
  return `약 ${kg < 100 ? Math.round(kg) : Math.round(kg / 10) * 10}kg`
}

export const clampStep = (value: number, min: number, max: number, step = 1) =>
  Math.min(max, Math.max(min, Math.round(value / step) * step))

/** 그림에서 눈이 있는 곳. 벽에서 이만큼 떨어져 구멍의 왼쪽 위에서 들여다본다. */
const EYE = 900

/**
 * 벽 뒤쪽 테두리가 얼마나 작게, 어디로 밀려 보이는지. 원근 그대로라 벽이 두꺼울수록 안쪽 벽이 넓게 보인다.
 * 밀림은 지름에 대한 비율이다.
 */
export function boreView({ diameter, thickness }: Pick<HoleSpec, 'diameter' | 'thickness'>) {
  const scale = EYE / (EYE + thickness)
  const shift = (reach: number, still: number) =>
    -((1 - scale) * (reach * (diameter / 2) + still)) / diameter
  return { scale, x: shift(0.62, 46), y: shift(0.34, 20) }
}

/** 줄자에 적을 숫자. 양 끝 사이의 100mm 마다. */
export function rulerMarks(min: number, max: number) {
  const gap = max - min > 700 ? 200 : 100
  const marks: number[] = []
  for (let at = Math.ceil(min / gap) * gap; at <= max; at += gap) marks.push(at)
  return marks
}
