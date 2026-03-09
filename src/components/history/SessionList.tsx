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
      {/* Filter chips */}
      <div className="mb-5 flex gap-2 flex-wrap">
        <button
          onClick={() => setFilterTag('')}
          className="transition-all"
          style={{
            padding: '0.3rem 0.85rem',
            borderRadius: '999px',
            fontSize: '0.75rem',
            fontWeight: 600,
            letterSpacing: '0.04em',
            textTransform: 'uppercase' as const,
            color: !filterTag ? '#fff' : 'var(--text-2)',
            backgroundColor: !filterTag ? 'var(--accent)' : 'var(--surface-2)',
            border: `1px solid ${!filterTag ? 'var(--accent)' : 'var(--border)'}`,
            boxShadow: !filterTag ? '0 0 8px var(--accent-glow)' : 'none',
          }}
        >
          All
        </button>
        {tags.map(tag => {
          const active = filterTag === tag.id
          return (
            <button
              key={tag.id}
              onClick={() => setFilterTag(active ? '' : tag.id)}
              className="transition-all"
              style={{
                padding: '0.3rem 0.85rem',
                borderRadius: '999px',
                fontSize: '0.75rem',
                fontWeight: 600,
                letterSpacing: '0.04em',
                textTransform: 'uppercase' as const,
                color: active ? tag.color : 'var(--text-2)',
                backgroundColor: active ? tag.color + '1a' : 'var(--surface-2)',
                border: `1px solid ${active ? tag.color + '55' : 'var(--border)'}`,
              }}
            >
              {tag.label}
            </button>
          )
        })}
      </div>

      {filtered.length === 0 ? (
        <p className="text-center py-12" style={{ color: 'var(--text-3)' }}>No sessions found.</p>
      ) : (
        <div className="rounded-2xl overflow-hidden" style={{ border: '1px solid var(--border)' }}>
          {filtered.map((s, i) => {
            const sessionTags = tags.filter(t => s.focusTags.includes(t.id))
            return (
              <button
                key={s.id}
                onClick={() => setSelectedId(s.id)}
                className="flex items-start justify-between w-full text-left px-5 py-4 transition-colors"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderBottom: i < filtered.length - 1 ? '1px solid var(--border)' : 'none',
                }}
                onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--surface-2)')}
                onMouseLeave={e => (e.currentTarget.style.backgroundColor = 'var(--surface)')}
              >
                <div className="min-w-0">
                  <div style={{ fontWeight: 500, color: 'var(--text)', fontSize: '0.9rem' }}>
                    {format(parseISO(s.date), 'EEEE, MMMM d, yyyy')}
                  </div>
                  {sessionTags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {sessionTags.map(t => (
                        <span
                          key={t.id}
                          style={{
                            fontSize: '0.65rem',
                            fontWeight: 600,
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            padding: '0.15rem 0.5rem',
                            borderRadius: '999px',
                            color: t.color,
                            backgroundColor: t.color + '1a',
                          }}
                        >
                          {t.label}
                        </span>
                      ))}
                    </div>
                  )}
                  {s.notes && (
                    <p
                      className="mt-1 line-clamp-1"
                      style={{ fontSize: '0.8rem', color: 'var(--text-3)' }}
                    >
                      {s.notes}
                    </p>
                  )}
                </div>
                <span
                  style={{
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    color: 'var(--text-2)',
                    marginLeft: '1rem',
                    flexShrink: 0,
                    fontVariantNumeric: 'tabular-nums',
                  }}
                >
                  {s.durationMinutes} min
                </span>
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
