interface EnergyRatingProps {
  value: number
  onChange: (v: number) => void
}

const RATINGS = [
  { value: 1, emoji: '😴', label: 'Low' },
  { value: 2, emoji: '😐', label: 'Below avg' },
  { value: 3, emoji: '🙂', label: 'Average' },
  { value: 4, emoji: '😊', label: 'Good' },
  { value: 5, emoji: '🔥', label: 'On fire' },
]

export default function EnergyRating({ value, onChange }: EnergyRatingProps) {
  return (
    <div className="flex gap-2">
      {RATINGS.map(r => {
        const active = value === r.value
        return (
          <button
            key={r.value}
            type="button"
            onClick={() => onChange(r.value)}
            title={r.label}
            className="flex flex-col items-center gap-1.5 flex-1 rounded-xl transition-all"
            style={{
              padding: '0.75rem 0.5rem',
              background: active ? 'var(--accent)' : 'var(--surface-2)',
              border: `1px solid ${active ? 'var(--accent)' : 'var(--border-strong)'}`,
              transform: active ? 'scale(1.04)' : 'scale(1)',
            }}
          >
            <span style={{ fontSize: '1.4rem', opacity: active ? 1 : 0.7 }}>{r.emoji}</span>
            <span
              style={{
                fontSize: '0.6rem',
                fontWeight: 600,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                color: active ? '#fff' : 'var(--text-3)',
              }}
            >
              {r.label}
            </span>
          </button>
        )
      })}
    </div>
  )
}
