import { fn } from 'storybook/test'
import { sampleData } from '../../../src/lib/sample-site'
import { sizeLabel, type InquiryStatus } from '../../../src/lib/site'
import type { AdminInquiryAPI, InquiryItem } from '../../../src/services/admin/api/inquiry'

// 받은 사람이 견본 기록을 바꿔도 깨지지 않게 순서로 고른다.
const photosOf = (index: number) =>
  sampleData.works[index % sampleData.works.length].photos.slice(0, 1).map((photo) => photo.image)

// 연락처는 모두 자리표시다.
type Hole = [diameter: number, thickness: number, count: number]
const row = (
  id: string,
  status: InquiryStatus,
  works: string[],
  sizes: { holes?: Hole[]; cut?: string },
  [surface, area, dateLabel]: [string, string, string],
  createdLabel: string,
  createdAtLabel: string,
  photos: InquiryItem['photos'] = [],
  note = '',
): InquiryItem => {
  const holes = (sizes.holes ?? []).map(([diameter, thickness, count]) => ({ diameter, thickness, count }))
  const cut = sizes.cut ?? ''
  return {
    id, status, works, holes, cut, surface, area, dateLabel, createdLabel, createdAtLabel, photos, note,
    workLabel: works.join(', '),
    sizeLabel: sizeLabel({ holes, cut }),
    phone: '010-0000-0000',
  }
}
const samples = (): InquiryItem[] => [
  row('1', 'new', ['배관 구멍'], { holes: [[150, 300, 4], [70, 200, 2]] }, ['실내 벽', '서울 성동구', '1월 5일 (화)'], '12분 전', '2026. 12. 24. 10:18', photosOf(0), '지하 2층이고 화물 엘리베이터가 있어요.'),
  row('2', 'new', ['코어 천공'], { holes: [[70, 200, 1]] }, ['바깥 벽', '서울 노원구', '12월 28일 (월)'], '2시간 전', '2026. 12. 24. 08:31', photosOf(2)),
  row('3', 'new', ['문·창 개구부'], { cut: '가로 90cm, 세로 210cm' }, ['실내 벽', '경기 고양시', '아직 안 정했어요'], '어제', '2026. 12. 23. 19:02', photosOf(1)),
  row('4', 'talking', ['바닥 절단', '배관 구멍'], { holes: [[130, 250, 2]], cut: '폭 30cm, 길이 6m' }, ['바닥', '인천 미추홀구', '1월 8일 (금)'], '어제', '2026. 12. 23. 11:40', photosOf(3)),
  row('5', 'talking', ['코어 천공'], { holes: [[200, 200, 1]] }, ['바깥 벽', '경기 부천시', '12월 30일 (수)'], '3일 전', '2026. 12. 21. 15:27', photosOf(4)),
  row('6', 'done', ['코어 천공'], {}, ['잘 모르겠어요', '서울 강서구', '12월 19일 (토)'], '1주 전', '2026. 12. 16. 14:05'),
  row('7', 'done', ['문·창 개구부'], { cut: '가로 180cm, 세로 90cm' }, ['바깥 벽', '경기 파주시', '12월 11일 (금)'], '2주 전', '2026. 12. 9. 09:52', photosOf(5)),
]
let rows = samples()

export const inquiry = {
  findAll: fn<AdminInquiryAPI['findAll']>(),
  setStatus: fn<AdminInquiryAPI['setStatus']>(),
  remove: fn<AdminInquiryAPI['remove']>(),
} satisfies AdminInquiryAPI

export function resetInquiries(initial = samples()) {
  rows = initial
  const count = (status: InquiryStatus) => rows.filter((item) => item.status === status).length
  inquiry.findAll.mockReset().mockImplementation(async ({ status }, { page, limit }) => {
    const items = rows.filter((item) => !status || item.status === status)
    return {
      items: structuredClone(items), total: items.length, page, limit,
      totalPages: Math.ceil(items.length / limit),
      counts: { new: count('new'), talking: count('talking'), done: count('done') },
    }
  })
  inquiry.setStatus.mockReset().mockImplementation(async (id, status) => {
    rows = rows.map((item) => (item.id === id ? { ...item, status } : item))
  })
  inquiry.remove.mockReset().mockImplementation(async (id) => {
    rows = rows.filter((item) => item.id !== id)
  })
}
