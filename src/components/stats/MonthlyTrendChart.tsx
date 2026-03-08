import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts'
import { useSessionStore } from '../../stores/sessionStore'
import { getWeeklyTrend } from '../../lib/stats'

export default function MonthlyTrendChart() {
  const { sessions } = useSessionStore()
  const data = getWeeklyTrend(sessions)
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">12-Week Trend</h3>
      <ResponsiveContainer width="100%" height={160}>
        <LineChart data={data}>
          <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 11 }} interval={2} />
          <YAxis hide />
          <Tooltip formatter={(v: number) => [`${v} hrs`, 'Practice']} />
          <Line type="monotone" dataKey="hours" stroke="var(--accent)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}
