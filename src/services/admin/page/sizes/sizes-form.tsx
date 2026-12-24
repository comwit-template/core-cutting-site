'use client'

import { useState, type FormEvent } from 'react'
import { PlusIcon, Trash2Icon } from '@comwit/ui/icons'
import { Alert } from '@/lib/components/ui/alert'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { TextField } from '@/lib/components/ui/text-field'
import { toast } from '@/lib/components/ui/toast'
import { siteContentSchema, type Reference, type SiteContent } from '@/lib/site'
import { AdminPageHeader, AdminSection } from '@/services/admin/_components'
import { useAdminSite } from '@/services/admin/state/site'
import { ReferenceList, type ReferenceDraft } from './reference-list'

const MAX_PRESETS = 12
const number = (text: string) => (text.trim() ? Number(text) : undefined)
const FIELDS = [
  ['min', '가장 작은 지름 (mm)'],
  ['max', '가장 큰 지름 (mm)'],
  ['diameter', '처음 보이는 지름 (mm)'],
  ['thickness', '처음 보이는 벽 두께 (mm)'],
  ['density', '콘크리트 무게 어림 (kg/㎥)'],
] as const

/** 첫 화면과 문의에서 손님이 고르는 크기와 어림값. 숫자는 적는 동안 글자로 두고 저장할 때 확인한다. */
export function SizesForm({ content }: { content: SiteContent }) {
  const { hole } = content
  const [numbers, setNumbers] = useState({
    min: String(hole.min),
    max: String(hole.max),
    diameter: String(hole.start.diameter),
    thickness: String(hole.start.thickness),
    density: String(hole.density),
  })
  const [note, setNote] = useState(hole.note)
  const [thicknesses, setThicknesses] = useState(hole.thicknesses.join(', '))
  const [presets, setPresets] = useState(() =>
    hole.presets.map(({ name, diameter }) => ({ name, diameter: String(diameter) })),
  )
  const [references, setReferences] = useState<ReferenceDraft[]>(() =>
    hole.references.map((item) => ({ ...item, height: String(item.height) })),
  )
  const [error, setError] = useState<string | null>(null)
  const site = useAdminSite((state) => ({ isSaving: state.isSaving, actions: state.actions }))
  const changePreset = (index: number, change: Partial<(typeof presets)[number]>) =>
    setPresets((current) => current.map((item, i) => (i === index ? { ...item, ...change } : item)))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = siteContentSchema.safeParse({
      ...content,
      hole: {
        min: number(numbers.min),
        max: number(numbers.max),
        start: {
          diameter: number(numbers.diameter),
          thickness: number(numbers.thickness),
          count: hole.start.count,
        },
        density: number(numbers.density),
        note,
        thicknesses: thicknesses
          .split(/[\s,]+/)
          .filter(Boolean)
          .map(Number),
        presets: presets.map(({ name, diameter }) => ({ name, diameter: number(diameter) })),
        references: references.map((item): Partial<Reference> => ({
          ...item,
          height: number(item.height),
        })),
      },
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
      <AdminPageHeader title="구멍 크기" action={saveButton} />
      <AdminSection title="줄자와 어림값">
        <div className="grid gap-4 sm:grid-cols-2">
          {FIELDS.map(([key, label]) => (
            <TextField key={key} label={label} required>
              <Input
                value={numbers[key]}
                inputMode="numeric"
                onChange={(event) =>
                  setNumbers((current) => ({ ...current, [key]: event.target.value }))
                }
              />
            </TextField>
          ))}
          <TextField label="고를 수 있는 벽 두께 (mm)" helperText="쉼표로 나눠 8개까지 적어 주세요." required>
            <Input
              value={thicknesses}
              inputMode="numeric"
              onChange={(event) => setThicknesses(event.target.value)}
            />
          </TextField>
          <TextField label="가격 안내 한 줄" className="sm:col-span-2" required>
            <Input value={note} maxLength={40} onChange={(event) => setNote(event.target.value)} />
          </TextField>
        </div>
      </AdminSection>
      <AdminSection title="자주 쓰는 크기" description="누르면 구멍이 그 지름으로 바뀌어요.">
        <ul className="grid gap-2 sm:grid-cols-2">
          {presets.map(({ name, diameter }, index) => (
            <li key={index} className="flex items-center gap-2">
              <Input
                aria-label={`${index + 1}번째 이름`}
                value={name}
                maxLength={10}
                placeholder="이름"
                onChange={(event) => changePreset(index, { name: event.target.value })}
              />
              <Input
                className="w-24 shrink-0 text-right"
                aria-label={`${name || `${index + 1}번째`} 지름 mm`}
                value={diameter}
                inputMode="numeric"
                onChange={(event) => changePreset(index, { diameter: event.target.value })}
              />
              <span className="text-body-sm text-muted-foreground">mm</span>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${name || `${index + 1}번째`} 지우기`}
                onClick={() => setPresets((current) => current.filter((_, i) => i !== index))}
              >
                <Trash2Icon />
              </Button>
            </li>
          ))}
        </ul>
        {presets.length < MAX_PRESETS ? (
          <Button
            variant="outline"
            onClick={() => setPresets((current) => [...current, { name: '', diameter: '' }])}
          >
            <PlusIcon />
            크기 추가
          </Button>
        ) : null}
      </AdminSection>
      <ReferenceList items={references} onChange={setReferences} />
      {error ? <Alert tone="destructive">{error}</Alert> : null}
      <div className="flex justify-end">{saveButton}</div>
    </form>
  )
}
