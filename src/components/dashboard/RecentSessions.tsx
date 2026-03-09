import { Link } from 'react-router-dom'
import { useSessionStore } from '../../stores/sessionStore'
import { useTagStore } from '../../stores/tagStore'
import { format, parseISO } from 'date-fns'

const ENERGY_LABEL = ['', '😴', '😐', '🙂', '😊', '🔥']

export default function RecentSessions() {
  const { sessions } = useSessionStore()
  const { tags } = useTagStore()
  const recent = [...sessions].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5)

  if (recent.length === 0) {
    return (
      <div
        className="rounded-2xl p-8 text-center"
        style={{ background: 'var(--surface)', border: '1px solid var(--border)', boxShadow: 'var(--shadow-card)' }}
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="var(--text-3)" strokeWidth="1.5" strokeLinecap="round" style={{ margin: '0 auto 0.75rem' }}>
          <path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>
        </svg>
        <p style={{ color: 'var(--text-2)', fontSize: '0.9rem' }}>No sessions yet.</p>
        <Link
          to="/log"
          className="inline-block mt-3 text-sm font-medium"
          style={{ color: 'var(--accent)' }}
        >
          Log your first session →
        </Link>
      </div>
    )
  }

  return (
    <div
      className="overflow-hidden"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--shadow-card)',
      }}
    >
      <div className="flex justify-between items-center px-6 py-4" style={{ borderBottom: '1px solid var(--border)' }}>
        <span style={{ fontWeight: 600, color: 'var(--text)', fontSize: '1rem', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
          Recent Sessions
        </span>
        <Link
          to="/history"
          style={{ color: 'var(--accent)', fontSize: '0.8rem', fontWeight: 500 }}
        >
          See all →
        </Link>
      </div>

      <div>
        {recent.map((s, i) => {
          const sessionTags = tags.filter(t => s.focusTags.includes(t.id))
          const accentColor = sessionTags[0]?.color ?? 'var(--accent)'
          return (
            <Link
              key={s.id}
              to={`/log/${s.id}`}
              className="flex items-center justify-between py-4 pr-6 transition-colors"
              style={{
                borderBottom: i < recent.length - 1 ? '1px solid var(--border)' : 'none',
                paddingLeft: '0',
              }}
              onMouseEnter={e => (e.currentTarget.style.backgroundColor = 'var(--surface-2)')}
              onMouseLeave={e => (e.currentTarget.style.backgroundColor = '')}
            >
              {/* Left accent bar */}
              <div
                style={{
                  width: '3px',
                  alignSelf: 'stretch',
                  backgroundColor: accentColor,
                  borderRadius: '0 2px 2px 0',
                  marginRight: '1.25rem',
                  flexShrink: 0,
                }}
              />

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: '0.85rem', fontWeight: 500, color: 'var(--text)' }}>
                    {format(parseISO(s.date), 'MMM d, yyyy')}
                  </span>
                  {s.energyRating && (
                    <span style={{ fontSize: '0.85rem' }}>{ENERGY_LABEL[s.energyRating]}</span>
                  )}
                </div>
                {sessionTags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {sessionTags.map(t => (
                      <span
                        key={t.id}
                        style={{
                          fontSize: '0.68rem',
                          fontWeight: 600,
                          letterSpacing: '0.04em',
                          padding: '0.15rem 0.5rem',
                          borderRadius: '999px',
                          color: t.color,
                          backgroundColor: t.color + '1a',
                          textTransform: 'uppercase',
                        }}
                      >
                        {t.label}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Duration pill */}
              <div
                style={{
                  backgroundColor: 'var(--accent-dim)',
                  color: 'var(--accent)',
                  fontSize: '0.78rem',
                  fontWeight: 600,
                  fontVariantNumeric: 'tabular-nums',
                  padding: '0.2rem 0.6rem',
                  borderRadius: '999px',
                  marginLeft: '1rem',
                  flexShrink: 0,
                }}
              >
                {s.durationMinutes} min
              </div>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
