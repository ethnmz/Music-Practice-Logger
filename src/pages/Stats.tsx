import StatCard from '../components/stats/StatCard'
import WeeklyBarChart from '../components/stats/WeeklyBarChart'
import MonthlyTrendChart from '../components/stats/MonthlyTrendChart'
import TagPieChart from '../components/stats/TagPieChart'
import PieceTimeChart from '../components/stats/PieceTimeChart'
import ActivityHeatmap from '../components/dashboard/ActivityHeatmap'
import { useSessionStore } from '../stores/sessionStore'
import { useSettingsStore } from '../stores/settingsStore'
import { calculateCurrentStreak, calculateLongestStreak } from '../lib/streak'
import { getTotalMinutes } from '../lib/stats'

export default function Stats() {
  const { sessions } = useSessionStore()
  const { settings } = useSettingsStore()
  const totalHours = (getTotalMinutes(sessions) / 60).toFixed(1)
  const currentStreak = calculateCurrentStreak(sessions, settings.dailyMinimumMinutes, settings.graceDays)
  const longestStreak = calculateLongestStreak(sessions, settings.dailyMinimumMinutes)

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <h1 className="mb-8" style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.1, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}>
        Stats
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.75" strokeLinecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 3.5"/></svg>}
          label="Total Hours" value={totalHours}
        />
        <StatCard
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.75" strokeLinecap="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 11h18"/></svg>}
          label="Sessions" value={String(sessions.length)}
        />
        <StatCard
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="var(--accent)"><path d="M12 2C9 7 6 9.5 6 13a6 6 0 0012 0c0-2.5-1-4.5-2-6-1 2-2 3-4 3 1-2 1-5 0-8z"/></svg>}
          label="Streak" value={`${currentStreak}d`}
        />
        <StatCard
          icon={<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="var(--accent)" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>}
          label="Best Streak" value={`${longestStreak}d`}
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <WeeklyBarChart />
        <MonthlyTrendChart />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <TagPieChart />
        <PieceTimeChart />
      </div>
      <ActivityHeatmap />
    </div>
  )
}
