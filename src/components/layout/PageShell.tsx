import Sidebar from './Sidebar'
import BottomNav from './BottomNav'

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar />
      <main className="flex-1 pb-20 md:pb-6">
        {children}
      </main>
      <BottomNav />
    </div>
  )
}
