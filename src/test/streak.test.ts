import { describe, it, expect } from 'vitest'
import { calculateCurrentStreak, calculateLongestStreak } from '../lib/streak'
import type { Session } from '../types'

function makeSession(date: string, durationMinutes = 30): Session {
  return {
    id: date,
    date,
    durationMinutes,
    focusTags: [],
    pieceIds: [],
    energyRating: 3,
    notes: '',
    createdAt: new Date().toISOString(),
  }
}

describe('calculateCurrentStreak', () => {
  it('returns 0 for empty sessions', () => {
    expect(calculateCurrentStreak([], 1, 0)).toBe(0)
  })

  it('returns 1 for a session today', () => {
    const today = new Date().toISOString().split('T')[0]
    expect(calculateCurrentStreak([makeSession(today)], 1, 0)).toBe(1)
  })

  it('counts consecutive days', () => {
    const today = new Date()
    const sessions = [0, 1, 2].map(n => {
      const d = new Date(today)
      d.setDate(d.getDate() - n)
      return makeSession(d.toISOString().split('T')[0])
    })
    expect(calculateCurrentStreak(sessions, 1, 0)).toBe(3)
  })

  it('breaks when a day is skipped with 0 grace days', () => {
    const today = new Date()
    const sessions = [0, 2].map(n => {
      const d = new Date(today)
      d.setDate(d.getDate() - n)
      return makeSession(d.toISOString().split('T')[0])
    })
    expect(calculateCurrentStreak(sessions, 1, 0)).toBe(1)
  })

  it('bridges a skipped day with 1 grace day', () => {
    const today = new Date()
    const sessions = [0, 2].map(n => {
      const d = new Date(today)
      d.setDate(d.getDate() - n)
      return makeSession(d.toISOString().split('T')[0])
    })
    expect(calculateCurrentStreak(sessions, 1, 1)).toBe(3)
  })

  it('respects daily minimum duration', () => {
    const today = new Date().toISOString().split('T')[0]
    // session is only 5 min, minimum is 20 min
    expect(calculateCurrentStreak([makeSession(today, 5)], 20, 0)).toBe(0)
  })
})

describe('calculateLongestStreak', () => {
  it('returns 0 for empty sessions', () => {
    expect(calculateLongestStreak([], 1)).toBe(0)
  })

  it('finds the longest run in history', () => {
    const base = new Date('2025-01-01')
    // 3 consecutive, gap, 5 consecutive
    const dates = [0,1,2, 10,11,12,13,14].map(n => {
      const d = new Date(base)
      d.setDate(d.getDate() + n)
      return d.toISOString().split('T')[0]
    })
    const sessions = dates.map(d => makeSession(d))
    expect(calculateLongestStreak(sessions, 1)).toBe(5)
  })
})
