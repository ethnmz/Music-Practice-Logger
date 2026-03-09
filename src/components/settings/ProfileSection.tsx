import { useSettingsStore } from '../../stores/settingsStore'

export default function ProfileSection() {
  const { settings, updateSettings } = useSettingsStore()
  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.5rem' }}>
      <h2 style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '1rem' }}>Profile</h2>
      <div className="flex flex-col gap-4">
        <div>
          <label className="section-label block mb-1">Display Name</label>
          <input
            value={settings.displayName}
            onChange={e => updateSettings({ displayName: e.target.value })}
          />
        </div>
        <div>
          <label className="section-label block mb-1">Instrument</label>
          <input
            value={settings.instrumentName}
            onChange={e => updateSettings({ instrumentName: e.target.value })}
          />
        </div>
      </div>
    </div>
  )
}
