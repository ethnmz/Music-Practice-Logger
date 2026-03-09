import { useSettingsStore } from '../../stores/settingsStore'
import type { AppSettings } from '../../types'

export default function GoalSection() {
  const { settings, updateSettings } = useSettingsStore()
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.5rem' }}>
      <h2 style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '1rem' }}>Practice Goals</h2>
      <div className="flex flex-col gap-4">
        <div>
          <label className="section-label block mb-1">Daily minimum (minutes to count toward streak)</label>
          <input type="number" min={1} value={settings.dailyMinimumMinutes} onChange={e => updateSettings({ dailyMinimumMinutes: Number(e.target.value) })} />
        </div>
        <div>
          <label className="section-label block mb-1">Weekly goal (hours)</label>
          <input type="number" min={1} value={settings.weeklyGoalHours} onChange={e => updateSettings({ weeklyGoalHours: Number(e.target.value) })} />
        </div>
        <div>
          <label className="section-label block mb-1">Grace days (missed days that don't break streak)</label>
          <select value={settings.graceDays} onChange={e => updateSettings({ graceDays: Number(e.target.value) as AppSettings['graceDays'] })}>
            <option value={0}>0 – No grace days</option>
            <option value={1}>1 – One grace day</option>
            <option value={2}>2 – Two grace days</option>
          </select>
        </div>
        <div>
          <label className="section-label block mb-1">Semester end date (optional)</label>
          <input type="date" value={settings.semesterEndDate ?? ''} onChange={e => updateSettings({ semesterEndDate: e.target.value || null })} />
        </div>
        {settings.semesterEndDate && (
          <div>
            <label className="section-label block mb-1">Semester goal (hours)</label>
            <input type="number" min={1} value={settings.semesterGoalHours ?? ''} onChange={e => updateSettings({ semesterGoalHours: Number(e.target.value) || null })} />
          </div>
        )}
      </div>
    </div>
  )
}
