import { useState, useEffect, useRef } from 'react'

interface TimerWidgetProps {
  onDurationChange: (minutes: number) => void
}

export default function TimerWidget({ onDurationChange }: TimerWidgetProps) {
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0) // seconds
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
  const display = [h > 0 ? String(h).padStart(2, '0') : null, String(m).padStart(2, '0'), String(s).padStart(2, '0')].filter(Boolean).join(':')

  const reset = () => { setElapsed(0); setRunning(false); onDurationChange(0) }

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700">
      <div className="font-display text-5xl font-bold text-gray-900 dark:text-white tabular-nums">{display}</div>
      <div className="flex gap-3">
        <button
          type="button"
          onClick={() => setRunning(r => !r)}
          className="px-6 py-2 rounded-full font-semibold text-white transition-colors"
          style={{ backgroundColor: 'var(--accent)' }}
        >
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          type="button"
          onClick={reset}
          className="px-6 py-2 rounded-full font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
        >
          Reset
        </button>
      </div>
    </div>
  )
}
