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
    <div
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--shadow-card)',
        padding: '1.25rem 1.5rem',
      }}
    >
      <div className="flex justify-between items-center mb-3">
        <div className="section-label" style={{ marginBottom: 0 }}>Weekly Goal</div>
        {/* Rounded label */}
        <div
          style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: pct >= 100 ? 'var(--accent)' : 'var(--text-2)',
            background: pct >= 100 ? 'var(--accent-dim)' : 'var(--surface-2)',
            padding: '0.2rem 0.65rem',
            borderRadius: '999px',
          }}
        >
          {hrs} of {goalHrs} hrs this week
        </div>
      </div>

      {/* Track */}
      <div
        style={{
          height: '12px',
          borderRadius: '999px',
          background: 'var(--surface-2)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            borderRadius: '999px',
            background: 'linear-gradient(90deg, var(--accent) 0%, var(--accent-dark) 100%)',
            transition: 'width 0.8s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: pct > 0 ? '0 0 8px var(--accent-glow)' : 'none',
            ['--bar-target' as string]: `${pct}%`,
            animation: 'barFill 0.9s cubic-bezier(0.16, 1, 0.3, 1) both',
          }}
        />
      </div>
    </div>
  )
}
