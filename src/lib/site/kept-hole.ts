import { z } from 'zod'
import { holeSchema } from './index'

/** 맞춰 보던 크기를 이 탭에만 남긴다. 저장을 막은 브라우저나 미리보기 창에서도 고르기는 되게 오류를 삼킨다. */
const KEY = 'site:hole'
const keptSchema = z.object({
  holes: z.array(holeSchema).max(8),
  active: z.number().int().min(0),
  works: z.array(z.string()).max(8),
})
export type KeptHole = z.infer<typeof keptSchema>

export function keepHole(kept: KeptHole) {
  try {
    if (kept.holes.length || kept.works.length) sessionStorage.setItem(KEY, JSON.stringify(kept))
    else sessionStorage.removeItem(KEY)
  } catch {
    // 새로고침하면 다시 골라야 할 뿐이다.
  }
}

export function keptHole(): KeptHole | null {
  try {
    return keptSchema.safeParse(JSON.parse(sessionStorage.getItem(KEY) ?? 'null')).data ?? null
  } catch {
    return null
  }
}
