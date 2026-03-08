interface Props { label: string; value: string; sub?: string; emoji?: string }
export default function StatCard({ label, value, sub, emoji }: Props) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-200 dark:border-gray-700 flex flex-col">
      {emoji && <span className="text-2xl mb-2">{emoji}</span>}
      <div className="font-display text-3xl font-bold text-gray-900 dark:text-white">{value}</div>
      <div className="text-sm font-medium text-gray-500 dark:text-gray-400 mt-1">{label}</div>
      {sub && <div className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">{sub}</div>}
    </div>
  )
}
