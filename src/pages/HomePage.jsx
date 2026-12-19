import MassSchedulesSection from '../components/home/MassSchedulesSection'
import DailyVerseSection from '../components/home/DailyVerseSection'
import DailyNewsSection from '../components/home/DailyNewsSection'
import LocationContactSection from '../components/home/LocationContactSection'

function HomePage({ onOpenBible }) {
  return (
    <main className="w-full bg-white text-slate-800 flex-1">
      <MassSchedulesSection />
      <DailyVerseSection onOpenBible={onOpenBible} />
      <DailyNewsSection />
      <LocationContactSection />
    </main>
  )
}

export default HomePage
