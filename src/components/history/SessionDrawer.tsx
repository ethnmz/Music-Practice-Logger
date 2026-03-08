import { useNavigate } from 'react-router-dom'
import { useSessionStore } from '../../stores/sessionStore'
import { useTagStore } from '../../stores/tagStore'
import { usePieceStore } from '../../stores/pieceStore'
import { format, parseISO } from 'date-fns'
import type { Session } from '../../types'

const ENERGY_EMOJIS = ['', '😴', '😐', '🙂', '😊', '🔥']

interface Props {
  session: Session
  onClose: () => void
}

export default function SessionDrawer({ session, onClose }: Props) {
  const navigate = useNavigate()
  const { deleteSession } = useSessionStore()
  const { tags } = useTagStore()
  const { pieces } = usePieceStore()

  const sessionTags = tags.filter(t => session.focusTags.includes(t.id))
  const sessionPieces = pieces.filter(p => session.pieceIds.includes(p.id))

  const handleDelete = () => {
    if (confirm('Delete this session?')) {
      deleteSession(session.id)
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/40" />
      <div
        className="relative w-full max-w-lg bg-white dark:bg-gray-900 rounded-2xl p-6 shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="font-display text-xl font-bold text-gray-900 dark:text-white">
              {format(parseISO(session.date), 'MMMM d, yyyy')}
            </h2>
            <p className="text-gray-500 dark:text-gray-400">{session.durationMinutes} minutes {ENERGY_EMOJIS[session.energyRating]}</p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-2xl leading-none">×</button>
        </div>
        {sessionTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {sessionTags.map(t => (
              <span key={t.id} className="px-3 py-1 rounded-full text-sm text-white" style={{ backgroundColor: t.color }}>{t.label}</span>
            ))}
          </div>
        )}
        {sessionPieces.length > 0 && (
          <div className="mb-4">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Pieces</p>
            <p className="text-gray-700 dark:text-gray-300">{sessionPieces.map(p => p.title).join(', ')}</p>
          </div>
        )}
        {session.notes && (
          <div className="mb-6">
            <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-1">Notes</p>
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{session.notes}</p>
          </div>
        )}
        <div className="flex gap-3">
          <button
            onClick={() => { navigate(`/log/${session.id}`); onClose() }}
            className="flex-1 py-2 rounded-xl font-semibold text-white"
            style={{ backgroundColor: 'var(--accent)' }}
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 py-2 rounded-xl font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
