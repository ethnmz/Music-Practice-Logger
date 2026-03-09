interface Props { label: string; value: string; sub?: string; icon?: React.ReactNode }

export default function StatCard({ label, value, sub, icon }: Props) {
  return (
    <div className="rounded-2xl p-5" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
      {icon && <div style={{ marginBottom: '0.75rem' }}>{icon}</div>}
      <div
        style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1, fontVariantNumeric: 'tabular-nums', fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif" }}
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
