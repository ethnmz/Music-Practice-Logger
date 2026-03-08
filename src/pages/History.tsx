import SessionList from '../components/history/SessionList'
import { useSessionStore } from '../stores/sessionStore'

export default function History() {
  const { sessions } = useSessionStore()
  const totalHours = (sessions.reduce((s, x) => s + x.durationMinutes, 0) / 60).toFixed(1)

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">History</h1>
          <p className="text-gray-500 dark:text-gray-400">{sessions.length} sessions · {totalHours} total hours</p>
        </div>
      </div>
      <SessionList />
    </div>
  )
}
