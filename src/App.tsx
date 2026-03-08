import { BrowserRouter, Routes, Route } from 'react-router-dom'
import PageShell from './components/layout/PageShell'
import Dashboard from './pages/Dashboard'
import LogSession from './pages/LogSession'
import History from './pages/History'
import Repertoire from './pages/Repertoire'
import Stats from './pages/Stats'
import Settings from './pages/Settings'
import { useTheme } from './hooks/useTheme'

function AppInner() {
  useTheme()
  return (
    <PageShell>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/log" element={<LogSession />} />
        <Route path="/log/:id" element={<LogSession />} />
        <Route path="/history" element={<History />} />
        <Route path="/repertoire" element={<Repertoire />} />
        <Route path="/stats" element={<Stats />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
    </PageShell>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppInner />
    </BrowserRouter>
  )
}
