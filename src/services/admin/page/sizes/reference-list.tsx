'use client'

import { Trash2Icon } from '@comwit/ui/icons'
import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import { Switch } from '@/lib/components/ui/switch'
import type { Reference } from '@/lib/site'
import { AdminSection, PhotoField } from '@/services/admin/_components'

const MAX = 6
export type ReferenceDraft = Omit<Reference, 'height'> & { height: string }

/** 구멍 옆에 놓는 그림. 실제 세로 길이를 적으면 구멍과 같은 비율로 보인다. */
export function ReferenceList({
  items,
  onChange,
}: {
  items: ReferenceDraft[]
  onChange(items: ReferenceDraft[]): void
}) {
  const replace = (id: string, change: Partial<ReferenceDraft>) =>
    onChange(items.map((item) => (item.id === id ? { ...item, ...change } : item)))
  return (
    <AdminSection
      title="크기를 견주는 그림"
      description="배경이 투명한 그림이 좋아요. 실제 세로 길이대로 구멍 옆에 놓여요."
      flush
    >
      <ul className="divide-y divide-border">
        {items.map((item) => {
          const name = item.name || '새 그림'
          return (
            <li key={item.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3 sm:px-6">
              <PhotoField
                label={name}
                image={item.image}
                className="w-24 shrink-0 [&_img]:object-contain [&_img]:p-1.5"
                onChange={(image) => replace(item.id, { image })}
              />
              <Input
                className="min-w-32 flex-1"
                aria-label={`${name} 이름`}
                value={item.name}
                maxLength={10}
                placeholder="이름"
                onChange={(event) => replace(item.id, { name: event.target.value })}
              />
              <label className="flex items-center gap-2 text-body-sm text-muted-foreground">
                세로
                <Input
                  className="w-20 text-right"
                  aria-label={`${name} 세로 길이 mm`}
                  value={item.height}
                  inputMode="numeric"
                  onChange={(event) => replace(item.id, { height: event.target.value })}
                />
                mm
              </label>
              <Switch
                aria-label={`${name} 보이기`}
                checked={item.shown}
                onCheckedChange={(shown) => replace(item.id, { shown })}
              />
              <Button
                variant="ghost"
                size="icon"
                aria-label={`${name} 지우기`}
                onClick={() => onChange(items.filter((other) => other.id !== item.id))}
              >
                <Trash2Icon />
              </Button>
            </li>
          )
        })}
      </ul>
      {items.length < MAX ? (
        <div className="border-t border-border p-4 sm:px-6">
          <PhotoField
            label="새 그림"
            image={null}
            className="w-24"
            onChange={(image) =>
              onChange([
                ...items,
                {
                  id: `ref-${crypto.randomUUID().slice(0, 8)}`,
                  name: '',
                  image,
                  height: '',
                  shown: true,
                },
              ])
            }
          />
        </div>
      ) : null}
    </AdminSection>
  )
}
