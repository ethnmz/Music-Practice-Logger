import { useNavigate } from 'react-router-dom'
import { useSessionStore } from '../../stores/sessionStore'
import { format, parseISO } from 'date-fns'
import type { Piece } from '../../types'

interface Props {
  piece: Piece
  onEdit: () => void
  onDelete: () => void
}

export default function PieceCard({ piece, onEdit, onDelete }: Props) {
  const navigate = useNavigate()
  const { sessions } = useSessionStore()

  const pieceSessions = sessions.filter(s => s.pieceIds.includes(piece.id))
  const totalMinutes = pieceSessions.reduce((sum, s) => sum + s.durationMinutes, 0)
  const lastSession = pieceSessions.sort((a, b) => b.date.localeCompare(a.date))[0]

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '12px', padding: '1rem', boxShadow: '0 1px 3px rgba(0,0,0,0.06)' }} className="hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm truncate" style={{ color: 'var(--text)' }}>{piece.title}</h3>
          {piece.composer && <p className="text-xs truncate" style={{ color: 'var(--text-2)' }}>{piece.composer}</p>}
        </div>
        <div className="flex gap-1 ml-2">
          <button onClick={onEdit} className="text-xs p-1" style={{ color: 'var(--text-3)' }} title="Edit">✏️</button>
          <button onClick={onDelete} className="text-xs p-1 hover:text-red-500" style={{ color: 'var(--text-3)' }} title="Delete">🗑️</button>
        </div>
      </div>
      {totalMinutes > 0 && (
        <p className="text-xs" style={{ color: 'var(--text-3)' }}>
          {(totalMinutes / 60).toFixed(1)} hrs total
          {lastSession && ` · last ${format(parseISO(lastSession.date), 'MMM d')}`}
        </p>
      )}
      <button
        onClick={() => navigate(`/log?piece=${piece.id}`)}
        className="mt-3 w-full text-xs py-1.5 rounded-lg font-medium transition-colors text-white opacity-80 hover:opacity-100"
        style={{ backgroundColor: 'var(--accent)' }}
      >
        + Log session
      </button>
    </div>
  )
}
