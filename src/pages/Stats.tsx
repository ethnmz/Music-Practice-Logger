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
      <h1 className="font-display mb-8" style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.1 }}>
        Stats
      </h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <StatCard emoji="⏱️" label="Total Hours" value={totalHours} />
        <StatCard emoji="📝" label="Sessions" value={String(sessions.length)} />
        <StatCard emoji="🔥" label="Streak" value={`${currentStreak}d`} />
        <StatCard emoji="🏆" label="Best Streak" value={`${longestStreak}d`} />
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
