'use client'

import { Button } from '@/lib/components/ui/button'
import { Input } from '@/lib/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/lib/components/ui/select'
import { Textarea } from '@/lib/components/ui/textarea'
import { TextField } from '@/lib/components/ui/text-field'
import { shapes, siteCopy, type Service, type Shape } from '@/lib/site'
import { PhotoField } from '@/services/admin/_components'

const MAX = 6

export function ServiceList({
  services,
  onChange,
}: {
  services: Service[]
  onChange(services: Service[]): void
}) {
  const replace = (index: number, change: Partial<Service>) =>
    onChange(services.map((service, i) => (i === index ? { ...service, ...change } : service)))
  return (
    <>
      <div className="divide-y divide-border">
        {services.map((service, index) => (
          <div key={index} className="grid gap-4 py-6 first:pt-0 sm:grid-cols-[180px_1fr]">
            <PhotoField
              label={service.title || `${index + 1}번째 작업`}
              image={service.image}
              onChange={(image) => replace(index, { image })}
            />
            <div className="space-y-4">
              <TextField label="이름" required>
                <Input
                  value={service.title}
                  maxLength={16}
                  onChange={(event) => replace(index, { title: event.target.value })}
                />
              </TextField>
              <TextField label="설명" required>
                <Textarea
                  value={service.body}
                  maxLength={200}
                  onChange={(event) => replace(index, { body: event.target.value })}
                />
              </TextField>
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="벽에 난 모양" required>
                  <Select
                    value={service.shape}
                    onValueChange={(shape) => replace(index, { shape: shape as Shape })}
                  >
                    <SelectTrigger className="w-full" aria-label={`${service.title} 벽에 난 모양`}>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {shapes.map((shape) => (
                        <SelectItem key={shape} value={shape}>
                          {siteCopy.shapes[shape]}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TextField>
                <TextField
                  label="흔한 지름 (mm)"
                  helperText="비워 두면 자르는 작업으로 보고, 문의에서 지름 대신 자를 크기를 물어요."
                >
                  <Input
                    value={service.diameter ?? ''}
                    inputMode="numeric"
                    onChange={(event) => {
                      const digits = event.target.value.replace(/\D/g, '').slice(0, 4)
                      replace(index, { diameter: digits ? Number(digits) : null })
                    }}
                  />
                </TextField>
              </div>
              {services.length > 1 ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-destructive-strong"
                  onClick={() => onChange(services.filter((_, i) => i !== index))}
                >
                  이 작업 빼기
                </Button>
              ) : null}
            </div>
          </div>
        ))}
      </div>
      {services.length < MAX ? (
        <Button
          variant="outline"
          onClick={() =>
            onChange([
              ...services,
              { title: '', body: '', shape: 'round', diameter: null, image: services[0].image },
            ])
          }
        >
          작업 추가
        </Button>
      ) : null}
    </>
  )
}
