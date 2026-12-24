import { existsSync, readFileSync } from 'node:fs'
import { expect, it } from 'vitest'
import { sampleData } from '@/lib/sample-site'
import {
  formatPhone,
  inquirySchema,
  siteContentSchema,
  workId,
  workSchema,
} from '@/lib/site'
import { SETUP_PROMPT } from '@/lib/setup-prompt'

const { content, works } = sampleData

it('견본은 관리자 입력 한도를 지키고 사진 파일이 모두 있다', () => {
  expect(siteContentSchema.parse(content)).toEqual(content)
  const images = [
    ...content.hole.references.map((item) => item.image),
    ...content.services.map((service) => service.image),
    content.check.image,
  ]
  for (const { id, ...work } of works) {
    expect(workId.safeParse(id).success, id).toBe(true)
    expect(workSchema.parse(work)).toEqual(work)
    images.push(...work.photos.map((photo) => photo.image))
  }
  for (const { url, thumb } of images)
    for (const file of [url, thumb!]) expect(existsSync(`public${file}`), file).toBe(true)
  expect(new Set(works.map((work) => work.id)).size).toBe(works.length)
})

it('기록의 작업 이름은 모두 작업 종류에 있고, 뚫는 작업에는 구멍이 자르는 작업에는 크기가 있다', () => {
  for (const work of works) {
    const service = content.services.find(({ title }) => title === work.kind)
    expect(service, work.id).toBeDefined()
    if (service!.diameter) expect(work.hole, work.id).not.toBeNull()
    else expect(work.cut, work.id).not.toBe('')
  }
})

it('비교 그림은 실제 크기와 그림 비율이 맞고, 자주 쓰는 구멍에 들어간다', () => {
  const height = (id: string) => content.hole.references.find((item) => item.id === id)!.height
  const preset = (name: string) => content.hole.presets.find((item) => item.name === name)!.diameter
  expect(height('aircon')).toBeLessThan(preset('에어컨 배관'))
  expect(height('pipe')).toBeLessThan(preset('하수관'))
})

it('구조 안전을 보장하지 않고, 내력벽과 철근은 미리 확인한다고 적는다', () => {
  expect(content.check.body).toContain('내력벽과 철근은 미리 확인이 필요')
  expect(JSON.stringify([content, works])).not.toMatch(/안전을 보장|안전합니다|이상 없습니다|책임지/)
  expect(JSON.stringify([content, works])).not.toMatch(/\d+(만 ?)?원/)
})

it('업체 정보는 자리표시다', () => {
  expect(content.company.phone).toBe('010-0000-0000')
  expect(content.company.businessNumber).toBe('000-00-00000')
})

it('세팅 프롬프트가 어디서나 같은 문장이다', () => {
  // 문서에서는 줄을 나누고 인용 표시를 붙이므로 그것만 지우고 비교한다.
  const flat = (file: string) =>
    readFileSync(file, 'utf8').replaceAll(/\n\s*>?\s*/g, ' ').replaceAll(/ +/g, ' ')
  for (const file of ['README.md', 'AGENTS.md']) expect(flat(file), file).toContain(SETUP_PROMPT)
})

it('전화번호를 읽기 좋은 모양으로 바꾼다', () => {
  expect(formatPhone('01012345678')).toBe('010-1234-5678')
  expect(formatPhone('0212345678')).toBe('02-1234-5678')
  expect(formatPhone('021234567')).toBe('02-123-4567')
  expect(formatPhone('010-1234-56789')).toBe('010-1234-5678')
  expect(formatPhone('0101')).toBe('010-1')
  const parsed = inquirySchema.safeParse({
    works: ['코어 천공'], holes: [], cut: '', surface: '실내 벽', area: '서울 성동구',
    wantedDate: null, note: '', phone: '01000000000', agreed: true,
  })
  expect(parsed.data?.phone).toBe('010-0000-0000')
})
