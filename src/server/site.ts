import 'server-only'
import { dayLabel, siteCopy, sizeLabel, type WorkView } from '@/lib/site'
import type { Inquiry, Work } from '@/server/repository'

/** DB 행에서 화면에 필요한 것만 고른다. 고객 화면과 관리자가 함께 쓴다. */
export const presentWork = ({
  createdAt: _createdAt,
  updatedAt: _updatedAt,
  deletedAt: _deletedAt,
  ...work
}: Work): WorkView => work

/** 문의 사진은 문의마다 다른 폴더에 둔다. */
export const inquiryPhotoPath = (id: string) => `inquiries/${id}`

/** 관리자 목록과 상세에서 읽는 말로 바꾼다. */
export function presentInquiry(item: Inquiry) {
  return {
    works: item.works,
    holes: item.holes,
    cut: item.cut,
    surface: item.surface,
    area: item.area,
    note: item.note,
    workLabel: item.works.join(', '),
    sizeLabel: sizeLabel(item),
    dateLabel: item.wantedDate ? dayLabel(item.wantedDate) : siteCopy.form.date.unknown,
  }
}
