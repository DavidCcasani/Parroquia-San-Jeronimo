import { useEffect, useRef, useState } from 'react'
import { normalizePath, resolveRouteInfo } from './constants/routes'
import useDynamicSeo from './hooks/useDynamicSeo'
import IntroCurtain from './components/IntroCurtain'
import HeroCarousel from './components/HeroCarousel'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FloatingBubbles from './components/FloatingBubbles'
import VirtualBibleModal from './components/VirtualBibleModal'
import HomePage from './pages/HomePage'
import TramitesPage from './pages/TramitesPage'
import HistoriaPage from './pages/HistoriaPage'
import PublicacionesPage from './pages/PublicacionesPage'
import ServiciosPage from './pages/ServiciosPage'
import GaleriaPage from './pages/GaleriaPage'
import FestividadesPage from './pages/FestividadesPage'
import GruposParroquialesPage from './pages/GruposParroquialesPage'

const PAGE_COMPONENTS = {
  '/tramites': TramitesPage,
  '/historia': HistoriaPage,
  '/publicaciones': PublicacionesPage,
  '/servicios': ServiciosPage,
  '/galeria': GaleriaPage,
  '/festividades': FestividadesPage,
  '/comunidad': GruposParroquialesPage,
  '/grupos-parroquiales': GruposParroquialesPage,
}

function App() {
  const [isNavAtTop, setIsNavAtTop] = useState(false)
  const [isCurtainUp, setIsCurtainUp] = useState(false)
  const [curtainDuration, setCurtainDuration] = useState(1000)
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  )
  const [bibleModal, setBibleModal] = useState({
    isOpen: false,
    bookId: 'PSA',
    chapter: 23,
  })
  const navRef = useRef(null)
  const routeSwapTimeoutRef = useRef(null)
  const curtainUpTimeoutRef = useRef(null)

  const isHome = currentPath === '/'
  const routeInfo = resolveRouteInfo(currentPath)

  // Sincronizar dinámicamente título, canonical, descripción y Open Graph en la SPA
  useDynamicSeo(currentPath)

  // Sincronizar la barra de direcciones si el usuario entró a /tramites o /historia sin sub-ruta
  useEffect(() => {
    if (window.location.pathname !== currentPath) {
      window.history.replaceState({}, '', currentPath)
    }
  }, [currentPath])

  const clearCurtainTimers = () => {
    if (routeSwapTimeoutRef.current) clearTimeout(routeSwapTimeoutRef.current)
    if (curtainUpTimeoutRef.current) clearTimeout(curtainUpTimeoutRef.current)
  }

  const navigate = (e, to) => {
    if (e && e.preventDefault) e.preventDefault()
    const target = normalizePath(to)
    if (target === currentPath) return

    clearCurtainTimers()
    // 1. Baja el telón rápido sobre la vista actual
    const isCreationTarget = target === '/historia/creacion'
    const dropMs = isCreationTarget ? 250 : 500
    const holdMs = isCreationTarget ? 50 : 150
    const liftMs = isCreationTarget ? 400 : 800

    setCurtainDuration(dropMs)
    setIsCurtainUp(false)

    // 2. Cuando el telón ya cubrió toda la pantalla, cambia la ruta por detrás
    routeSwapTimeoutRef.current = setTimeout(() => {
      window.history.pushState({}, '', target)
      setCurrentPath(target)
      window.scrollTo({ top: 0, behavior: 'instant' })
    }, dropMs)

    // 3. Sube el telón revelando la nueva ruta
    curtainUpTimeoutRef.current = setTimeout(() => {
      setCurtainDuration(liftMs)
      setIsCurtainUp(true)
    }, dropMs + holdMs)
  }

  useEffect(() => {
    const onPopState = () => {
      const target = normalizePath(window.location.pathname)
      clearCurtainTimers()
      const isCreationTarget = target === '/historia/creacion'
      const dropMs = isCreationTarget ? 250 : 450
      const holdMs = isCreationTarget ? 50 : 150
      const liftMs = isCreationTarget ? 400 : 750

      setCurtainDuration(dropMs)
      setIsCurtainUp(false)

      routeSwapTimeoutRef.current = setTimeout(() => {
        setCurrentPath(target)
        window.scrollTo({ top: 0, behavior: 'instant' })
      }, dropMs)

      curtainUpTimeoutRef.current = setTimeout(() => {
        setCurtainDuration(liftMs)
        setIsCurtainUp(true)
      }, dropMs + holdMs)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  useEffect(() => {
    const isCreationPage = normalizePath(window.location.pathname) === '/historia/creacion'
    curtainUpTimeoutRef.current = setTimeout(() => {
      setCurtainDuration(isCreationPage ? 400 : 1000)
      setIsCurtainUp(true)
    }, isCreationPage ? 100 : 1100)
    return () => clearCurtainTimers()
  }, [])

  useEffect(() => {
    if (!isHome) return

    const handleScroll = () => {
      if (!navRef.current) return
      const rect = navRef.current.getBoundingClientRect()
      setIsNavAtTop(rect.top <= 4)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [isHome])

  const navIsWhite = !isHome || isNavAtTop
  const revealNav = () => {
    if (!isHome || !navRef.current) return
    const navTop = navRef.current.getBoundingClientRect().top
    if (navTop > 4) {
      window.scrollTo({ top: window.scrollY + navTop, behavior: 'smooth' })
    }
  }
  const openBibleModal = ({ bookId = 'PSA', chapter = 23 } = {}) => {
    setBibleModal({ isOpen: true, bookId, chapter })
  }
  const closeBibleModal = () => {
    setBibleModal((prev) => ({ ...prev, isOpen: false }))
  }
  const ActivePage = PAGE_COMPONENTS[routeInfo.baseRoute]

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <IntroCurtain isCurtainUp={isCurtainUp} durationMs={curtainDuration} />

      {isHome && <HeroCarousel />}

      <Navbar
        navRef={navRef}
        isHome={isHome}
        navIsWhite={navIsWhite}
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenSubmenu={revealNav}
      />

      {isHome ? (
        <HomePage onNavigate={navigate} onOpenBible={openBibleModal} />
      ) : ActivePage ? (
        <ActivePage
          onNavigate={navigate}
          activeChapter={routeInfo.activeChapter}
          activeTab={routeInfo.activeTab}
          activePublicacion={routeInfo.activePublicacion}
          activeServicio={routeInfo.activeServicio}
          activeComunidad={routeInfo.activeComunidad}
        />
      ) : (
        <HomePage onNavigate={navigate} onOpenBible={openBibleModal} />
      )}

      <Footer onNavigate={navigate} />
      <FloatingBubbles onOpenBible={openBibleModal} />
      {bibleModal.isOpen && (
        <VirtualBibleModal
          key={`${bibleModal.bookId}-${bibleModal.chapter}`}
          onClose={closeBibleModal}
          initialBookId={bibleModal.bookId}
          initialChapter={bibleModal.chapter}
        />
      )}
    </div>
  )
}

export default App
