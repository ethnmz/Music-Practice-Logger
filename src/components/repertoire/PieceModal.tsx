import { useState } from 'react'
import type { Piece, RepertoireColumn } from '../../types'

interface Props {
  piece?: Piece
  columns: RepertoireColumn[]
  onSave: (data: Omit<Piece, 'id' | 'createdAt'>) => void
  onClose: () => void
}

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
      <div className="relative w-full max-w-md bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-2xl" onClick={e => e.stopPropagation()}>
        <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white mb-6">
          {piece ? 'Edit Piece' : 'Add Piece'}
        </h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Title *</label>
            <input
              required
              value={title}
              onChange={e => setTitle(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Sonata in C Major"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Composer</label>
            <input
              value={composer}
              onChange={e => setComposer(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              placeholder="Mozart"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Status</label>
            <select
              value={status}
              onChange={e => setStatus(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              {columns.map(col => (
                <option key={col.id} value={col.id}>{col.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Notes</label>
            <textarea
              value={notes}
              onChange={e => setNotes(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
            />
          </div>
          <div className="flex gap-3 mt-2">
            <button type="submit" className="flex-1 py-2 rounded-xl font-semibold text-white" style={{ backgroundColor: 'var(--accent)' }}>
              {piece ? 'Save Changes' : 'Add Piece'}
            </button>
            <button type="button" onClick={onClose} className="flex-1 py-2 rounded-xl font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
