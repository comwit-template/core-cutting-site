'use client'

import { useState, type FormEvent } from 'react'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/lib/components/ui/select'
import { Switch } from '@/lib/components/ui/switch'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { siteCopy, workSchema, type WorkInput, type WorkView } from '@/lib/site'
import { AdminSection, PhotoSteps } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { useAdminWork } from '@/services/admin/state/work'

const { kind: kindLabel, days } = siteCopy.work
const { diameter, thickness, count } = siteCopy.hole
const HOLE = [
  ['diameter', `${diameter} (mm)`],
  ['thickness', `${thickness} (mm)`],
  ['count', `${count} (개)`],
] as const
const digits = (value: string) => value.replace(/\D/g, '').slice(0, 4)

export function WorkForm({ work }: { work: WorkView | null }) {
  const [title, setTitle] = useState(work?.title ?? '')
  const [area, setArea] = useState(work?.area ?? '')
  const [space, setSpace] = useState(work?.space ?? '')
  const [kind, setKind] = useState(work?.kind ?? '')
  const [hole, setHole] = useState({
    diameter: work?.hole ? String(work.hole.diameter) : '',
    thickness: work?.hole ? String(work.hole.thickness) : '',
    count: work?.hole ? String(work.hole.count) : '',
  })
  const [cut, setCut] = useState(work?.cut ?? '')
  const [daysText, setDaysText] = useState(work ? String(work.days) : '')
  const [summary, setSummary] = useState(work?.summary ?? '')
  const [photos, setPhotos] = useState<WorkInput['photos']>(work?.photos ?? [])
  const [published, setPublished] = useState(work?.published ?? true)
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((s) => ({ content: s.content.load() }))
  const state = useAdminWork((s) => ({ isSaving: s.isSaving, actions: s.actions }))

  const titles = site.content.data?.services.map((service) => service.title) ?? []
  // 이름이 바뀐 작업의 기록도 적힌 이름을 잃지 않는다.
  const kinds = !kind || titles.includes(kind) ? titles : [kind, ...titles]

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = workSchema.safeParse({
      title,
      area,
      space,
      kind,
      // 셋 다 비우면 자르기만 한 작업이다.
      hole: Object.values(hole).some(Boolean)
        ? {
            diameter: Number(hole.diameter),
            thickness: Number(hole.thickness),
            count: Number(hole.count),
          }
        : null,
      cut,
      days: Number(daysText),
      summary,
      photos,
      published,
    })
    setError(parsed.success ? null : parsed.error.issues[0].message)
    if (parsed.success) await state.actions.save(work?.id ?? null, parsed.data)
  }

  return (
    <form noValidate onSubmit={submit} className="space-y-6">
      <AdminSection title="사진" description="첫 장이 전, 마지막 장이 후로 비교돼요.">
        <PhotoSteps steps={photos} max={8} onChange={setPhotos} />
      </AdminSection>
      <AdminSection
        title="작업 크기"
        description="구멍을 뚫었으면 세 칸을, 잘랐으면 자른 크기를 적어 주세요. 손님이 같은 크기로 문의할 수 있어요."
      >
        <div className="grid grid-cols-3 gap-4">
          {HOLE.map(([key, label]) => (
            <TextField key={key} label={label}>
              <Input
                value={hole[key]}
                inputMode="numeric"
                onChange={(event) =>
                  setHole((current) => ({ ...current, [key]: digits(event.target.value) }))
                }
              />
            </TextField>
          ))}
        </div>
        <TextField label="자른 크기">
          <Input
            value={cut}
            maxLength={40}
            placeholder={siteCopy.form.cut.placeholder}
            onChange={(event) => setCut(event.target.value)}
          />
        </TextField>
      </AdminSection>
      <AdminSection title="내용">
        <TextField label="제목" required>
          <Input value={title} maxLength={40} onChange={(event) => setTitle(event.target.value)} />
        </TextField>
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label="지역" required>
            <Input value={area} maxLength={20} onChange={(event) => setArea(event.target.value)} />
          </TextField>
          <TextField label="공간" required>
            <Input value={space} maxLength={12} onChange={(event) => setSpace(event.target.value)} />
          </TextField>
          <TextField label={kindLabel} required>
            <Select value={kind} onValueChange={setKind}>
              <SelectTrigger className="w-full" aria-label={kindLabel}>
                <SelectValue placeholder="골라 주세요" />
              </SelectTrigger>
              <SelectContent>
                {kinds.map((title) => (
                  <SelectItem key={title} value={title}>
                    {title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </TextField>
          <TextField label={`${days} (일)`} required>
            <Input
              value={daysText}
              inputMode="numeric"
              onChange={(event) => setDaysText(digits(event.target.value))}
            />
          </TextField>
        </div>
        <TextField label="설명" required>
          <Textarea
            value={summary}
            maxLength={300}
            onChange={(event) => setSummary(event.target.value)}
          />
        </TextField>
        <label className="flex items-center justify-between gap-4 border-t border-border pt-4 text-body-sm font-semibold">
          홈페이지에 공개
          <Switch checked={published} onCheckedChange={setPublished} />
        </label>
      </AdminSection>
      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-between">
        {work ? (
          <Button
            variant="ghost"
            className="text-destructive-strong"
            disabled={state.isSaving}
            onClick={() => state.actions.remove(work.id)}
          >
            지우기
          </Button>
        ) : null}
        <Button type="submit" size="lg" className="ml-auto" disabled={state.isSaving}>
          {state.isSaving ? '저장 중…' : work ? '저장' : '등록'}
        </Button>
      </div>
    </form>
  )
}
