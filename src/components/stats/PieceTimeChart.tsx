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
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Time Per Piece</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} layout="vertical" barSize={16}>
          <XAxis type="number" hide />
          <YAxis type="category" dataKey="name" width={120} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
          <Tooltip formatter={(v: number) => [`${v} hrs`]} />
          <Bar dataKey="hours" fill="var(--accent)" radius={[0, 6, 6, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
