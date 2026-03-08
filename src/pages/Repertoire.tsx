import KanbanBoard from '../components/repertoire/KanbanBoard'
import { usePieceStore } from '../stores/pieceStore'

export default function Repertoire() {
  const { pieces } = usePieceStore()
  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">Repertoire</h1>
        <p className="text-gray-500 dark:text-gray-400">{pieces.length} pieces</p>
      </div>
      <KanbanBoard />
    </div>
  )
}
