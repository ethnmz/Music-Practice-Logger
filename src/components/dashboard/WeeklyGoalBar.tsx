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
    <div className="rounded-2xl p-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
      <div className="flex justify-between items-start mb-5">
        <div>
          <div className="section-label">Weekly Goal</div>
          <div
            className="font-display"
            style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1 }}
          >
            {hrs}
            <span style={{ fontSize: '1rem', fontWeight: 400, color: 'var(--text-2)', marginLeft: '0.3rem' }}>
              / {goalHrs} hrs
            </span>
          </div>
        </div>
        <div
          style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: pct >= 100 ? 'var(--accent)' : 'var(--text-3)',
            background: pct >= 100 ? 'var(--accent-dim)' : 'var(--surface-2)',
            padding: '0.25rem 0.6rem',
            borderRadius: '999px',
          }}
        >
          {pct}%
        </div>
      </div>

      {/* Track */}
      <div
        style={{
          height: '6px',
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
            backgroundColor: 'var(--accent)',
            transition: 'width 0.6s cubic-bezier(0.16, 1, 0.3, 1)',
            boxShadow: pct > 0 ? '0 0 8px var(--accent-glow)' : 'none',
          }}
        />
      </div>
    </div>
  )
}
