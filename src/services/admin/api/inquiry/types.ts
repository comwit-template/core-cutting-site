import type { ImageAsset } from '@/lib/image'
import type { HoleSpec, InquiryStatus } from '@/lib/site'
import type { Pageable, PageRequest } from '@/server/repository/types'

export interface AdminInquiryAPI {
  findAll: (filter: InquiryFilter, pageable: PageRequest) => Promise<InquiryList>
  setStatus: (id: string, status: InquiryStatus) => Promise<void>
  /** 문의와 올린 사진을 완전히 지운다. */
  remove: (id: string) => Promise<void>
}

export type InquiryFilter = { status: InquiryStatus | null }
export type InquiryList = Pageable<InquiryItem> & { counts: Record<InquiryStatus, number> }
export type InquiryItem = {
  id: string
  /** 문의한 순간의 작업 종류 이름. */
  works: string[]
  /** 손님이 맞춰 본 구멍. */
  holes: HoleSpec[]
  cut: string
  surface: string
  area: string
  note: string
  /** 코어 천공, 바닥 절단 */
  workLabel: string
  /** Ø70 × 2, Ø150 × 1 */
  sizeLabel: string
  /** 1월 5일 (월) */
  dateLabel: string
  phone: string
  photos: ImageAsset[]
  status: InquiryStatus
  /** 3시간 전 */
  createdLabel: string
  /** 2026. 12. 24. 13:05 */
  createdAtLabel: string
}
