import { useState } from 'react'
import { useTagStore } from '../../stores/tagStore'

const PRESET_COLORS = ['#7c3aed','#3b82f6','#10b981','#f59e0b','#ec4899','#ef4444','#14b8a6','#f97316']

export default function TagManager() {
  const { tags, addTag, updateTag, deleteTag } = useTagStore()
  const [newLabel, setNewLabel] = useState('')
  const [newColor, setNewColor] = useState(PRESET_COLORS[0])

  const handleAdd = () => {
    if (newLabel.trim()) {
      addTag(newLabel.trim(), newColor)
      setNewLabel('')
    }
  }

  return (
    <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: '16px', padding: '1.5rem' }}>
      <h2 style={{ fontWeight: 600, color: 'var(--text)', marginBottom: '1rem' }}>Focus Tags</h2>
      <div className="flex flex-col gap-2 mb-4">
        {tags.map(tag => (
          <div key={tag.id} className="flex items-center gap-3">
            <input type="color" value={tag.color} onChange={e => updateTag(tag.id, { color: e.target.value })} className="w-8 h-8 rounded cursor-pointer border-0" />
            <input value={tag.label} onChange={e => updateTag(tag.id, { label: e.target.value })} className="flex-1 px-2 py-1 text-sm rounded" style={{ border: '1px solid var(--border)', background: 'transparent', color: 'var(--text)' }} />
            <button onClick={() => deleteTag(tag.id)} className="text-sm hover:text-red-500" style={{ color: 'var(--text-3)' }}>✕</button>
          </div>
        ))}
      </div>
      <div className="flex gap-2">
        <div className="flex gap-1 flex-wrap">
          {PRESET_COLORS.map(c => (
            <button key={c} onClick={() => setNewColor(c)} className={`w-6 h-6 rounded-full transition-transform ${newColor === c ? 'scale-125 ring-2 ring-offset-1 ring-gray-400' : ''}`} style={{ backgroundColor: c }} />
          ))}
        </div>
        <input value={newLabel} onChange={e => setNewLabel(e.target.value)} placeholder="New tag name" className="flex-1 px-2 py-1 text-sm rounded" style={{ border: '1px solid var(--border)', background: 'transparent', color: 'var(--text)' }} onKeyDown={e => e.key === 'Enter' && handleAdd()} />
        <button onClick={handleAdd} className="px-3 py-1 text-sm rounded-lg text-white font-medium" style={{ backgroundColor: 'var(--accent)' }}>Add</button>
      </div>
    </div>
  )
}
