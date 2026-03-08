import { NavLink } from 'react-router-dom'
import { useSettingsStore } from '../../stores/settingsStore'

const NAV_ITEMS = [
  { to: '/', label: 'Dashboard', icon: '🏠' },
  { to: '/log', label: 'Log Session', icon: '➕' },
  { to: '/history', label: 'History', icon: '📅' },
  { to: '/repertoire', label: 'Repertoire', icon: '🎼' },
  { to: '/stats', label: 'Stats', icon: '📊' },
  { to: '/settings', label: 'Settings', icon: '⚙️' },
]

export default function Sidebar() {
  const { settings } = useSettingsStore()

  return (
    <aside className="hidden md:flex flex-col w-56 min-h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 px-3 py-6">
      <div className="mb-8 px-2">
        <h1 className="font-display text-xl font-bold text-gray-900 dark:text-white truncate">
          {settings.displayName}
        </h1>
        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">{settings.instrumentName}</p>
      </div>
      <nav className="flex flex-col gap-1">
        {NAV_ITEMS.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[var(--accent)] text-white'
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`
            }
          >
            <span>{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}
