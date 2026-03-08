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
            className={`px-3 py-1 rounded-full text-sm font-medium border-2 transition-all ${
              active ? 'text-white border-transparent' : 'text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 bg-transparent hover:border-gray-400'
            }`}
            style={active ? { backgroundColor: tag.color, borderColor: tag.color } : {}}
          >
            {tag.label}
          </button>
        )
      })}
    </div>
  )
}
