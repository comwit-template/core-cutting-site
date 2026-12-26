'use server'

import { z } from 'zod'
import {
  inquirySchema,
  PHOTO_LIMIT,
  uploadType,
  type InquiryInput,
  type UploadType,
} from '@/lib/site'
import { ActionError, createAction } from '@/lib/utils'
import { inquiryRepository, siteRepository } from '@/server/repository'
import { inquiryPhotoPath } from '@/server/site'
import { createPresignedUploadUrl } from '@/server/storage'
import type { CreatedInquiry } from '../types'

const HOUR = 60 * 60 * 1000
/** 한 번호로 한 시간에 받을 문의와, 홈페이지 전체가 한 시간에 받을 문의. */
const PER_PHONE = 5
const PER_SITE = 60

async function _create(input: InquiryInput, photoTypes: UploadType[]): Promise<CreatedInquiry> {
  const parsed = inquirySchema.safeParse(input)
  const types = z.array(uploadType).max(PHOTO_LIMIT).safeParse(photoTypes)
  if (!parsed.success || !types.success)
    throw new ActionError('적은 내용을 다시 확인해 주세요.')

  const site = await siteRepository.find()
  if (!site) throw new ActionError('지금은 온라인 문의를 받지 않습니다. 전화로 문의해 주세요.')
  // 고르는 사이에 작업 종류가 바뀐 경우다.
  if (!parsed.data.works.every((title) => site.services.some((service) => service.title === title)))
    throw new ActionError('작업 종류가 바뀌었습니다. 화면을 새로 고친 뒤 다시 골라 주세요.')

  const since = new Date(Date.now() - HOUR)
  const [samePhone, all] = await Promise.all([
    inquiryRepository.countSince(since, parsed.data.phone),
    inquiryRepository.countSince(since),
  ])
  if (samePhone >= PER_PHONE || all >= PER_SITE)
    throw new ActionError('온라인 문의 횟수를 초과했습니다. 전화로 문의해 주세요.')

  const id = await inquiryRepository.create(parsed.data)
  try {
    const tickets = await Promise.all(
      types.data.map((type) =>
        createPresignedUploadUrl(
          type === 'image/webp' ? 'photo.webp' : 'photo.jpg',
          type,
          inquiryPhotoPath(id),
        ),
      ),
    )
    return {
      id,
      tickets: tickets.map(({ key, url, method, headers }) => ({ key, url, method, headers })),
    }
  } catch (error) {
    // 문의는 이미 저장됐다. 저장소 문제로 문의까지 잃지 않게 사진만 포기한다.
    console.error('[inquiry] photo upload unavailable', error instanceof Error ? error.name : '')
    return { id, tickets: [] }
  }
}

export const create = createAction(_create)
