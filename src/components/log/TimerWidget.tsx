import { useState, useEffect, useRef } from 'react'

interface TimerWidgetProps {
  onDurationChange: (minutes: number) => void
}

export default function TimerWidget({ onDurationChange }: TimerWidgetProps) {
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setElapsed(e => {
          const next = e + 1
          onDurationChange(Math.floor(next / 60))
          return next
        })
      }, 1000)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [running])

  const h = Math.floor(elapsed / 3600)
  const m = Math.floor((elapsed % 3600) / 60)
  const s = elapsed % 60
  const display = [
    h > 0 ? String(h).padStart(2, '0') : null,
    String(m).padStart(2, '0'),
    String(s).padStart(2, '0'),
  ].filter(Boolean).join(':')

  const reset = () => { setElapsed(0); setRunning(false); onDurationChange(0) }

  return (
    <div
      className="relative flex flex-col items-center gap-6 py-10 px-8 rounded-2xl overflow-hidden"
      style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}
    >
      {/* Pulsing glow when running */}
      {running && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(ellipse at 50% 40%, var(--accent-glow) 0%, transparent 70%)',
            animation: 'pulse-glow 2s ease-in-out infinite',
          }}
        />
      )}

      {/* Time display */}
      <div
        className="relative"
        style={{
          fontSize: 'clamp(3.5rem, 12vw, 5rem)',
          fontWeight: 700,
          letterSpacing: '-0.03em',
          fontVariantNumeric: 'tabular-nums',
          fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
          color: running ? 'var(--accent)' : 'var(--text)',
          transition: 'color 0.4s ease',
          textShadow: running ? '0 0 32px var(--accent-glow)' : 'none',
        }}
      >
        {display}
      </div>

      {/* Controls */}
      <div className="relative flex gap-3">
        <button
          type="button"
          onClick={() => setRunning(r => !r)}
          className="interactive font-medium text-sm"
          style={{
            backgroundColor: running ? 'var(--surface-2)' : 'var(--accent)',
            color: running ? 'var(--text)' : '#fff',
            border: running ? '1px solid var(--border-strong)' : '1px solid transparent',
            padding: '0.55rem 1.5rem',
            borderRadius: '999px',
            boxShadow: !running ? '0 2px 12px var(--accent-glow)' : 'none',
          }}
        >
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={reset}
          className="interactive font-medium text-sm"
          style={{
            color: 'var(--text-2)',
            backgroundColor: 'var(--surface-2)',
            border: '1px solid var(--border-strong)',
            padding: '0.55rem 1.5rem',
            borderRadius: '999px',
          }}
        >
          Reset
        </button>
      </div>
    </div>
  )
}
