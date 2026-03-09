import SessionList from '../components/history/SessionList'
import { useSessionStore } from '../stores/sessionStore'

export default function History() {
  const { sessions } = useSessionStore()
  const totalHours = (sessions.reduce((s, x) => s + x.durationMinutes, 0) / 60).toFixed(1)

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <div className="mb-8">
        <h1 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.1, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
          History
        </h1>
        <p style={{ color: 'var(--text-3)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
          {sessions.length} sessions · {totalHours} total hours
        </p>
      </div>
      <SessionList />
    </div>
  )
}
