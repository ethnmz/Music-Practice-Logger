import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Badge } from '../types'

interface BadgeStore {
  badges: Badge[]
  unlockBadge: (id: string) => void
  hasBadge: (id: string) => boolean
}

export const useBadgeStore = create<BadgeStore>()(
  persist(
    (set, get) => ({
      badges: [],
      unlockBadge: (id) => {
        if (!get().hasBadge(id)) {
          set({ badges: [...get().badges, { id, unlockedAt: new Date().toISOString() }] })
        }
      },
      hasBadge: (id) => get().badges.some(b => b.id === id),
    }),
    { name: 'musiclog_badges' }
  )
)
