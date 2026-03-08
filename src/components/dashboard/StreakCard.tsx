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
      className="rounded-2xl p-6 text-white"
      style={{ background: `linear-gradient(135deg, var(--accent), var(--accent-dark, #5b21b6))` }}
    >
      <div className="flex items-center gap-2 mb-1">
        <span className="text-3xl">🔥</span>
        <span className="text-lg font-semibold opacity-90">Current Streak</span>
      </div>
      <div className="font-display text-6xl font-bold mb-1">{current}</div>
      <div className="text-sm opacity-80">days {longest > 0 && `• Best: ${longest}`}</div>
    </div>
  )
}
