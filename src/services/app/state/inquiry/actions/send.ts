import { action } from '@comwit/state'
import { putImage, resizeImage } from '@/lib/image'
import type { InquiryInput, UploadType } from '@/lib/site'
import { keepHole } from '@/lib/site/kept-hole'
import { sampleSite } from '@/lib/site-mode'
import { inquiryApi } from '../../source'
import { hole } from '../../hole/model'
import { inquiry } from '../model'
import type { InquiryActions } from '../types'

export const sendActions = action<InquiryActions>(({ state }) => {
  class SendActions {
    private model = state(inquiry)
    private hole = state(hole)

    async send(input: InquiryInput, files: File[]) {
      if (this.model.isSending) return
      this.model.isSending = true
      this.model.error = null
      try {
        // 읽을 수 없는 사진 한 장 때문에 문의를 막지 않는다.
        const resized = await Promise.all(files.map((file) => resizeImage(file).catch(() => null)))
        const photos = resized.filter((photo) => photo !== null)
        const { id, tickets } = await inquiryApi.create(
          input,
          photos.map((photo) => photo.blob.type as UploadType),
        )
        const uploaded = (
          await Promise.all(
            tickets.map(async (ticket, index) => {
              const { blob, width, height } = photos[index]
              return putImage(ticket, blob).then(
                () => ({ key: ticket.key, width, height }),
                () => null,
              )
            }),
          )
        ).filter((photo) => photo !== null)
        const attached = uploaded.length
          ? await inquiryApi.attachPhotos(id, uploaded).then(
              () => uploaded.length,
              () => 0,
            )
          : 0
        this.model.sent = {
          ...input,
          photoCount: sampleSite ? photos.length : attached,
          failedPhotos: files.length - (sampleSite ? photos.length : attached),
        }
        // 보낸 크기가 다음 문의에 섞이지 않게 비운다.
        this.hole.holes = []
        this.hole.active = 0
        this.hole.works = []
        keepHole({ holes: [], active: 0, works: [] })
      } catch (error) {
        this.model.error =
          sampleSite
            ? '입력 내용을 표시하지 못했습니다. 다시 시도해 주세요.'
            : error instanceof Error ? error.message : '문의를 보내지 못했습니다. 다시 시도해 주세요.'
      } finally {
        this.model.isSending = false
      }
    }

    reset() {
      this.model.sent = null
      this.model.error = null
    }
  }
  return new SendActions()
})
