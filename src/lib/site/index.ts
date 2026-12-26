import { z } from 'zod'
import { siteCopy } from './copy'
import { holeShort } from './hole'

export { siteCopy } from './copy'
export * from './hole'

/** 고객 화면, 관리자, 견본, DB가 함께 쓰는 내용의 모양과 입력 한도. */

const line = (max: number) =>
  z
    .string()
    .trim()
    .min(1, '비어 있는 칸이 있어요.')
    .max(max, `${max}자까지 쓸 수 있어요.`)

export const photoSchema = z.object({
  url: z.string().max(500).regex(/^(https:\/\/|\/[^/])/, '사진 주소가 올바르지 않아요.'),
  width: z.number().int().positive().max(10000),
  height: z.number().int().positive().max(10000),
  thumb: z.string().max(500).regex(/^(https:\/\/|\/[^/])/).optional(),
})
const staged = z.object({ label: line(12), image: photoSchema })

const mm = (name: string, min: number, max: number) =>
  z
    .number(`${name}을 숫자로 적어 주세요.`)
    .int(`${name}은 1mm 단위로 적어 주세요.`)
    .min(min, `${name}은 ${min}mm부터 쓸 수 있어요.`)
    .max(max, `${name}은 ${max}mm까지 쓸 수 있어요.`)
const diameter = mm('지름', 10, 1000)
const thickness = mm('두께', 30, 2000)

/** 구멍 하나의 크기와 개수. 길이는 mm. */
export const holeSchema = z.object({
  diameter,
  thickness,
  count: z.number('개수를 적어 주세요.').int().min(1, '1개부터 적어 주세요.').max(99, '99개까지 쓸 수 있어요.'),
})
export type HoleSpec = z.infer<typeof holeSchema>
export const HOLE_LIMIT = 8

export const presetSchema = z.object({ name: line(10), diameter })
export const referenceSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]{1,40}$/),
  name: line(10),
  /** 배경이 투명한 그림. */
  image: photoSchema,
  /** 실제 세로 길이(mm). 이 값으로 구멍 옆에 같은 비율로 놓인다. */
  height: mm('세로 길이', 10, 1000),
  shown: z.boolean(),
})
export type Reference = z.infer<typeof referenceSchema>

const holeToolSchema = z
  .object({
    /** 줄자의 양 끝. */
    min: diameter,
    max: diameter,
    /** 처음 열었을 때 벽에 뚫려 있는 크기. */
    start: holeSchema,
    /** 콘크리트 무게 어림(kg/㎥). */
    density: z.number('무게를 숫자로 적어 주세요.').min(1000, '1000kg부터 적어 주세요.').max(4000, '4000kg까지 쓸 수 있어요.'),
    note: line(40),
    /** 자주 쓰는 크기. */
    presets: z.array(presetSchema).min(1, '자주 쓰는 크기가 하나는 있어야 해요.').max(12, '자주 쓰는 크기는 12개까지 넣을 수 있어요.'),
    thicknesses: z.array(thickness).min(1, '벽 두께가 하나는 있어야 해요.').max(8, '벽 두께는 8개까지 넣을 수 있어요.'),
    references: z
      .array(referenceSchema)
      .max(6, '비교 그림은 6개까지 넣을 수 있어요.')
      .refine((items) => items.some(({ shown }) => shown), '보이는 비교 그림이 하나는 있어야 해요.'),
  })
  .refine(({ min, max }) => max - min >= 50, '줄자의 양 끝은 50mm 넘게 벌려 주세요.')
  .refine(
    ({ min, max, start, presets }) =>
      [start, ...presets].every((item) => item.diameter >= min && item.diameter <= max),
    '처음 크기와 자주 쓰는 크기는 줄자 안에 있어야 해요.',
  )
export type HoleTool = z.infer<typeof holeToolSchema>

export const shapes = Object.keys(siteCopy.shapes) as [Shape, ...Shape[]]
export type Shape = keyof typeof siteCopy.shapes

export const serviceSchema = z.object({
  title: line(16),
  body: line(200),
  image: photoSchema,
  /** 첫 화면 아래에서 벽에 난 구멍의 모양. */
  shape: z.enum(shapes),
  /** 구멍을 뚫는 작업이면 흔한 지름. 자르는 작업이면 비운다. 문의에서 무엇을 물을지도 이것으로 갈린다. */
  diameter: diameter.nullable(),
})
export type Service = z.infer<typeof serviceSchema>

