export function exportAllData() {
  const keys = ['musiclog_sessions', 'musiclog_pieces', 'musiclog_tags', 'musiclog_settings', 'musiclog_badges']
  const data: Record<string, unknown> = {}
  for (const key of keys) {
    const raw = localStorage.getItem(key)
    if (raw) data[key] = JSON.parse(raw)
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `musiclog-backup-${new Date().toISOString().split('T')[0]}.json`
  a.click()
  URL.revokeObjectURL(url)
}

export function importAllData(file: File): Promise<void> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string)
        for (const [key, value] of Object.entries(data)) {
          localStorage.setItem(key, JSON.stringify(value))
        }
        window.location.reload()
        resolve()
      } catch {
        reject(new Error('Invalid backup file'))
      }
    }
    reader.readAsText(file)
  })
}

export function clearAllData() {
  const keys = ['musiclog_sessions', 'musiclog_pieces', 'musiclog_tags', 'musiclog_settings', 'musiclog_badges']
  keys.forEach(k => localStorage.removeItem(k))
  window.location.reload()
}
