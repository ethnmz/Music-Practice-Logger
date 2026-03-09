import Sidebar from './Sidebar'
import BottomNav from './BottomNav'

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen" style={{ backgroundColor: 'var(--bg)' }}>
      <Sidebar />
      <main className="flex-1 pb-20 md:pb-6 min-w-0">
        {children}
      </main>
      <BottomNav />
    </div>
  )
}
