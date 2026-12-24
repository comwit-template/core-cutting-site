import { action } from '@comwit/state'
import { HOLE_LIMIT, type HoleSpec } from '@/lib/site'
import { keepHole, keptHole } from '@/lib/site/kept-hole'
import { hole } from '../model'
import type { HoleActions, HoleState } from '../types'

export const sizeActions = action<HoleActions>(({ state }) => {
  class SizeActions {
    private model = state(hole)

    private set(change: Partial<HoleState>) {
      const { holes, active, works } = { ...this.model, ...change }
      this.model.holes = holes
      this.model.active = Math.min(active, Math.max(0, holes.length - 1))
      this.model.works = works
      keepHole({ holes, active: this.model.active, works })
    }

    change(spec: HoleSpec) {
      const { holes, active } = this.model
      this.set({ holes: holes.length ? holes.map((item, i) => (i === active ? spec : item)) : [spec] })
    }
    add(spec: HoleSpec) {
      const { holes } = this.model
      if (holes.length < HOLE_LIMIT) this.set({ holes: [...holes, spec], active: holes.length })
    }
    remove(index: number) {
      const { holes, active } = this.model
      this.set({
        holes: holes.filter((_, i) => i !== index),
        active: index < active ? active - 1 : active,
      })
    }
    select(index: number) {
      this.set({ active: index })
    }
    clear() {
      this.set({ holes: [], active: 0 })
    }
    toggleWork(title: string) {
      const { works } = this.model
      this.set({
        works: works.includes(title) ? works.filter((work) => work !== title) : [...works, title],
      })
    }
    ask(work: string | null, spec?: HoleSpec | null) {
      const { works } = this.model
      this.set({
        works: work && !works.includes(work) ? [...works, work] : works,
        ...(spec ? { holes: [spec], active: 0 } : {}),
      })
    }
    reset() {
      this.set({ holes: [], active: 0, works: [] })
    }
    restore() {
      const kept = keptHole()
      if (kept && !this.model.holes.length && !this.model.works.length) this.set(kept)
    }
  }
  return new SizeActions()
})
