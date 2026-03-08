import { useSessionStore } from '../../stores/sessionStore'
import { useSettingsStore } from '../../stores/settingsStore'
import { getWeeklyMinutes } from '../../lib/stats'

export default function WeeklyGoalBar() {
  const { sessions } = useSessionStore()
  const { settings } = useSettingsStore()
  const weeklyMinutes = getWeeklyMinutes(sessions)
  const goalMinutes = settings.weeklyGoalHours * 60
  const pct = Math.min(100, Math.round((weeklyMinutes / goalMinutes) * 100))
  const hrs = (weeklyMinutes / 60).toFixed(1)
  const goalHrs = settings.weeklyGoalHours

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-3">
        <span className="font-semibold text-gray-900 dark:text-white">Weekly Goal</span>
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">{hrs} / {goalHrs} hrs</span>
      </div>
      <div className="h-3 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundColor: 'var(--accent)' }}
        />
      </div>
      <div className="mt-2 text-sm text-gray-500 dark:text-gray-400">{pct}% complete</div>
    </div>
  )
}
