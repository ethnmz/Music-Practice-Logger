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

const sectionCard: React.CSSProperties = {
  background: 'var(--surface)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-card)',
  boxShadow: 'var(--shadow-sm)',
  padding: '1.25rem 1.5rem',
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
        className="mb-8"
        style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.1, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
      >
        {existing ? 'Edit Session' : 'Log Session'}
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        {/* Timer */}
        {!existing && (
          <div style={sectionCard}>
            <FieldLabel>Timer</FieldLabel>
            <TimerWidget onDurationChange={setDuration} />
          </div>
        )}

        {/* Duration + Date */}
        <div style={sectionCard}>
          <div className="grid grid-cols-2 gap-4">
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
          </div>
        </div>

        {/* Energy */}
        <div style={sectionCard}>
          <FieldLabel>Energy / Mood</FieldLabel>
          <EnergyRating value={energy} onChange={v => setEnergy(v as ERating)} />
        </div>

        {/* Tags */}
        <div style={sectionCard}>
          <FieldLabel>Focus Tags</FieldLabel>
          <TagSelector selected={tags} onChange={setTags} />
        </div>

        {/* Pieces */}
        <div style={sectionCard}>
          <FieldLabel>Pieces Worked On</FieldLabel>
          <PieceSelector selected={pieces} onChange={setPieces} />
        </div>

        {/* Notes */}
        <div style={sectionCard}>
          <FieldLabel>Notes</FieldLabel>
          <textarea
            value={notes}
            onChange={e => setNotes(e.target.value)}
            rows={4}
            placeholder="What did you work on? Any breakthroughs or struggles?"
            style={{ resize: 'none' }}
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full font-medium transition-opacity hover:opacity-85 flex items-center justify-center gap-2"
          style={{
            backgroundColor: 'var(--accent)',
            color: '#fff',
            padding: '1rem',
            borderRadius: '14px',
            fontSize: '0.95rem',
            fontWeight: 600,
            boxShadow: '0 4px 16px var(--accent-glow)',
            border: 'none',
          }}
        >
          {existing ? 'Save Changes' : 'Save Session'}
          <span style={{ fontSize: '1.1rem', lineHeight: 1 }}>→</span>
        </button>
      </form>
    </div>
  )
}
