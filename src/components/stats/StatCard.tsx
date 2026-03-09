interface Props { label: string; value: string; sub?: string; emoji?: string }

export default function StatCard({ label, value, sub, emoji }: Props) {
  return (
    <div className="rounded-2xl p-5" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
      {emoji && <span style={{ fontSize: '1.3rem', display: 'block', marginBottom: '0.75rem' }}>{emoji}</span>}
      <div
        className="font-display"
        style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}
      >
        {value}
      </div>
      <div style={{ fontSize: '0.75rem', fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-3)', marginTop: '0.5rem' }}>
        {label}
      </div>
      {sub && <div style={{ fontSize: '0.75rem', color: 'var(--text-3)', marginTop: '0.2rem' }}>{sub}</div>}
    </div>
  )
}
