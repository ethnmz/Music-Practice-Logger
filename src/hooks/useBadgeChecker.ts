import { useEffect, useRef, useState } from 'react'
import { useSessionStore } from '../stores/sessionStore'
import { usePieceStore } from '../stores/pieceStore'
import { useBadgeStore } from '../stores/badgeStore'
import { useSettingsStore } from '../stores/settingsStore'
import { calculateCurrentStreak } from '../lib/streak'
import { getTotalMinutes } from '../lib/stats'
import { BADGE_DEFINITIONS } from '../types'

export function useBadgeChecker() {
  const { sessions } = useSessionStore()
  const { pieces } = usePieceStore()
  const { settings } = useSettingsStore()
  const { hasBadge, unlockBadge } = useBadgeStore()
  const [newBadge, setNewBadge] = useState<typeof BADGE_DEFINITIONS[number] | null>(null)
  const prevSessionCount = useRef(sessions.length)

  useEffect(() => {
    // Only check when a session is added
    if (sessions.length <= prevSessionCount.current) {
      prevSessionCount.current = sessions.length
      return
    }
    prevSessionCount.current = sessions.length

    const totalMins = getTotalMinutes(sessions)
    const currentStreak = calculateCurrentStreak(sessions, settings.dailyMinimumMinutes, settings.graceDays)
    const perfReadyCount = pieces.filter(p => p.status === 'performance-ready').length

    const checks: Array<[string, boolean]> = [
      ['first-session', sessions.length === 1],
      ['streak-7', currentStreak >= 7],
      ['streak-30', currentStreak >= 30],
      ['streak-100', currentStreak >= 100],
      ['hours-10', totalMins >= 600],
      ['hours-50', totalMins >= 3000],
      ['hours-100', totalMins >= 6000],
      ['hours-500', totalMins >= 30000],
      ['repertoire-5', pieces.length >= 5],
      ['first-performance-ready', perfReadyCount >= 1],
    ]

    for (const [id, condition] of checks) {
      if (condition && !hasBadge(id)) {
        unlockBadge(id)
        const def = BADGE_DEFINITIONS.find(b => b.id === id)
        if (def) {
          setNewBadge(def)
          break // Show one badge at a time
        }
      }
    }
  }, [sessions.length])

  return { newBadge, clearBadge: () => setNewBadge(null) }
}
