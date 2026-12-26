'use client'

import { useState, type FormEvent } from 'react'
import { Button } from '@/lib/components/ui/button'
import { Checkbox } from '@/lib/components/ui/checkbox'
import { Input } from '@/lib/components/ui/input'
import { DatePicker } from '@/lib/components/ui/date-picker'
import { TextField } from '@/lib/components/ui/text-field'
import { kstToday } from '@/lib/kst'
import { formatPhone, inquirySchema, siteCopy } from '@/lib/site'
import { sampleSite } from '@/lib/site-mode'
import { cn } from '@/lib/utils'
import {
  CountStepper,
  HolePresets,
  HoleRuler,
  HoleStage,
  plateButton,
  ThicknessPicker,
  useContent,
  useHole,
} from '@/services/app/_components'
import { useInquiry } from '@/services/app/state/inquiry'
import { Choices, choice } from './choices'
import { FieldGroup } from './field-group'
import { HoleList } from './hole-list'
import { PhotoPicker, type PickedPhoto } from './photo-picker'
import styles from './contact.module.css'

const { form, consent, hole: words } = siteCopy
/** 화면에 나오는 순서. 잘못 적은 첫 칸으로 옮겨 줄 때 쓴다. */
const ORDER = ['works', 'holes', 'cut', 'surface', 'area', 'wantedDate', 'note', 'phone', 'agreed'] as const
type Field = (typeof ORDER)[number]

const inputLook = 'h-14 rounded-[2px] border-[1.5px] border-ink/25 bg-white px-4 text-[18px]'
/** 이름과 오류는 단추 묶음(FieldGroup)과 같은 크기로 맞춘다. */
const field = 'gap-3! [&_label]:text-[18px] [&_label]:font-bold [&_p]:text-[15px] [&_p]:font-semibold'

type SizeProps = { sizeUnknown: boolean; setSizeUnknown(value: boolean): void }

