import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSessionStore } from '../stores/sessionStore'
import TimerWidget from '../components/log/TimerWidget'
import TagSelector from '../components/log/TagSelector'
import PieceSelector from '../components/log/PieceSelector'
import EnergyRating from '../components/log/EnergyRating'
import type { EnergyRating as ERating } from '../types'

export default function LogSession() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { sessions, addSession, updateSession } = useSessionStore()

  const existing = id ? sessions.find(s => s.id === id) : undefined

  const [duration, setDuration] = useState(existing?.durationMinutes ?? 0)
  const [date, setDate] = useState(existing?.date ?? new Date().toISOString().split('T')[0])
  const [tags, setTags] = useState<string[]>(existing?.focusTags ?? [])
  const [pieces, setPieces] = useState<string[]>(existing?.pieceIds ?? [])
  const [energy, setEnergy] = useState<ERating>(existing?.energyRating ?? 3)
  const [notes, setNotes] = useState(existing?.notes ?? '')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const data = { date, durationMinutes: duration, focusTags: tags, pieceIds: pieces, energyRating: energy, notes }
    if (existing) {
      updateSession(existing.id, data)
    } else {
      addSession(data)
    }
    navigate('/')
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8">
        {existing ? 'Edit Session' : 'Log Session'}
      </h1>
      <form onSubmit={handleSubmit} className="flex flex-col gap-6">
        {!existing && (
          <section>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Timer</label>
            <TimerWidget onDurationChange={setDuration} />
          </section>
        )}
        <section className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Duration (minutes)</label>
            <input
              type="number"
              min={1}
              value={duration}
              onChange={e => setDuration(Number(e.target.value))}
              required
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Date</label>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
        </section>
        <section>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Focus Tags</label>
          <TagSelector selected={tags} onChange={setTags} />
        </section>
        <section>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Pieces Worked On</label>
          <PieceSelector selected={pieces} onChange={setPieces} />
        </section>
        <section>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">Energy / Mood</label>
          <EnergyRating value={energy} onChange={v => setEnergy(v as ERating)} />
        </section>
        <section>
          <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">Notes</label>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={4}
            placeholder="What did you work on? Any breakthroughs or struggles?"
            className="w-full px-3 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white resize-none"
          />
        </section>
        <button
          type="submit"
          className="py-3 rounded-xl font-semibold text-white text-lg transition-opacity hover:opacity-90"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          {existing ? 'Save Changes' : 'Save Session'}
        </button>
      </form>
    </div>
  )
}
