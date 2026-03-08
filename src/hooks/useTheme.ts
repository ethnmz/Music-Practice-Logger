import { useEffect } from 'react'
import { useSettingsStore } from '../stores/settingsStore'

export function useTheme() {
  const { settings } = useSettingsStore()

  useEffect(() => {
    const root = document.documentElement
    // Set theme class
    if (settings.theme === 'dark') {
      root.classList.add('dark')
    } else if (settings.theme === 'light') {
      root.classList.remove('dark')
    } else {
      // system
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      root.classList.toggle('dark', prefersDark)
    }
    // Set accent color CSS variable
    root.style.setProperty('--accent', settings.accentColor)
    // Derive a darker accent for hover states
    root.style.setProperty('--accent-dark', settings.accentColor + 'cc')
    // Font size
    root.classList.remove('text-sm-base', 'text-md-base', 'text-lg-base')
    if (settings.fontSize === 'sm') root.style.fontSize = '14px'
    else if (settings.fontSize === 'lg') root.style.fontSize = '18px'
    else root.style.fontSize = '16px'
  }, [settings.theme, settings.accentColor, settings.fontSize])
}
