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
      className="relative rounded-2xl p-6 overflow-hidden"
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
      }}
    >
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 20% 50%, var(--accent-glow) 0%, transparent 65%)',
        }}
      />

      <div className="relative">
        <div className="flex items-center gap-2 mb-4">
          <span style={{ color: 'var(--accent)', fontSize: '1.1rem' }}>🔥</span>
          <span className="section-label" style={{ marginBottom: 0 }}>Current Streak</span>
        </div>

        <div
          className="font-display leading-none mb-2"
          style={{
            fontSize: 'clamp(4rem, 8vw, 5.5rem)',
            fontWeight: 700,
            color: current > 0 ? 'var(--accent)' : 'var(--text-3)',
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {current}
        </div>

        <div style={{ color: 'var(--text-2)', fontSize: '0.85rem' }}>
          {current === 1 ? 'day in a row' : 'days in a row'}
        </div>

        {longest > 0 && (
          <div
            className="mt-4 pt-4 flex items-center gap-2"
            style={{ borderTop: '1px solid var(--border)' }}
          >
            <span style={{ color: 'var(--text-3)', fontSize: '0.75rem', letterSpacing: '0.06em', textTransform: 'uppercase', fontWeight: 600 }}>
              Best
            </span>
            <span style={{ color: 'var(--text-2)', fontSize: '0.85rem', fontWeight: 500 }}>
              {longest} days
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
