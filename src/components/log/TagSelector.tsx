import { useTagStore } from '../../stores/tagStore'

interface TagSelectorProps {
  selected: string[]
  onChange: (ids: string[]) => void
}

export default function TagSelector({ selected, onChange }: TagSelectorProps) {
  const { tags } = useTagStore()

  const toggle = (id: string) => {
    onChange(selected.includes(id) ? selected.filter(t => t !== id) : [...selected, id])
  }

  return (
    <div className="flex flex-wrap gap-2">
      {tags.map(tag => {
        const active = selected.includes(tag.id)
        return (
          <button
            key={tag.id}
            type="button"
            onClick={() => toggle(tag.id)}
            className="text-sm font-medium transition-all"
            style={{
              padding: '0.35rem 0.85rem',
              borderRadius: '999px',
              fontWeight: 600,
              fontSize: '0.75rem',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              color: active ? tag.color : 'var(--text-2)',
              backgroundColor: active ? tag.color + '1a' : 'var(--surface-2)',
              border: `1px solid ${active ? tag.color + '55' : 'var(--border)'}`,
              transform: active ? 'scale(1.04)' : 'scale(1)',
            }}
          >
            {tag.label}
          </button>
        )
      })}
    </div>
  )
}
