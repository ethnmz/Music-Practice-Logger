import { useEffect } from 'react'

interface Props {
  badge: { emoji: string; label: string; description: string }
  onClose: () => void
}

export default function BadgeToast({ badge, onClose }: Props) {
  useEffect(() => {
    const t = setTimeout(onClose, 5000)
    return () => clearTimeout(t)
  }, [])

  return (
    <div className="fixed bottom-24 md:bottom-6 right-6 z-50 bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-2xl border border-gray-200 dark:border-gray-700 max-w-xs animate-[slideUp_0.3s_ease-out]">
      <div className="flex items-center gap-3">
        <span className="text-3xl">{badge.emoji}</span>
        <div>
          <p className="font-bold text-gray-900 dark:text-white text-sm">Badge Unlocked!</p>
          <p className="font-semibold text-sm" style={{ color: 'var(--accent)' }}>{badge.label}</p>
          <p className="text-xs text-gray-500 dark:text-gray-400">{badge.description}</p>
        </div>
        <button onClick={onClose} className="ml-auto text-gray-400 hover:text-gray-600 text-lg leading-none">×</button>
      </div>
    </div>
  )
}
