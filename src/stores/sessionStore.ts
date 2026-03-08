import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Session } from '../types'
import { nanoid } from '../lib/nanoid'

interface SessionStore {
  sessions: Session[]
  addSession: (session: Omit<Session, 'id' | 'createdAt'>) => Session
  updateSession: (id: string, updates: Partial<Session>) => void
  deleteSession: (id: string) => void
}

export const useSessionStore = create<SessionStore>()(
  persist(
    (set, get) => ({
      sessions: [],
      addSession: (data) => {
        const session: Session = {
          ...data,
          id: nanoid(),
          createdAt: new Date().toISOString(),
        }
        set({ sessions: [...get().sessions, session] })
        return session
      },
      updateSession: (id, updates) => {
        set({
          sessions: get().sessions.map(s => s.id === id ? { ...s, ...updates } : s),
        })
      },
      deleteSession: (id) => {
        set({ sessions: get().sessions.filter(s => s.id !== id) })
      },
    }),
    { name: 'musiclog_sessions' }
  )
)
