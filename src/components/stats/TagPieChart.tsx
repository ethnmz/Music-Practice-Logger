import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { useSessionStore } from '../../stores/sessionStore'
import { useTagStore } from '../../stores/tagStore'
import { getTagBreakdown } from '../../lib/stats'

export default function TagPieChart() {
  const { sessions } = useSessionStore()
  const { tags } = useTagStore()
  const data = getTagBreakdown(sessions, tags)

  if (data.length === 0) return null

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.5rem' }}>
      <h3 style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '1rem', fontSize: '0.85rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Focus Breakdown</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80}>
            {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
          </Pie>
          <Tooltip formatter={(v: number) => [`${v} min`]} contentStyle={{ backgroundColor: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text)', fontSize: '0.8rem' }} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
