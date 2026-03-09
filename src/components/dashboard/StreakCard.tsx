import { useSessionStore } from '../../stores/sessionStore'
import { useSettingsStore } from '../../stores/settingsStore'
import { calculateCurrentStreak, calculateLongestStreak } from '../../lib/streak'

export default function StreakCard() {
  const { sessions } = useSessionStore()
  const { settings } = useSettingsStore()
  const current = calculateCurrentStreak(sessions, settings.dailyMinimumMinutes, settings.graceDays)
  const longest = calculateLongestStreak(sessions, settings.dailyMinimumMinutes)

  return (
    <div
      className="relative overflow-hidden"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-card)',
        boxShadow: 'var(--shadow-card)',
        padding: '1.75rem 2rem',
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 15% 50%, var(--accent-glow) 0%, transparent 60%)',
        }}
      />

      {/* Corner decoration */}
      <svg
        aria-hidden="true"
        style={{ position: 'absolute', top: 0, right: 0, opacity: 0.07, pointerEvents: 'none' }}
        width="120" height="120" viewBox="0 0 120 120"
      >
        <circle cx="120" cy="0" r="80" fill="var(--accent)" />
      </svg>

      {/* Horizontal layout */}
      <div className="relative flex items-center gap-8">
        {/* Left: big number */}
        <div className="flex items-end gap-3">
          <div
            style={{
              fontSize: '7rem',
              fontWeight: 700,
              color: current > 0 ? 'var(--accent)' : 'var(--text-3)',
              fontVariantNumeric: 'tabular-nums',
              lineHeight: 0.85,
              fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            }}
          >
            {current}
          </div>
          <div style={{ paddingBottom: '0.5rem' }}>
            <div style={{ color: 'var(--text-2)', fontSize: '1rem', fontWeight: 500 }}>days</div>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="var(--accent)" style={{ marginTop: '0.2rem' }}>
              <path d="M12 2C9 7 6 9.5 6 13a6 6 0 0012 0c0-2.5-1-4.5-2-6-1 2-2 3-4 3 1-2 1-5 0-8z"/>
            </svg>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: '1px', height: '80px', backgroundColor: 'var(--border)', flexShrink: 0 }} />

        {/* Right: labels */}
        <div>
          <div className="section-label" style={{ marginBottom: '0.5rem' }}>Current Streak</div>
          {longest > 0 && (
            <div style={{ color: 'var(--text-2)', fontSize: '0.9rem', marginTop: '0.5rem' }}>
              <span style={{ color: 'var(--text-3)', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Best </span>
              <span style={{ fontWeight: 600 }}>{longest} days</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
