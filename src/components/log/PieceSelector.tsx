import { usePieceStore } from '../../stores/pieceStore'

interface PieceSelectorProps {
  selected: string[]
  onChange: (ids: string[]) => void
}

export default function PieceSelector({ selected, onChange }: PieceSelectorProps) {
  const { pieces } = usePieceStore()

  if (pieces.length === 0) {
    return <p className="text-sm text-gray-400 italic">No pieces in repertoire yet.</p>
  }

  const toggle = (id: string) => {
    onChange(selected.includes(id) ? selected.filter(p => p !== id) : [...selected, id])
  }

  return (
    <div className="flex flex-wrap gap-2">
      {pieces.map(piece => {
        const active = selected.includes(piece.id)
        return (
          <button
            key={piece.id}
            type="button"
            onClick={() => toggle(piece.id)}
            className={`px-3 py-1 rounded-full text-sm font-medium border-2 transition-all ${
              active
                ? 'text-white border-transparent'
                : 'text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-gray-400'
            }`}
            style={active ? { backgroundColor: 'var(--accent)' } : {}}
          >
            {piece.title}
          </button>
        )
      })}
    </div>
  )
}
