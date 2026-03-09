import { useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useSessionStore } from '../stores/sessionStore'
import TimerWidget from '../components/log/TimerWidget'
import TagSelector from '../components/log/TagSelector'
import PieceSelector from '../components/log/PieceSelector'
import EnergyRating from '../components/log/EnergyRating'
import type { EnergyRating as ERating } from '../types'

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label">{children}</div>
}

function Divider() {
  return <div style={{ height: '1px', backgroundColor: 'var(--border)', margin: '0.25rem 0' }} />
}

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
    <div className="max-w-2xl mx-auto px-6 py-8">
      <h1
        className="font-display mb-8"
        style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.1 }}
      >
        {existing ? 'Edit Session' : 'Log Session'}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-6">

        {/* Timer */}
        {!existing && (
          <section>
            <FieldLabel>Timer</FieldLabel>
            <TimerWidget onDurationChange={setDuration} />
          </section>
        )}

        <Divider />

        {/* Duration + Date */}
        <section className="grid grid-cols-2 gap-4">
          <div>
            <FieldLabel>Duration (min)</FieldLabel>
            <input
              type="number"
              min={1}
              value={duration}
              onChange={e => setDuration(Number(e.target.value))}
              required
            />
          </div>
          <div>
            <FieldLabel>Date</FieldLabel>
            <input
              type="date"
              value={date}
              onChange={e => setDate(e.target.value)}
              required
            />
          </div>
        </section>

        <Divider />

        {/* Energy */}
        <section>
          <FieldLabel>Energy / Mood</FieldLabel>
          <EnergyRating value={energy} onChange={v => setEnergy(v as ERating)} />
        </section>

        <Divider />

        {/* Tags */}
        <section>
          <FieldLabel>Focus Tags</FieldLabel>
          <TagSelector selected={tags} onChange={setTags} />
        </section>

        <Divider />

        {/* Pieces */}
        <section>
          <FieldLabel>Pieces Worked On</FieldLabel>
          <PieceSelector selected={pieces} onChange={setPieces} />
        </section>

        <Divider />

        {/* Notes */}
        <section>
          <FieldLabel>Notes</FieldLabel>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={4}
            placeholder="What did you work on? Any breakthroughs or struggles?"
            style={{ resize: 'none' }}
          />
        </section>

        {/* Submit */}
        <button
          type="submit"
          className="w-full font-medium transition-opacity hover:opacity-85"
          style={{
            backgroundColor: 'var(--accent)',
            color: '#fff',
            padding: '0.85rem',
            borderRadius: '12px',
            fontSize: '0.95rem',
            fontWeight: 600,
            boxShadow: '0 4px 16px var(--accent-glow)',
            border: 'none',
          }}
        >
          {existing ? 'Save Changes' : 'Save Session'}
        </button>
      </form>
    </div>
  )
}
