'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Textarea } from '@/lib/components/ui/textarea'
import { toast } from '@/lib/components/ui/toast'
import { TextField } from '@/lib/components/ui/text-field'
import { siteContentSchema, siteCopy, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection, PhotoField } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { ServiceList } from './service-list'

const COMPANY = [
  ['name', '업체 이름'],
  ['phone', '전화번호'],
  ['area', '다니는 지역'],
  ['email', '이메일'],
  ['owner', '대표'],
  ['businessNumber', '사업자등록번호'],
  ['address', '주소'],
] as const

export function SiteForm({ content }: { content: SiteContent }) {
  const [draft, setDraft] = useState(content)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const { company, hero, check, contact } = draft

  /** 한 묶음에서 바뀐 칸만 갈아 끼운다. */
  function patch<K extends 'company' | 'hero' | 'check' | 'contact'>(
    key: K,
    change: Partial<SiteContent[K]>,
  ) {
    setDraft((current) => ({ ...current, [key]: { ...current[key], ...change } }))
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse({
      ...draft,
      check: { ...check, items: check.items.filter((item) => item.trim()) },
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (!parsed.success) toast.error(parsed.error.issues[0].message)
    else await site.actions.save(parsed.data)
  }

  const saveButton = (
    <Button type="submit" size="lg" disabled={site.isSaving}>
      {site.isSaving ? '저장 중…' : '저장'}
    </Button>
  )
  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminPageHeader title="업체 정보와 화면" action={saveButton} />

      <AdminSection title="첫 화면">
        <div className="grid gap-4 sm:grid-cols-2">
          {([0, 1] as const).map((index) => (
            <TextField key={index} label={index ? '큰 글씨 둘째 줄' : '큰 글씨 첫째 줄'} required>
              <Input
                value={hero.headline[index]}
                maxLength={14}
                onChange={(event) => {
                  const headline: [string, string] = [...hero.headline]
                  headline[index] = event.target.value
                  patch('hero', { headline })
                }}
              />
            </TextField>
          ))}
        </div>
        <TextField label="큰 글씨 아래 한 줄" required>
          <Input
            value={hero.body}
            maxLength={60}
            onChange={(event) => patch('hero', { body: event.target.value })}
          />
        </TextField>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-[220px_150px]">
          <PhotoField
            label="넓은 화면 사진"
            image={hero.image}
            onChange={(image) => patch('hero', { image })}
          />
          <PhotoField
            label="휴대폰 사진"
            image={hero.tall}
            onChange={(tall) => patch('hero', { tall })}
          />
        </div>
      </AdminSection>

      <AdminSection title="업체 정보">
        <div className="grid gap-4 sm:grid-cols-2">
          {COMPANY.map(([key, label]) => (
            <TextField
              key={key}
              label={label}
              required={key !== 'email'}
              className={key === 'address' ? 'sm:col-span-2' : undefined}
            >
              <Input
                value={company[key]}
                onChange={(event) => patch('company', { [key]: event.target.value })}
              />
            </TextField>
          ))}
        </div>
      </AdminSection>

      <AdminSection title={siteCopy.nav.services}>
        <ServiceList
          services={draft.services}
          onChange={(services) => setDraft((current) => ({ ...current, services }))}
        />
      </AdminSection>

      <AdminSection title="작업 전에 확인할 것" description="구조가 안전하다고 보장하는 말은 쓰지 않는 것이 좋아요.">
        <PhotoField
          label="확인할 것 사진"
          image={check.image}
          className="w-44"
          onChange={(image) => patch('check', { image })}
        />
        <TextField label="제목" required>
          <Input
            value={check.title}
            maxLength={30}
            onChange={(event) => patch('check', { title: event.target.value })}
          />
        </TextField>
        <TextField label="설명" required>
          <Textarea
            value={check.body}
            maxLength={160}
            onChange={(event) => patch('check', { body: event.target.value })}
          />
        </TextField>
        <TextField label="확인할 것" helperText="한 줄에 하나씩, 6개까지 적어 주세요." required>
          <Textarea
            rows={6}
            value={check.items.join('\n')}
            onChange={(event) => patch('check', { items: event.target.value.split('\n') })}
          />
        </TextField>
      </AdminSection>

      <AdminSection title="전화번호가 크게 나오는 띠">
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="번호 위" required>
            <Input
              value={contact.title}
              maxLength={20}
              onChange={(event) => patch('contact', { title: event.target.value })}
            />
          </TextField>
          <TextField label="번호 아래" required>
            <Input
              value={contact.body}
              maxLength={60}
              onChange={(event) => patch('contact', { body: event.target.value })}
            />
          </TextField>
        </div>
      </AdminSection>

      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
