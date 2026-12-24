'use client'

import { Button } from '@/lib/components/ui/button'

export const choice =
  'min-h-12 rounded-[2px] bg-white px-[1em] text-[17px] font-semibold shadow-[inset_0_0_0_1.5px_#1f252840] hover:shadow-[inset_0_0_0_1.5px_var(--ink)] aria-pressed:bg-ink aria-pressed:text-paper aria-pressed:shadow-none'

/** 눌러서 고르는 큰 단추들. 여러 개를 고르는 칸이면 values 를 배열로 넘긴다. */
export function Choices({
  options,
  value,
  onChange,
}: {
  options: readonly string[]
  value: string | string[]
  onChange(value: string): void
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Button
          key={option}
          variant="plain"
          size="none"
          aria-pressed={Array.isArray(value) ? value.includes(option) : option === value}
          className={choice}
          onClick={() => onChange(option)}
        >
          {option}
        </Button>
      ))}
    </div>
  )
}
