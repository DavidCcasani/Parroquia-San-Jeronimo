import PageShell from '../components/PageShell'
import AudiovisualesSection from '../components/publicaciones/AudiovisualesSection'
import DailyNewsSection from '../components/home/DailyNewsSection'

function PublicacionesPage({ activePublicacion }) {
  if (activePublicacion !== 'audiovisuales') return <DailyNewsSection />
  return <PageShell title="Publicaciones"><AudiovisualesSection /></PageShell>
}

export default PublicacionesPage
