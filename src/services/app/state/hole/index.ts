'use client'

export * from './types'

import { create } from '@comwit/state'
import { sizeActions } from './actions/size'
import { hole } from './model'
import type { HoleActions, HoleState } from './types'

export const useHoleState = create<HoleState, HoleActions>(hole, { actions: [sizeActions] })
