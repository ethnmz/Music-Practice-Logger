import { Link } from 'react-router-dom'
import StreakCard from '../components/dashboard/StreakCard'
import WeeklyGoalBar from '../components/dashboard/WeeklyGoalBar'
import ActivityHeatmap from '../components/dashboard/ActivityHeatmap'
import RecentSessions from '../components/dashboard/RecentSessions'
import { useSettingsStore } from '../stores/settingsStore'

export default function Dashboard() {
  const { settings } = useSettingsStore()

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      {/* Header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1
            className="font-display"
            style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.1 }}
          >
            {settings.displayName}
          </h1>
          <p style={{ color: 'var(--text-3)', fontSize: '0.85rem', marginTop: '0.25rem' }}>
            {settings.instrumentName}
          </p>
        </div>
        <Link
          to="/log"
          className="flex items-center gap-2 font-medium text-sm transition-opacity hover:opacity-80"
          style={{
            backgroundColor: 'var(--accent)',
            color: '#fff',
            padding: '0.6rem 1.1rem',
            borderRadius: '10px',
            boxShadow: '0 2px 12px var(--accent-glow)',
            flexShrink: 0,
          }}
        >
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
            <path d="M12 5v14M5 12h14"/>
          </svg>
          Log Session
        </Link>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <StreakCard />
        <WeeklyGoalBar />
      </div>

      {/* Heatmap */}
      <div className="mb-4">
        <ActivityHeatmap />
      </div>

      {/* Recent */}
      <RecentSessions />
    </div>
  )
}
