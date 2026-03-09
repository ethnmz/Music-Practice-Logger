import { Link } from 'react-router-dom'
import StreakCard from '../components/dashboard/StreakCard'
import WeeklyGoalBar from '../components/dashboard/WeeklyGoalBar'
import ActivityHeatmap from '../components/dashboard/ActivityHeatmap'
import RecentSessions from '../components/dashboard/RecentSessions'

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function getFormattedDate() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })
}

export default function Dashboard() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      {/* Greeting header */}
      <div className="flex justify-between items-start mb-8">
        <div>
          <h1
            style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.1, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
          >
            {getGreeting()}
          </h1>
          <p style={{ color: 'var(--text-3)', fontSize: '0.85rem', marginTop: '0.3rem' }}>
            {getFormattedDate()}
          </p>
        </div>
        <Link
          to="/log"
          className="interactive flex items-center gap-2 font-medium text-sm"
          style={{
            background: 'linear-gradient(135deg, var(--accent) 0%, var(--accent-dark) 100%)',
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

      {/* Hero streak card — full width */}
      <div className="stagger-1 mb-4">
        <StreakCard />
      </div>

      {/* Weekly goal — full width */}
      <div className="stagger-2 mb-4">
        <WeeklyGoalBar />
      </div>

      {/* Heatmap */}
      <div className="stagger-3 mb-4">
        <ActivityHeatmap />
      </div>

      {/* Recent */}
      <div className="stagger-4">
        <RecentSessions />
      </div>
    </div>
  )
}
