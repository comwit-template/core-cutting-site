import { existsSync } from 'node:fs'
import { afterEach, beforeEach, expect, it, vi } from 'vitest'
import type { ImageAsset } from '@/lib/image'
import { sampleData, sampleSiteApi, sampleWork } from '@/lib/sample-site'
import type { Database } from '@/server/db'
import { openLocalDb } from './local-db'

const context = vi.hoisted(() => ({ db: null as Database | null }))
vi.mock('@/server/db', () => ({ getDb: async () => context.db! }))

import { samplePhotos, seedSite } from '../scripts/seed/site'
import { siteRepository, workRepository } from '@/server/repository'
import { site } from '@/services/app/api/site'
import { work } from '@/services/app/api/work'

let close: () => void
beforeEach(async () => {
  const local = await openLocalDb()
  context.db = local.db
  close = local.close
})
afterEach(() => close())

const sizes = Object.fromEntries(
  [
    sampleData.content.hero.image,
    sampleData.content.hero.tall,
    ...sampleData.content.hole.references.map((item) => item.image),
    ...sampleData.content.services.map((service) => service.image),
    sampleData.content.check.image,
    ...sampleData.works.flatMap((item) => item.photos.map((photo) => photo.image)),
  ].map((image) => [image.url, image]),
)

/** 저장소에 올린 상태. 주소만 바뀌고 파일 이름은 그대로다. */
const photos = (): Record<string, ImageAsset> =>
  Object.fromEntries(
    Object.entries(samplePhotos()).map(([url, file]) => {
      expect(existsSync(file), file).toBe(true)
      const stored = `https://assets.invalid${url}`
      return [
        url,
        // 저장소에 올린 사진도 가로세로 크기는 견본과 같다.
        { ...sizes[url], url: stored, thumb: stored.replace('.webp', '-s.webp') },
      ]
    }),
  )
const local = <T>(value: T): T =>
  JSON.parse(JSON.stringify(value).replaceAll('https://assets.invalid', ''))
const [first, second] = sampleData.works
const short = { page: 1, limit: 3 }
const all = { page: 1, limit: 24 }

it('옮긴 뒤에도 고객 화면이 견본과 같다', async () => {
  expect(await seedSite(photos())).toEqual({ added: sampleData.works.length, siteKept: false })
  expect(local(await site.find())).toEqual(await sampleSiteApi.find())
  // 순서, 쪽 나누기, 상세 주소까지 같아야 한다.
  expect(local(await work.findAll(short))).toEqual(await sampleWork.findAll(short))
  expect(local(await work.findAll(all))).toEqual(await sampleWork.findAll(all))
  for (const { id } of sampleData.works)
    expect(local(await work.find(id))).toEqual(await sampleWork.find(id))
})

it('다시 실행해도 주인이 고치고 지운 것을 그대로 둔다', async () => {
  await seedSite(photos())
  const content = (await siteRepository.find())!
  await siteRepository.save({ ...content, company: { ...content.company, name: '우리 업체' } })
  const { id, ...pipes } = (await work.find(first.id))!
  await workRepository.update(id, { ...pipes, title: '고친 제목' })
  await workRepository.remove(second.id)

  expect(await seedSite(photos())).toEqual({ added: 0, siteKept: true })
  expect((await site.find())!.company.name).toBe('우리 업체')
  expect((await work.find(first.id))!.title).toBe('고친 제목')
  expect(await work.find(second.id)).toBeNull()
})

it('중간에 멈춰도 다시 실행하면 빠진 것만 채운다', async () => {
  const create = workRepository.create
  let calls = 0
  const spy = vi.spyOn(workRepository, 'create').mockImplementation((...args) => {
    calls += 1
    return calls > 2 ? Promise.reject(new Error('offline')) : create(...args)
  })
  await expect(seedSite(photos())).rejects.toThrow('offline')
  spy.mockRestore()
  expect(await seedSite(photos())).toEqual({
    added: sampleData.works.length - 2,
    siteKept: false,
  })
  expect(local(await work.findAll(all))).toEqual(await sampleWork.findAll(all))
})

it('숨긴 기록은 고객 화면에 나오지 않는다', async () => {
  await seedSite(photos())
  const { id, ...pipes } = (await work.find(first.id))!
  await workRepository.update(id, { ...pipes, published: false })
  expect(await work.find(first.id)).toBeNull()
  expect((await work.findAll(all)).items.map((item) => item.id)).not.toContain(first.id)
  expect((await workRepository.findAll({ publishedOnly: false }, all)).total).toBe(
    sampleData.works.length,
  )
})
