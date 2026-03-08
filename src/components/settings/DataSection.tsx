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
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700">
      <h2 className="font-semibold text-gray-900 dark:text-white mb-4">Data</h2>
      <div className="flex flex-col gap-3">
        <button onClick={exportAllData} className="px-4 py-2 rounded-lg font-medium text-sm text-white w-fit" style={{ backgroundColor: 'var(--accent)' }}>
          Export Backup (JSON)
        </button>
        <div>
          <button onClick={() => fileRef.current?.click()} className="px-4 py-2 rounded-lg font-medium text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 w-fit">
            Import Backup
          </button>
          <input ref={fileRef} type="file" accept=".json" className="hidden" onChange={handleImport} />
        </div>
        <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
          <h3 className="text-sm font-semibold text-red-600 dark:text-red-400 mb-2">Danger Zone</h3>
          <button
            onClick={() => { if (confirm('This will permanently delete ALL your data. Are you sure?')) clearAllData() }}
            className="px-4 py-2 rounded-lg font-medium text-sm text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 hover:bg-red-100 dark:hover:bg-red-900/40 transition-colors"
          >
            Clear All Data
          </button>
        </div>
      </div>
    </div>
  )
}
