import KanbanBoard from '../components/repertoire/KanbanBoard'
import { usePieceStore } from '../stores/pieceStore'

export default function Repertoire() {
  const { pieces } = usePieceStore()
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.1, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>Repertoire</h1>
        <p style={{ color: 'var(--text-2)' }}>{pieces.length} pieces</p>
      </div>
      <KanbanBoard />
    </div>
  )
}
