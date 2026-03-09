import { exportAllData, importAllData, clearAllData } from '../../lib/storage'
import { useRef } from 'react'

export default function DataSection() {
  const fileRef = useRef<HTMLInputElement>(null)

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    importAllData(file).catch(() => alert('Import failed: invalid file'))
  }

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.5rem' }}>
      <h2 style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '1rem' }}>Data</h2>
      <div className="flex flex-col gap-3">
        <button onClick={exportAllData} className="px-4 py-2 rounded-lg font-medium text-sm text-white w-fit" style={{ backgroundColor: 'var(--accent)' }}>
          Export Backup (JSON)
        </button>
        <div>
          <button onClick={() => fileRef.current?.click()} className="px-4 py-2 rounded-lg font-medium text-sm w-fit" style={{ backgroundColor: 'var(--surface-2)', color: 'var(--text-2)' }}>
            Import Backup
          </button>
          <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
        </div>
        <div className="mt-4 pt-4" style={{ borderTop: '1px solid var(--border)' }}>
          <h3 className="text-sm font-semibold mb-2" style={{ color: '#dc2626' }}>Danger Zone</h3>
          <button
            onClick={() => { if (confirm('This will permanently delete ALL your data. Are you sure?')) clearAllData() }}
            className="px-4 py-2 rounded-lg font-medium text-sm transition-colors"
            style={{ color: '#dc2626', backgroundColor: 'rgba(220,38,38,0.08)' }}
          >
            Clear All Data
          </button>
        </div>
      </div>
    </div>
  )
}
