import CalendarHeatmap from 'react-calendar-heatmap'
import 'react-calendar-heatmap/dist/styles.css'
import { useSessionStore } from '../../stores/sessionStore'
import { getHeatmapData } from '../../lib/stats'
import { subYears } from 'date-fns'

export default function ActivityHeatmap() {
  const { sessions } = useSessionStore()
  const data = getHeatmapData(sessions)
  const endDate = new Date()
  const startDate = subYears(endDate, 1)

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Practice Activity</h2>
      <div className="overflow-x-auto">
        <CalendarHeatmap
          startDate={startDate}
          endDate={endDate}
          values={data}
          classForValue={(value) => {
            if (!value || value.count === 0) return 'fill-gray-100 dark:fill-gray-700'
            if (value.count < 30) return 'fill-purple-200'
            if (value.count < 60) return 'fill-purple-400'
            if (value.count < 120) return 'fill-purple-600'
            return 'fill-purple-800'
          }}
          tooltipDataAttrs={(value: { date: string; count: number } | null) => {
            if (!value?.date) return { 'data-tooltip': 'No practice' }
            return { 'data-tooltip': `${value.date}: ${value.count} min` }
          }}
        />
      </div>
    </div>
  )
}
