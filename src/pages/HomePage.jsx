import MassSchedulesSection from '../components/home/MassSchedulesSection'
import DailyVerseSection from '../components/home/DailyVerseSection'
import FeaturedPostsSection from '../components/home/FeaturedPostsSection'
import LocationContactSection from '../components/home/LocationContactSection'

function HomePage({ onNavigate, onOpenBible }) {
  return (
    <main className="w-full bg-white text-slate-800 flex-1">
      <MassSchedulesSection />
      <DailyVerseSection onOpenBible={onOpenBible} />
      <FeaturedPostsSection onNavigate={onNavigate} />
      <LocationContactSection />
    </main>
  )
}

export default HomePage
