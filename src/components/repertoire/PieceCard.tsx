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
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 dark:text-white text-sm truncate">{piece.title}</h3>
          {piece.composer && <p className="text-xs text-gray-500 dark:text-gray-400 truncate">{piece.composer}</p>}
        </div>
        <div className="flex gap-1 ml-2">
          <button onClick={onEdit} className="text-xs text-gray-400 hover:text-gray-600 p-1" title="Edit">✏️</button>
          <button onClick={onDelete} className="text-xs text-gray-400 hover:text-red-500 p-1" title="Delete">🗑️</button>
        </div>
      </div>
      {totalMinutes > 0 && (
        <p className="text-xs text-gray-400 dark:text-gray-500">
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
