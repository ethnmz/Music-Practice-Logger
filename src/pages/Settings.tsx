import ProfileSection from '../components/settings/ProfileSection'
import GoalSection from '../components/settings/GoalSection'
import TagManager from '../components/settings/TagManager'
import AppearanceSection from '../components/settings/AppearanceSection'
import DataSection from '../components/settings/DataSection'

export default function Settings() {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 style={{ fontSize: '2.25rem', fontWeight: 700, color: 'var(--text)', lineHeight: 1.1, fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif", marginBottom: '2rem' }}>Settings</h1>
      <div className="flex flex-col gap-4">
        <ProfileSection />
        <AppearanceSection />
        <GoalSection />
        <TagManager />
        <DataSection />
      </div>
    </div>
  )
}
