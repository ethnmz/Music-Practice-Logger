import KanbanBoard from '../components/repertoire/KanbanBoard'
import { usePieceStore } from '../stores/pieceStore'

export default function Repertoire() {
  const { pieces } = usePieceStore()
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold" style={{ color: 'var(--text)' }}>Repertoire</h1>
        <p style={{ color: 'var(--text-2)' }}>{pieces.length} pieces</p>
      </div>
      <KanbanBoard />
    </div>
  )
}
