import { useEffect, useState } from 'react'

const images = [
  { file: 'fachada', alt: 'Fachada principal del templo de San Jerónimo' },
  { file: 'presbiterio', alt: 'Retablo dorado del presbiterio' },
  {
    src: '/imagenes/espadana-hero.jpg',
    alt: 'Torre espadaña y campanas de la Parroquia San Jerónimo',
    positionClass: 'object-[center_35%]',
  },
]

function HeroCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [paused, setPaused] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    if (paused) return
    const timer = setInterval(() => setCurrentIndex(i => (i + 1) % images.length), 5000)
    return () => clearInterval(timer)
  }, [paused])

  return (
    <section
      id="inicio"
      className="relative h-[85svh] min-h-96 sm:h-screen w-full overflow-hidden bg-black select-none"
    >
      {images.map(({ file, src, alt, positionClass }, index) => {
        const isActive = index === currentIndex
        return (
          <div
            key={file || src}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={src || '/imagenes/patrimonio/' + file + '.webp'}
              alt={alt}
              className={`h-full w-full object-cover ${positionClass || 'object-center'} transition-transform duration-[6000ms] ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
            />
          </div>
        )
      })}

      {/* Capa negra transparente encima de las imágenes principales */}
      <div className="absolute inset-0 z-20 bg-black/25 pointer-events-none" />

      <button type="button" aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}
        onClick={() => setPaused(value => !value)}
        className="absolute bottom-20 right-4 z-30 min-h-11 rounded-full bg-black/70 px-4 text-sm font-semibold text-white">
        {paused ? 'Reanudar' : 'Pausar'} · {currentIndex + 1} / {images.length}
      </button>
    </section>
  )
}

export default HeroCarousel
