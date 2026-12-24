import { cva } from 'class-variance-authority'

/** 링크와 버튼이 함께 쓰는 단추. 화살표를 넣으면 그 자리에 구멍이 뚫린다(`plate`, globals.css). */
export const plateButton = cva('plate', {
  variants: {
    tone: {
      ink: '[--tone:var(--ink)] text-paper',
      soft: '[--tone:var(--wall-soft)] text-ink',
    },
  },
  defaultVariants: { tone: 'ink' },
})
