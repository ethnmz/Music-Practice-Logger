import { useState } from 'react'
import { useSessionStore } from '../../stores/sessionStore'
import { useTagStore } from '../../stores/tagStore'
import { format, parseISO } from 'date-fns'
import SessionDrawer from './SessionDrawer'

export default function SessionList() {
  const { sessions } = useSessionStore()
  const { tags } = useTagStore()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [filterTag, setFilterTag] = useState<string>('')

  const filtered = sessions
    .filter(s => !filterTag || s.focusTags.includes(filterTag))
    .sort((a, b) => b.date.localeCompare(a.date))

  const selectedSession = selectedId ? sessions.find(s => s.id === selectedId) ?? null : null

  return (
    <div>
      <div className="mb-4 flex gap-2 flex-wrap">
        <button
          onClick={() => setFilterTag('')}
          className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${!filterTag ? 'text-white' : 'text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700'}`}
          style={!filterTag ? { backgroundColor: 'var(--accent)' } : {}}
        >
          All
        </button>
        {tags.map(tag => (
          <button
            key={tag.id}
            onClick={() => setFilterTag(tag.id)}
            className={`px-3 py-1 rounded-full text-sm font-medium transition-colors ${filterTag === tag.id ? 'text-white' : 'text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700'}`}
            style={filterTag === tag.id ? { backgroundColor: tag.color } : {}}
          >
            {tag.label}
          </button>
        ))}
      </div>
      {filtered.length === 0 ? (
        <p className="text-center text-gray-400 py-12">No sessions found.</p>
      ) : (
        <div className="flex flex-col gap-2">
          {filtered.map(s => {
            const sessionTags = tags.filter(t => s.focusTags.includes(t.id))
            return (
              <button
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                className="flex items-start justify-between w-full text-left bg-white dark:bg-gray-800 rounded-xl p-4 border border-gray-200 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-500 transition-colors"
              >
                <div>
                  <div className="font-medium text-gray-900 dark:text-white">{format(parseISO(s.date), 'EEEE, MMMM d, yyyy')}</div>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {sessionTags.map(t => (
                      <span key={t.id} className="text-xs px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: t.color }}>{t.label}</span>
                    ))}
                  </div>
                  {s.notes && <p className="text-sm text-gray-500 dark:text-gray-400 mt-1 line-clamp-1">{s.notes}</p>}
                </div>
                <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 ml-4 shrink-0">{s.durationMinutes} min</span>
              </button>
            )
          })}
        </div>
      )}
      {selectedSession && (
        <SessionDrawer session={selectedSession} onClose={() => setSelectedId(null)} />
      )}
    </div>
  )
}
