import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useSessionStore } from '../../stores/sessionStore'
import { getDailyMinutesThisWeek } from '../../lib/stats'

export default function WeeklyBarChart() {
  const { sessions } = useSessionStore()
  const data = getDailyMinutesThisWeek(sessions)
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.5rem' }}>
      <h3 style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '1rem', fontSize: '0.85rem', letterSpacing: '0.06em', textTransform: 'uppercase' }}>This Week</h3>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} barSize={28}>
          <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--text-3)' }} />
          <YAxis hide />
          <Tooltip formatter={(v: number) => [`${v} min`, 'Practice']} contentStyle={{ backgroundColor: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: '8px', color: 'var(--text)', fontSize: '0.8rem' }} />
          <Bar dataKey="minutes" fill="var(--accent)" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
