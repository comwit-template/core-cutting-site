import type { HoleSpec } from '@/lib/site'

export type HoleState = {
  /** 손님이 맞춘 크기들. 아직 손대지 않았으면 비어 있고, 화면은 견본 크기를 보여 준다. */
  holes: HoleSpec[]
  /** 지금 벽에 보이는 구멍. */
  active: number
  /** 문의에서 고른 작업 종류의 이름. */
  works: string[]
}
export type HoleActions = {
  /** 지금 구멍을 바꾼다. 처음 바꾸는 순간부터 문의에 담긴다. */
  change(hole: HoleSpec): void
  /** 지금과 같은 크기를 하나 더 만들고 그쪽을 고친다. */
  add(hole: HoleSpec): void
  remove(index: number): void
  select(index: number): void
  /** 크기를 모른다고 할 때 비운다. */
  clear(): void
  toggleWork(title: string): void
  /** 다른 화면에서 이 작업과 크기를 들고 문의로 간다. */
  ask(work: string | null, hole?: HoleSpec | null): void
  /** 문의를 보낸 뒤 모두 비운다. */
  reset(): void
  /** 이 탭에서 고르던 것을 새로고침한 뒤에도 이어 간다. */
  restore(): void
}