export function ContactForm({ sizeUnknown, setSizeUnknown }: SizeProps) {
  const { services, hole } = useContent()
  const { tool, holes, current, isPicked, works, actions } = useHole()
  const chosen = services.filter((service) => works.includes(service.title))
  // 뚫는 작업이면 크기를 맞춰 보게 하고, 자르는 작업이면 치수를 묻는다.
  const drills = chosen.some((service) => service.diameter !== null)
  const cuts = chosen.some((service) => service.diameter === null)
  const [cut, setCut] = useState('')
  const [surface, setSurface] = useState('')
  const [area, setArea] = useState('')
  const [note, setNote] = useState('')
  const [wantedDate, setWantedDate] = useState('')
  const [dateUnknown, setDateUnknown] = useState(false)
  const [phone, setPhone] = useState('')
  const [agreed, setAgreed] = useState(false)
  const [photos, setPhotos] = useState<PickedPhoto[]>([])
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const inquiry = useInquiry((state) => ({
    isSending: state.isSending,
    error: state.error,
    actions: state.actions,
  }))
  const clear = (name: Field) => setErrors((current) => ({ ...current, [name]: undefined }))

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const parsed = inquirySchema.safeParse({
      works: chosen.map((service) => service.title),
      holes: drills && !sizeUnknown ? holes : [],
      cut: cuts ? cut : '',
      surface,
      area,
      wantedDate: dateUnknown ? null : wantedDate,
      note,
      phone,
      agreed,
    })
    const next: typeof errors = {}
    if (drills && !sizeUnknown && !isPicked)
      next.holes = `구멍 지름을 선택하거나 “${words.unknown}”를 눌러 주세요.`
    if (!parsed.success)
      for (const issue of parsed.error.issues) next[issue.path[0] as Field] ??= issue.message
    setErrors(next)
    if (parsed.success && !next.holes) {
      await inquiry.actions.send(
        parsed.data,
        photos.map((photo) => photo.file),
      )
      return
    }
    const first = ORDER.find((name) => next[name])
    const target = document.getElementById(`field-${first}`)
    target?.scrollIntoView({ block: 'center' })
    target?.querySelector<HTMLElement>('input, button')?.focus({ preventScroll: true })
  }

  return (
    <form noValidate onSubmit={submit} className="grid max-w-[820px] gap-10">
      <div className={cn('grid gap-2 text-[16px] font-semibold', !sampleSite && 'min-[1001px]:hidden')}>
        <p className="min-[1001px]:hidden">{hole.note}</p>
        {sampleSite ? <p>미리보기에서는 문의 내용과 사진을 업체에 전송하지 않습니다.</p> : null}
      </div>
      <FieldGroup name="works" label={form.works.label} hint={form.works.hint} error={errors.works}>
        <Choices
          options={services.map((service) => service.title)}
          value={works}
          onChange={(title) => {
            actions.toggleWork(title)
            clear('works')
          }}
        />
      </FieldGroup>

      {drills ? (
        <FieldGroup
          name="holes"
          label={form.holes.label}
          hint="용도별 지름은 참고용입니다. 배관과 보온재 두께에 따라 달라질 수 있습니다."
          error={isPicked || sizeUnknown ? undefined : errors.holes}
        >
          {sizeUnknown ? null : (
            <>
              <div className={styles.strip}>
                <HoleStage
                  hole={current}
                  tool={tool}
                  reference={tool.references.find((item) => item.shown)}
                  onDiameter={(diameter) => actions.change({ ...current, diameter })}
                />
              </div>
              <HoleRuler />
              <HolePresets className="flex-wrap" />
              <div className={styles.options}>
                <div>
                  <p>{words.thickness} (mm)</p>
                  <ThicknessPicker />
                </div>
                <div>
                  <p>{words.count}</p>
                  <CountStepper />
                </div>
              </div>
              <HoleList />
            </>
          )}
          <Button
            variant="plain"
            size="none"
            aria-pressed={sizeUnknown}
            className={cn(choice, 'mt-4')}
            onClick={() => {
              setSizeUnknown(!sizeUnknown)
              clear('holes')
            }}
          >
            {words.unknown}
          </Button>
        </FieldGroup>
      ) : null}

      {cuts ? (
      <div id="field-cut">
        <TextField label={form.cut.label} error={errors.cut} className={field} helperText={form.cut.hint}>
          <Input
            className={inputLook}
            value={cut}
            placeholder={form.cut.placeholder}
            onChange={(event) => {
              setCut(event.target.value)
              clear('cut')
            }}
          />
        </TextField>
      </div>
      ) : null}

      <FieldGroup name="surface" label={form.surface.label} error={errors.surface}>
        <Choices
          options={form.surface.options}
          value={surface}
          onChange={(value) => {
            setSurface(value)
            clear('surface')
          }}
        />
      </FieldGroup>

      <div id="field-area">
        <TextField label={form.area.label} error={errors.area} className={field}>
          <Input
            className={inputLook}
            value={area}
            placeholder={form.area.placeholder}
            onChange={(event) => {
              setArea(event.target.value)
              clear('area')
            }}
          />
        </TextField>
      </div>

      <FieldGroup name="wantedDate" label={form.date.label} error={errors.wantedDate}>
        <div className="flex flex-wrap gap-2">
          <DatePicker
            className={cn(inputLook, 'w-[230px] font-bold')}
            value={dateUnknown ? '' : wantedDate}
            min={kstToday()}
            triggerProps={{ 'aria-label': form.date.label }}
            onChange={(value) => {
              setWantedDate(value)
              setDateUnknown(false)
              clear('wantedDate')
            }}
          />
          <Button
            variant="plain"
            size="none"
            aria-pressed={dateUnknown}
            className={cn(choice, 'min-h-14')}
            onClick={() => {
              setDateUnknown(!dateUnknown)
              clear('wantedDate')
            }}
          >
            {form.date.unknown}
          </Button>
        </div>
      </FieldGroup>

      <FieldGroup name="photos" label={form.photos.label} hint={form.photos.hint}>
        <PhotoPicker photos={photos} onChange={setPhotos} />
      </FieldGroup>

      <div id="field-note">
        <TextField label={form.note.label} error={errors.note} className={field}>
          <Input
            className={inputLook}
            value={note}
            placeholder={form.note.placeholder}
            onChange={(event) => {
              setNote(event.target.value)
              clear('note')
            }}
          />
        </TextField>
      </div>

      <div id="field-phone">
        <TextField
          label={form.phone.label}
          helperText={sampleSite ? '미리보기에는 010-0000-0000을 사용할 수 있습니다.' : undefined}
          error={errors.phone}
          className={field}
        >
          <Input
            type="tel"
            className={inputLook}
            value={phone}
            placeholder={form.phone.placeholder}
            autoComplete="tel"
            onChange={(event) => {
              setPhone(formatPhone(event.target.value))
              clear('phone')
            }}
          />
        </TextField>
      </div>

      <div id="field-agreed" className="border-t border-ink/25 pt-6">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-[18px] font-bold">
          <Checkbox
            checked={agreed}
            onCheckedChange={(value) => {
              setAgreed(value)
              clear('agreed')
            }}
            className="size-6 rounded-[2px] border-ink/50 bg-white"
          />
          {consent.label}
        </label>
        {errors.agreed ? (
          <p role="alert" className="mt-1 text-[15px] font-semibold text-destructive-strong">
            {errors.agreed}
          </p>
        ) : null}
        <dl className="mt-3 grid gap-1 text-[15px] leading-relaxed text-ink/75">
          {consent.rows.map(([label, value]) => (
            <div key={label} className="flex gap-3">
              <dt className="w-[5.6em] shrink-0 font-bold">{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-2 text-[15px] text-ink/75">{consent.note}</p>
      </div>

      <div>
        {inquiry.error ? (
          <p role="alert" className="mb-3 text-[16px] font-bold text-destructive-strong">
            {inquiry.error}
          </p>
        ) : null}
        {sampleSite ? (
          <p className="mb-3 text-[16px] font-semibold">
            문의는 접수되지 않습니다. 입력한 내용은 이 브라우저에만 남습니다.
          </p>
        ) : null}
        <Button
          type="submit"
          variant="plain"
          size="none"
          disabled={inquiry.isSending}
          className={cn(plateButton(), 'h-16 w-full justify-center text-[20px]')}
        >
          {sampleSite
            ? inquiry.isSending ? '준비 중…' : '문의 내용 미리보기'
            : inquiry.isSending ? '보내는 중…' : '견적 문의 보내기'}
        </Button>
      </div>
    </form>
  )
}
