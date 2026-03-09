import { useNavigate } from 'react-router-dom'
import { useSessionStore } from '../../stores/sessionStore'
import { useTagStore } from '../../stores/tagStore'
import { usePieceStore } from '../../stores/pieceStore'
import { format, parseISO } from 'date-fns'
import type { Session } from '../../types'

const ENERGY_EMOJIS = ['', '😴', '😐', '🙂', '😊', '🔥']
const ENERGY_LABELS = ['', 'Low energy', 'Below average', 'Average', 'Good', 'On fire']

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
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      onClick={onClose}
      style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
    >
      <div
        className="relative w-full max-w-lg rounded-2xl p-6 shadow-2xl"
        onClick={e => e.stopPropagation()}
        style={{ backgroundColor: 'var(--surface)', border: '1px solid var(--border-strong)' }}
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-5">
          <div>
            <h2
              style={{ fontSize: '1.4rem', fontWeight: 700, color: 'var(--text)', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
            >
              {format(parseISO(session.date), 'MMMM d, yyyy')}
            </h2>
            <p style={{ color: 'var(--text-2)', fontSize: '0.85rem', marginTop: '0.2rem' }}>
              {session.durationMinutes} min · {ENERGY_EMOJIS[session.energyRating]} {ENERGY_LABELS[session.energyRating]}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ color: 'var(--text-3)', fontSize: '1.5rem', lineHeight: 1, padding: '0.25rem' }}
          >
            ×
          </button>
        </div>

        {/* Tags */}
        {sessionTags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {sessionTags.map(t => (
              <span
                key={t.id}
                style={{
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.05em',
                  textTransform: 'uppercase',
                  padding: '0.25rem 0.7rem',
                  borderRadius: '999px',
                  color: t.color,
                  backgroundColor: t.color + '1a',
                  border: `1px solid ${t.color}33`,
                }}
              >
                {t.label}
              </span>
            ))}
          </div>
        )}

        {/* Pieces */}
        {sessionPieces.length > 0 && (
          <div className="mb-4">
            <div className="section-label">Pieces</div>
            <p style={{ color: 'var(--text)', fontSize: '0.9rem' }}>
              {sessionPieces.map(p => p.title).join(', ')}
            </p>
          </div>
        )}

        {/* Notes */}
        {session.notes && (
          <div className="mb-6">
            <div className="section-label">Notes</div>
            <p style={{ color: 'var(--text-2)', fontSize: '0.875rem', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
              {session.notes}
            </p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          <button
            onClick={() => { navigate(`/log/${session.id}`); onClose() }}
            className="flex-1 py-2.5 rounded-xl font-medium text-sm transition-opacity hover:opacity-85"
            style={{ backgroundColor: 'var(--accent)', color: '#fff', boxShadow: '0 2px 8px var(--accent-glow)' }}
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            className="flex-1 py-2.5 rounded-xl font-medium text-sm transition-colors"
            style={{
              color: '#ef4444',
              backgroundColor: 'rgba(239,68,68,0.08)',
              border: '1px solid rgba(239,68,68,0.15)',
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