export const siteContentSchema = z.object({
  company: z.object({
    name: line(20),
    phone: line(20).regex(/^[0-9-]+$/, '전화번호는 숫자와 -만 쓸 수 있어요.'),
    email: z.union([z.literal(''), z.email('이메일 주소를 확인해 주세요.')]),
    owner: line(20),
    businessNumber: line(20),
    address: line(100),
    /** 다니는 지역. 첫 화면과 맨 아래에 나온다. */
    area: line(40),
  }),
  /** 첫 화면: 큰 글씨 두 줄, 우리말 한 줄, 넓은 화면과 휴대폰의 사진. */
  hero: z.object({
    headline: z.tuple([line(14), line(14)]),
    body: line(60),
    image: photoSchema,
    tall: photoSchema,
  }),
  hole: holeToolSchema,
  services: z
    .array(serviceSchema)
    .min(1)
    .max(6)
    .refine((items) => new Set(items.map(({ title }) => title)).size === items.length, '같은 이름의 작업이 두 번 있어요.'),
  /** 작업 전에 확인할 것. 구조 안전을 보장한다고 쓰지 않는다. */
  check: z.object({
    title: line(30),
    body: line(160),
    items: z.array(line(30)).min(1).max(6),
    image: photoSchema,
  }),
  contact: z.object({ title: line(20), body: line(60) }),
})
export type SiteContent = z.infer<typeof siteContentSchema>

export const workId = z.string().regex(/^[a-z0-9-]{1,40}$/)
export const workSchema = z
  .object({
    title: line(40),
    area: line(20),
    space: line(12),
    /** 무슨 작업이었는지. 예: 코어 천공 */
    kind: line(16),
    /** 뚫은 구멍. 손님이 이 크기로 문의할 수 있다. */
    hole: holeSchema.nullable(),
    /** 잘라 낸 크기. 예: 가로 90cm, 세로 210cm */
    cut: z.string().trim().max(40, '40자까지 쓸 수 있어요.'),
    days: z.number().int().positive('작업한 날수를 적어 주세요.').max(365),
    summary: line(300),
    photos: z.array(staged).min(2, '전과 후 사진이 한 장씩은 있어야 해요.').max(8),
    published: z.boolean(),
  })
  .refine(({ hole, cut }) => hole !== null || cut !== '', '구멍 크기나 자른 크기를 적어 주세요.')
export type WorkInput = z.infer<typeof workSchema>
export type WorkView = WorkInput & { id: string }

/** 목록에 쓰는 한 줄. 예: 서울 성동구 · 아파트 · Ø70 × 2 */
export const workLine = (work: Pick<WorkInput, 'area' | 'space' | 'hole' | 'cut'>) =>
  [work.area, work.space, work.hole ? `지름 ${work.hole.diameter}mm · ${work.hole.count}개` : work.cut].join(' · ')

export const PHOTO_LIMIT = 5
export const uploadType = z.enum(['image/webp', 'image/jpeg'])
export type UploadType = z.infer<typeof uploadType>

/** 숫자만 남기고 전화번호 모양으로 만든다. */
export function formatPhone(value: string) {
  const digits = value.replace(/\D/g, '').slice(0, 11)
  const head = digits.startsWith('02') ? 2 : 3
  if (digits.length <= head) return digits
  const middle = digits.length - head > 7 ? 4 : 3
  return [digits.slice(0, head), digits.slice(head, head + middle), digits.slice(head + middle)]
    .filter(Boolean)
    .join('-')
}

/** 2026-01-05 */
const day = z.iso.date('희망 작업일을 선택하거나 일정 미정을 눌러 주세요.')

export const inquirySchema = z.object({
  /** 고른 작업 종류의 이름. */
  works: z.array(line(16)).min(1, '어떤 작업인지 골라 주세요.').max(6),
  /** 맞춰 본 구멍. 비어 있으면 크기를 모르거나 자르기만 하는 작업이다. */
  holes: z.array(holeSchema).max(HOLE_LIMIT),
  cut: z.string().trim().max(80, '80자 이내로 입력해 주세요.'),
  surface: z.enum(siteCopy.form.surface.options, '작업 부위를 선택해 주세요.'),
  area: z.string().trim().min(2, '지역을 적어 주세요.').max(60, '60자 이내로 입력해 주세요.'),
  /** null 은 아직 정하지 않았다는 답이다. */
  wantedDate: day.nullable(),
  note: z.string().trim().max(200, '200자 이내로 입력해 주세요.'),
  phone: z
    .string()
    .transform(formatPhone)
    .pipe(z.string().regex(/^0\d{1,2}-\d{3,4}-\d{4}$/, '연락받을 번호를 확인해 주세요.')),
  agreed: z.literal(true, '온라인 문의에는 개인정보 수집·이용 동의가 필요합니다.'),
})
export type InquiryInput = z.infer<typeof inquirySchema>

/** 관리자 목록에서 크기를 읽는 한 줄. 예: Ø70 × 2, Ø150 × 1 */
export const sizeLabel = ({ holes, cut }: Pick<InquiryInput, 'holes' | 'cut'>) =>
  [...holes.map(holeShort), cut].filter(Boolean).join(', ') || '크기는 현장에서'

/** 1월 5일 (화) */
export function dayLabel(date: string) {
  const [year, month, day] = date.split('-').map(Number)
  const weekday = '일월화수목금토'[new Date(Date.UTC(year, month - 1, day)).getUTCDay()]
  return `${month}월 ${day}일 (${weekday})`
}

export const inquiryStatuses = { new: '새 문의', talking: '상담 중', done: '완료' } as const
export type InquiryStatus = keyof typeof inquiryStatuses
