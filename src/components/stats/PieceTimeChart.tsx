import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useSessionStore } from '../../stores/sessionStore'
import { usePieceStore } from '../../stores/pieceStore'
import { getPieceTimeBreakdown } from '../../lib/stats'

export default function PieceTimeChart() {
  const { sessions } = useSessionStore()
  const { pieces } = usePieceStore()
  const data = getPieceTimeBreakdown(sessions, pieces).slice(0, 8)

  if (data.length === 0) return null

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.5rem' }}>
      <h3 style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '1rem', fontSize: '0.85rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Time Per Piece</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} layout="vertical" barSize={16}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 11, fill: 'var(--text-3)' }} axisLine={false} tickLine={false} />
          <Tooltip formatter={(v: number) => [`${v} hrs`]} contentStyle={{ backgroundColor: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text)', fontSize: '0.8rem' }} />
          <Bar dataKey="hours" fill="var(--accent)" radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
