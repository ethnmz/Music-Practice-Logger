import { Link } from 'react-router-dom'
import { useSessionStore } from '../../stores/sessionStore'
import { useTagStore } from '../../stores/tagStore'
import { format, parseISO } from 'date-fns'

export default function RecentSessions() {
  const { sessions } = useSessionStore()
  const { tags } = useTagStore()
  const recent = [...sessions].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5)

  if (recent.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 text-center text-gray-400">
        No sessions yet. <Link to="/log" className="underline" style={{ color: 'var(--accent)' }}>Log your first one!</Link>
      </div>
    )
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h2 className="font-semibold text-gray-900 dark:text-white">Recent Sessions</h2>
        <Link to="/history" className="text-sm" style={{ color: 'var(--accent)' }}>See all</Link>
      </div>
      <div className="flex flex-col gap-3">
        {recent.map(s => {
          const sessionTags = tags.filter(t => s.focusTags.includes(t.id))
          return (
            <Link key={s.id} to={`/log/${s.id}`} className="flex items-start justify-between hover:bg-gray-50 dark:hover:bg-gray-750 rounded-lg p-2 -mx-2 transition-colors">
              <div>
                <div className="text-sm font-medium text-gray-900 dark:text-white">{format(parseISO(s.date), 'MMM d, yyyy')}</div>
                <div className="flex flex-wrap gap-1 mt-1">
                  {sessionTags.map(t => (
                    <span key={t.id} className="text-xs px-2 py-0.5 rounded-full text-white" style={{ backgroundColor: t.color }}>{t.label}</span>
                  ))}
                </div>
              </div>
              <span className="text-sm font-semibold text-gray-500 dark:text-gray-400 ml-4 shrink-0">{s.durationMinutes} min</span>
            </Link>
          )
        })}
      </div>
    </div>
  )
}
