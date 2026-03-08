import { useSettingsStore } from '../../stores/settingsStore'
import type { AppSettings } from '../../types'

export default function GoalSection() {
  const { settings, updateSettings } = useSettingsStore()
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Practice Goals</h2>
      <div className="flex flex-col gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Daily minimum (minutes to count toward streak)</label>
          <input type="number" min={1} value={settings.dailyMinimumMinutes} onChange={e => updateSettings({ dailyMinimumMinutes: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Weekly goal (hours)</label>
          <input type="number" min={1} value={settings.weeklyGoalHours} onChange={e => updateSettings({ weeklyGoalHours: Number(e.target.value) })} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Grace days (missed days that don't break streak)</label>
          <select value={settings.graceDays} onChange={e => updateSettings({ graceDays: Number(e.target.value) as AppSettings['graceDays'] })} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
            <option value={0}>0 – No grace days</option>
            <option value={1}>1 – One grace day</option>
            <option value={2}>2 – Two grace days</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Semester end date (optional)</label>
          <input type="date" value={settings.semesterEndDate ?? ''} onChange={e => updateSettings({ semesterEndDate: e.target.value || null })} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
        </div>
        {settings.semesterEndDate && (
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Semester goal (hours)</label>
            <input type="number" min={1} value={settings.semesterGoalHours ?? ''} onChange={e => updateSettings({ semesterGoalHours: Number(e.target.value) || null })} className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white" />
          </div>
        )}
      </div>
    </div>
  )
}
