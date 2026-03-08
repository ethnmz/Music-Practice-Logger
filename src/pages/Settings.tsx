import ProfileSection from '../components/settings/ProfileSection'
import GoalSection from '../components/settings/GoalSection'
import TagManager from '../components/settings/TagManager'
import AppearanceSection from '../components/settings/AppearanceSection'
import DataSection from '../components/settings/DataSection'

export default function Settings() {
  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="font-display text-3xl font-bold text-gray-900 dark:text-white mb-8">Settings</h1>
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
