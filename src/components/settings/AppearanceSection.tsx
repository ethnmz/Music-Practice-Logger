import { useSettingsStore } from '../../stores/settingsStore'
import type { AppSettings } from '../../types'

const ACCENT_PRESETS = ['#7c3aed','#2563eb','#059669','#d97706','#dc2626','#db2777','#0891b2','#4f46e5']

export default function AppearanceSection() {
  const { settings, updateSettings } = useSettingsStore()
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Appearance</h2>
      <div className="flex flex-col gap-5">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Theme</label>
          <div className="flex gap-2">
            {(['light', 'dark', 'system'] as const).map(t => (
              <button key={t} onClick={() => updateSettings({ theme: t })}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${settings.theme === t ? 'text-white' : 'text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700'}`}
                style={settings.theme === t ? { backgroundColor: 'var(--accent)' } : {}}
              >{t}</button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Accent Color</label>
          <div className="flex gap-2 flex-wrap items-center">
            {ACCENT_PRESETS.map(c => (
              <button key={c} onClick={() => updateSettings({ accentColor: c })}
                className={`w-8 h-8 rounded-full transition-transform ${settings.accentColor === c ? 'scale-125 ring-2 ring-offset-1 ring-gray-400' : ''}`}
                style={{ backgroundColor: c }}
              />
            ))}
            <input type="color" value={settings.accentColor} onChange={e => updateSettings({ accentColor: e.target.value })} className="w-8 h-8 rounded cursor-pointer" title="Custom color" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Font Size</label>
          <div className="flex gap-2">
            {(['sm', 'md', 'lg'] as const).map(s => (
              <button key={s} onClick={() => updateSettings({ fontSize: s as AppSettings['fontSize'] })}
                className={`px-4 py-2 rounded-lg text-sm font-medium uppercase transition-colors ${settings.fontSize === s ? 'text-white' : 'text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700'}`}
                style={settings.fontSize === s ? { backgroundColor: 'var(--accent)' } : {}}
              >{s}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
