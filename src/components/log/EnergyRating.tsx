interface EnergyRatingProps {
  value: number
  onChange: (v: number) => void
}

const RATINGS = [
  { value: 1, emoji: '😴', label: 'Low energy' },
  { value: 2, emoji: '😐', label: 'Below average' },
  { value: 3, emoji: '🙂', label: 'Average' },
  { value: 4, emoji: '😊', label: 'Good' },
  { value: 5, emoji: '🔥', label: 'On fire!' },
]

export default function EnergyRating({ value, onChange }: EnergyRatingProps) {
  return (
    <div className="flex gap-3">
      {RATINGS.map(r => (
        <button
          key={r.value}
          type="button"
          onClick={() => onChange(r.value)}
          title={r.label}
          className={`text-2xl transition-transform hover:scale-125 ${
            value === r.value ? 'scale-125 opacity-100' : 'opacity-40'
          }`}
        >
          {r.emoji}
        </button>
      ))}
    </div>
  )
}
