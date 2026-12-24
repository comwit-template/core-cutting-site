import { model } from '@comwit/state'
import type { HoleState } from './types'

export const hole = model<HoleState>({ holes: [], active: 0, works: [] })
