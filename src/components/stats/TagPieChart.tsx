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
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Focus Breakdown</h3>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={50} outerRadius={80}>
            {data.map((entry, i) => <Cell key={i} fill={entry.color} />)}
          </Pie>
          <Tooltip formatter={(v: number) => [`${v} min`]} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
