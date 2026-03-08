import { Link } from 'react-router-dom'
import StreakCard from '../components/dashboard/StreakCard'
import WeeklyGoalBar from '../components/dashboard/WeeklyGoalBar'
import ActivityHeatmap from '../components/dashboard/ActivityHeatmap'
import RecentSessions from '../components/dashboard/RecentSessions'
import { useSettingsStore } from '../stores/settingsStore'

export default function Dashboard() {
  const { settings } = useSettingsStore()
  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white">{settings.displayName}</h1>
          <p className="text-gray-500 dark:text-gray-400">{settings.instrumentName}</p>
        </div>
        <Link
          to="/log"
          className="px-5 py-2.5 rounded-xl text-white font-semibold text-sm shadow-lg hover:opacity-90 transition-opacity"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          + Log Session
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <StreakCard />
        <WeeklyGoalBar />
      </div>
      <div className="mb-4">
        <ActivityHeatmap />
      </div>
      <RecentSessions />
    </div>
  )
}
