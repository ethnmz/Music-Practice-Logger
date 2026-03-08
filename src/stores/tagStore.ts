import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { FocusTag } from '../types'
import { DEFAULT_TAGS } from '../types'
import { nanoid } from '../lib/nanoid'

interface TagStore {
  tags: FocusTag[]
  addTag: (label: string, color: string) => void
  updateTag: (id: string, updates: Partial<FocusTag>) => void
  deleteTag: (id: string) => void
}

export const useTagStore = create<TagStore>()(
  persist(
    (set, get) => ({
      tags: DEFAULT_TAGS,
      addTag: (label, color) => {
        set({ tags: [...get().tags, { id: nanoid(), label, color }] })
      },
      updateTag: (id, updates) => {
        set({ tags: get().tags.map(t => t.id === id ? { ...t, ...updates } : t) })
      },
      deleteTag: (id) => {
        set({ tags: get().tags.filter(t => t.id !== id) })
      },
    }),
    { name: 'musiclog_tags' }
  )
)
