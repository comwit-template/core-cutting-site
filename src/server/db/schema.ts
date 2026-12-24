/**
 * Drizzle ORM Schema
 *
 * This file is loaded by both the app and drizzle-kit. Do not import
 * server-only here; repository modules remain server-only boundaries.
 */
import { index, integer, sqliteTable, text } from 'drizzle-orm/sqlite-core'
import type { ImageAsset } from '@/lib/image'
import type { HoleSpec, InquiryStatus, SiteContent, WorkInput } from '@/lib/site'

export * from './plugin/auth/admin-schema'

/** 업체 정보와 화면 문구. 한 줄만 있고 id 는 언제나 'main' 이다. */
export const siteProfile = sqliteTable('site_profile', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  phone: text('phone').notNull(),
  email: text('email').notNull(),
  owner: text('owner').notNull(),
  businessNumber: text('business_number').notNull(),
  address: text('address').notNull(),
  area: text('area').notNull(),
  /** 첫 화면, 구멍 크기의 선택지와 어림값, 작업 종류, 안내 문구와 사진. */
  page: text('page', { mode: 'json' }).$type<Omit<SiteContent, 'company'>>().notNull(),
  createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
  updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
})

/** 현장 기록. */
export const works = sqliteTable(
  'works',
  {
    id: text('id').primaryKey(),
    title: text('title').notNull(),
    area: text('area').notNull(),
    space: text('space').notNull(),
    kind: text('kind').notNull(),
    /** { diameter, thickness, count }. 자르기만 한 작업이면 비어 있다. */
    hole: text('hole', { mode: 'json' }).$type<WorkInput['hole']>(),
    cut: text('cut').notNull(),
    days: integer('days').notNull(),
    summary: text('summary').notNull(),
    photos: text('photos', { mode: 'json' }).$type<WorkInput['photos']>().notNull(),
    published: integer('published', { mode: 'boolean' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
    deletedAt: integer('deleted_at', { mode: 'timestamp_ms' }),
  },
  (t) => [
    index('works_public_idx').on(t.published, t.deletedAt, t.createdAt),
    index('works_created_idx').on(t.deletedAt, t.createdAt),
  ],
)

/** 견적 문의. 개인정보라서 지울 때는 사진과 함께 완전히 지운다. */
export const inquiries = sqliteTable(
  'inquiries',
  {
    id: text('id').primaryKey(),
    /** 문의한 순간의 작업 종류 이름. 나중에 이름을 고쳐도 문의는 그대로 남는다. */
    works: text('works', { mode: 'json' }).$type<string[]>().notNull(),
    /** 손님이 맞춰 본 구멍. 비어 있으면 크기를 모르거나 자르기만 하는 작업이다. */
    holes: text('holes', { mode: 'json' }).$type<HoleSpec[]>().notNull(),
    cut: text('cut').notNull(),
    surface: text('surface').notNull(),
    area: text('area').notNull(),
    note: text('note').notNull(),
    /** YYYY-MM-DD. 비어 있으면 아직 정하지 않은 것이다. */
    wantedDate: text('wanted_date'),
    phone: text('phone').notNull(),
    photos: text('photos', { mode: 'json' }).$type<ImageAsset[]>().notNull(),
    status: text('status').$type<InquiryStatus>().notNull(),
    consentedAt: integer('consented_at', { mode: 'timestamp_ms' }).notNull(),
    createdAt: integer('created_at', { mode: 'timestamp_ms' }).notNull(),
    updatedAt: integer('updated_at', { mode: 'timestamp_ms' }).notNull(),
  },
  (t) => [
    index('inquiries_status_idx').on(t.status, t.createdAt),
    index('inquiries_created_idx').on(t.createdAt),
    index('inquiries_phone_idx').on(t.phone, t.createdAt),
  ],
)
