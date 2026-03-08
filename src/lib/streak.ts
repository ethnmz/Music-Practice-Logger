import { Session } from '../types'

/**
 * Returns all unique practice dates (YYYY-MM-DD) that meet the minimum duration,
 * sorted descending (newest first).
 */
function getQualifyingDates(sessions: Session[], dailyMinimumMinutes: number): Set<string> {
  const durationByDate: Record<string, number> = {}
  for (const s of sessions) {
    durationByDate[s.date] = (durationByDate[s.date] ?? 0) + s.durationMinutes
  }
  return new Set(
    Object.entries(durationByDate)
      .filter(([, mins]) => mins >= dailyMinimumMinutes)
      .map(([date]) => date)
  )
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr + 'T12:00:00')
  d.setDate(d.getDate() + days)
  return d.toISOString().split('T')[0]
}

function today(): string {
  return new Date().toISOString().split('T')[0]
}

export function calculateCurrentStreak(
  sessions: Session[],
  dailyMinimumMinutes: number,
  graceDays: number
): number {
  const qualifying = getQualifyingDates(sessions, dailyMinimumMinutes)
  if (qualifying.size === 0) return 0

  let streak = 0
  let graceUsed = 0
  let cursor = today()
  let foundFirstQualifying = false

  // Walk backward from today, counting qualifying days and grace-day gaps
  while (true) {
    if (qualifying.has(cursor)) {
      streak++
      graceUsed = 0
      foundFirstQualifying = true
      cursor = addDays(cursor, -1)
    } else if (foundFirstQualifying && graceUsed < graceDays) {
      graceUsed++
      streak++
      cursor = addDays(cursor, -1)
    } else {
      break
    }
  }

  // Subtract trailing grace days that weren't followed by a qualifying day
  return streak - graceUsed
}

export function calculateLongestStreak(
  sessions: Session[],
  dailyMinimumMinutes: number
): number {
  const qualifying = getQualifyingDates(sessions, dailyMinimumMinutes)
  if (qualifying.size === 0) return 0

  const sortedDates = Array.from(qualifying).sort()
  let longest = 1
  let current = 1

  for (let i = 1; i < sortedDates.length; i++) {
    const expected = addDays(sortedDates[i - 1], 1)
    if (sortedDates[i] === expected) {
      current++
      longest = Math.max(longest, current)
    } else {
      current = 1
    }
  }

  return longest
}
