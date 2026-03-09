import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useSessionStore } from '../../stores/sessionStore'
import { getWeeklyTrend } from '../../lib/stats'

export default function MonthlyTrendChart() {
  const { sessions } = useSessionStore()
  const data = getWeeklyTrend(sessions)
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.5rem' }}>
      <h3 style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '1rem', fontSize: '0.85rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>12-Week Trend</h3>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data}>
          <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--text-3)' }} interval={2} />
          <YAxis hide />
          <Tooltip formatter={(v: number) => [`${v} hrs`, 'Practice']} contentStyle={{ backgroundColor: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text)', fontSize: '0.8rem' }} />
          <Line type="monotone" dataKey="hours" stroke="var(--accent)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
