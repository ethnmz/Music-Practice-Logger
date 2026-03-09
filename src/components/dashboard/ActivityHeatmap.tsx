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
    <div className="rounded-2xl p-6" style={{ background: 'var(--surface)', border: '1px solid var(--border)' }}>
      <div className="section-label">Practice Activity</div>
      <div className="overflow-x-auto">
        <CalendarHeatmap
          startDate={startDate}
          endDate={endDate}
          values={data}
          classForValue={(value) => {
            if (!value || value.count === 0) return 'color-empty'
            if (value.count < 30) return 'color-1'
            if (value.count < 60) return 'color-2'
            if (value.count < 120) return 'color-3'
            return 'color-4'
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
