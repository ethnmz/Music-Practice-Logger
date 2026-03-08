import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Piece, RepertoireColumn } from '../types'
import { DEFAULT_COLUMNS } from '../types'
import { nanoid } from '../lib/nanoid'

interface PieceStore {
  pieces: Piece[]
  columns: RepertoireColumn[]
  addPiece: (piece: Omit<Piece, 'id' | 'createdAt'>) => void
  updatePiece: (id: string, updates: Partial<Piece>) => void
  deletePiece: (id: string) => void
  addColumn: (label: string) => void
  updateColumn: (id: string, label: string) => void
  deleteColumn: (id: string) => void
  reorderColumns: (columns: RepertoireColumn[]) => void
}

export const usePieceStore = create<PieceStore>()(
  persist(
    (set, get) => ({
      pieces: [],
      columns: DEFAULT_COLUMNS,
      addPiece: (data) => {
        const piece: Piece = { ...data, id: nanoid(), createdAt: new Date().toISOString() }
        set({ pieces: [...get().pieces, piece] })
      },
      updatePiece: (id, updates) => {
        set({ pieces: get().pieces.map(p => p.id === id ? { ...p, ...updates } : p) })
      },
      deletePiece: (id) => {
        set({ pieces: get().pieces.filter(p => p.id !== id) })
      },
      addColumn: (label) => {
        const cols = get().columns
        const col: RepertoireColumn = { id: nanoid(), label, order: cols.length }
        set({ columns: [...cols, col] })
      },
      updateColumn: (id, label) => {
        set({ columns: get().columns.map(c => c.id === id ? { ...c, label } : c) })
      },
      deleteColumn: (id) => {
        set({ columns: get().columns.filter(c => c.id !== id) })
      },
      reorderColumns: (columns) => set({ columns }),
    }),
    { name: 'musiclog_pieces' }
  )
)
