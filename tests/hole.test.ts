import { expect, it } from 'vitest'
import { boreView, clampStep, coreWeight, holeLine, holeShort, rulerMarks, sizeLabel, weightLabel } from '@/lib/site'

const hole = { diameter: 150, thickness: 200, count: 4 }

it('크기를 읽는 말로 바꾼다', () => {
  expect(holeLine(hole)).toBe('지름 150mm · 벽 두께 200mm · 4개')
  expect(holeShort(hole)).toBe('Ø150 × 4')
  expect(sizeLabel({ holes: [hole, { ...hole, diameter: 70, count: 1 }], cut: '폭 30cm' })).toBe(
    'Ø150 × 4, Ø70 × 1, 폭 30cm',
  )
  expect(sizeLabel({ holes: [], cut: '' })).toBe('크기는 현장에서')
})

it('빠지는 콘크리트의 무게를 원통 부피로 어림한다', () => {
  // 지름 1m, 두께 1m 원통은 0.7854㎥
  expect(coreWeight({ diameter: 1000, thickness: 1000, count: 1 }, 2300)).toBeCloseTo(1806.4, 1)
  expect(weightLabel(coreWeight(hole, 2300))).toBe('약 33kg')
  expect(weightLabel(0.4)).toBe('1kg 안쪽')
  expect(weightLabel(268)).toBe('약 270kg')
})

it('벽이 두꺼울수록 뒤쪽 테두리가 작게, 더 밀려 보인다', () => {
  const thin = boreView({ diameter: 300, thickness: 100 })
  const thick = boreView({ diameter: 300, thickness: 400 })
  expect(thin.scale).toBeCloseTo(0.9)
  expect(thick.scale).toBeLessThan(thin.scale)
  expect(thick.x).toBeLessThan(thin.x)
  // 흔한 크기에서는 하늘이 언제나 조금은 보인다.
  for (const diameter of [40, 70, 150, 500]) {
    const view = boreView({ diameter, thickness: 400 })
    expect(Math.hypot(view.x, view.y)).toBeLessThan(0.5 + view.scale / 2)
  }
})

it('줄자는 양 끝을 넘지 않고 100mm 마다 숫자를 적는다', () => {
  expect(clampStep(503, 20, 500, 5)).toBe(500)
  expect(clampStep(3, 20, 500, 5)).toBe(20)
  expect(clampStep(148, 20, 500, 5)).toBe(150)
  expect(rulerMarks(20, 500)).toEqual([100, 200, 300, 400, 500])
  expect(rulerMarks(20, 1000)).toEqual([200, 400, 600, 800, 1000])
})
