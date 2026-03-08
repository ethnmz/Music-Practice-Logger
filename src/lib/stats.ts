import { Session } from '../types'
import { startOfWeek, endOfWeek, isWithinInterval, parseISO, subWeeks, format } from 'date-fns'

export function getWeeklyMinutes(sessions: Session[]): number {
  const now = new Date()
  const start = startOfWeek(now, { weekStartsOn: 1 })
  const end = endOfWeek(now, { weekStartsOn: 1 })
  return sessions
    .filter(s => isWithinInterval(parseISO(s.date), { start, end }))
    .reduce((sum, s) => sum + s.durationMinutes, 0)
}

export function getTotalMinutes(sessions: Session[]): number {
  return sessions.reduce((sum, s) => sum + s.durationMinutes, 0)
}

export function getHeatmapData(sessions: Session[]): { date: string; count: number }[] {
  const map: Record<string, number> = {}
  for (const s of sessions) {
    map[s.date] = (map[s.date] ?? 0) + s.durationMinutes
  }
  return Object.entries(map).map(([date, count]) => ({ date, count }))
}

export function getWeeklyTrend(sessions: Session[], weeksBack = 12) {
  return Array.from({ length: weeksBack }, (_, i) => {
    const weekStart = startOfWeek(subWeeks(new Date(), weeksBack - 1 - i), { weekStartsOn: 1 })
    const weekEnd = new Date(weekStart)
    weekEnd.setDate(weekEnd.getDate() + 6)
    const mins = sessions
      .filter(s => {
        const d = parseISO(s.date)
        return d >= weekStart && d <= weekEnd
      })
      .reduce((sum, s) => sum + s.durationMinutes, 0)
    return { week: format(weekStart, 'MMM d'), minutes: mins, hours: +(mins / 60).toFixed(1) }
  })
}

export function getDailyMinutesThisWeek(sessions: Session[]) {
  const now = new Date()
  const start = startOfWeek(now, { weekStartsOn: 1 })
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(start)
    d.setDate(d.getDate() + i)
    const dateStr = d.toISOString().split('T')[0]
    const mins = sessions.filter(s => s.date === dateStr).reduce((sum, s) => sum + s.durationMinutes, 0)
    return { day: format(d, 'EEE'), minutes: mins, hours: +(mins / 60).toFixed(2) }
  })
}

export function getTagBreakdown(sessions: Session[], tags: { id: string; label: string; color: string }[]) {
  const map: Record<string, number> = {}
  for (const s of sessions) {
    for (const tagId of s.focusTags) {
      map[tagId] = (map[tagId] ?? 0) + s.durationMinutes
    }
  }
  return tags
    .filter(t => map[t.id] > 0)
    .map(t => ({ name: t.label, value: map[t.id], color: t.color }))
}

export function getPieceTimeBreakdown(sessions: Session[], pieces: { id: string; title: string }[]) {
  const map: Record<string, number> = {}
  for (const s of sessions) {
    for (const pid of s.pieceIds) {
      map[pid] = (map[pid] ?? 0) + s.durationMinutes
    }
  }
  return pieces
    .filter(p => map[p.id] > 0)
    .map(p => ({ name: p.title, minutes: map[p.id], hours: +(map[p.id] / 60).toFixed(1) }))
    .sort((a, b) => b.minutes - a.minutes)
}
