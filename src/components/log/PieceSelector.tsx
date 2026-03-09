import { usePieceStore } from '../../stores/pieceStore'

interface PieceSelectorProps {
  selected: string[]
  onChange: (ids: string[]) => void
}

export default function PieceSelector({ selected, onChange }: PieceSelectorProps) {
  const { pieces } = usePieceStore()

  if (pieces.length === 0) {
    return (
      <p style={{ color: 'var(--text-3)', fontSize: '0.85rem', fontStyle: 'italic' }}>
        No pieces in repertoire yet.
      </p>
    )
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
            className="text-sm font-medium transition-all"
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              fontSize: '0.82rem',
              color: active ? '#fff' : 'var(--text-2)',
              backgroundColor: active ? 'var(--accent)' : 'var(--surface-2)',
              border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
              boxShadow: active ? '0 0 8px var(--accent-glow)' : 'none',
              transform: active ? 'scale(1.04)' : 'scale(1)',
            }}
          >
            {piece.title}
          </button>
        )
      })}
    </div>
  )
}
