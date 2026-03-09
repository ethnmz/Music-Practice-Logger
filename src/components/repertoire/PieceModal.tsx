import { useState } from 'react'
import type { Piece, RepertoireColumn } from '../../types'

interface Props {
  piece?: Piece
  columns: RepertoireColumn[]
  onSave: (data: Omit<Piece, 'id' | 'createdAt'>) => void
  onClose: () => void
}

const FONT = "'Plus Jakarta Sans', system-ui, sans-serif"

export default function PieceModal({ piece, columns, onSave, onClose }: Props) {
  const [title, setTitle] = useState(piece?.title ?? '')
  const [composer, setComposer] = useState(piece?.composer ?? '')
  const [status, setStatus] = useState(piece?.status ?? columns[0]?.id ?? '')
  const [notes, setNotes] = useState(piece?.notes ?? '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSave({ title, composer, status, notes })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="relative w-full max-w-md rounded-2xl p-6 shadow-2xl"
        style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border-strong)' }}
        onClick={e => e.stopPropagation()}
      >
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text)', marginBottom: '1.5rem', fontFamily: FONT }}>
          {piece ? 'Edit Piece' : 'Add Piece'}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="section-label">Title *</label>
            <input
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              placeholder="Sonata in C Major"
            />
          </div>
          <div>
            <label className="section-label">Composer</label>
            <input
              value={composer}
              onChange={e => setComposer(e.target.value)}
              placeholder="Mozart"
            />
          </div>
          <div>
            <label className="section-label">Status</label>
            <select value={status} onChange={e => setStatus(e.target.value)}>
              {columns.map(col => (
                <option key={col.id} value={col.id}>{col.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="section-label">Notes</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={3}
              style={{ resize: 'none' }}
            />
          </div>
          <div className="flex gap-3 mt-2">
            <button
              type="submit"
              className="flex-1 py-2 rounded-xl font-semibold interactive"
              style={{ backgroundColor: 'var(--accent)', color: '#fff', fontFamily: FONT }}
            >
              {piece ? 'Save Changes' : 'Add Piece'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2 rounded-xl font-semibold interactive"
              style={{ backgroundColor: 'var(--surface-2)', color: 'var(--text-2)', fontFamily: FONT }}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
