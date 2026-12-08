import { useEffect, useState } from 'react'

const images = [
  { file: 'fachada', alt: 'Fachada principal del templo de San Jerónimo' },
  { file: 'presbiterio', alt: 'Retablo dorado del presbiterio' },
  { file: 'pintura-mural', alt: 'Motivos florales pintados en el arco del coro' },
  { file: 'campanario', alt: 'Torre de piedra con sus campanas' },
  { file: 'altar-crucificado', alt: 'Imagen de Cristo crucificado en un altar lateral' },
  { file: 'portada-interior', alt: 'Portada de piedra vista desde la nave del templo' },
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
      {images.map(({ file, alt }, index) => {
        const isActive = index === currentIndex
        return (
          <div
            key={file}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            <img
              src={'/imagenes/patrimonio/' + file + '.webp'}
              alt={alt}
              className={`h-full w-full object-cover transition-transform duration-[6000ms] ease-out ${
                isActive ? 'scale-105' : 'scale-100'
              }`}
            />
          </div>
        )
      })}

      {/* Capa negra transparente encima de las imágenes principales */}
      <div className="absolute inset-0 z-20 bg-black/25 pointer-events-none" />

      {/* Cuadro grande del Párroco con el marco antiguo tallado en la parte izquierda encima del carrusel */}
      <div className="absolute left-4 sm:left-10 lg:left-14 bottom-20 sm:top-1/2 sm:-translate-y-1/2 sm:bottom-auto z-30 w-36 sm:w-56 lg:w-72 flex flex-col items-center">
        {/* Contenedor con la proporción exacta del marco (785x1024) */}
        <div className="relative w-full aspect-[785/1024] drop-shadow-[0_25px_45px_rgba(0,0,0,0.85)]">
          {/* Fotografía vertical encajada exactamente dentro de la ventana interior del marco */}
          <div
            style={{
              top: '12.2%',
              bottom: '11.8%',
              left: '15.2%',
              right: '14.5%',
            }}
            className="absolute overflow-hidden bg-stone-900"
          >
            <img
              src="/imagenes/parrocos/parroco-actual-portada.jpg"
              alt="P. Moisés Rojas Alcarraz"
              className="w-full h-full object-cover object-top block"
            />
            {/* Sombra interior realista que proyecta el marco sobre el lienzo */}
            <div
              style={{
                boxShadow: 'inset 0 0 28px rgba(0,0,0,0.65)',
              }}
              className="absolute inset-0 pointer-events-none"
            />

            {/* Placa con el nombre en la parte inferior interna del retrato */}
            <div
              style={{
                background:
                  'linear-gradient(180deg, rgba(43,9,18,0.88) 0%, rgba(22,4,9,0.95) 100%)',
              }}
              className="absolute bottom-2.5 inset-x-3 py-1.5 px-3 rounded border border-[#c5a059]/80 text-center shadow-lg backdrop-blur-xs"
            >
              <p
                style={{ fontFamily: "'Roboto Slab', serif" }}
                className="text-xs sm:text-sm md:text-base font-bold text-[#f3d999] tracking-wide leading-tight drop-shadow"
              >
                P. Moisés Rojas Alcarraz
              </p>
            </div>
          </div>

          {/* Imagen PNG del marco antiguo superpuesta al frente */}
          <img
            src="/imagenes/marco-antiguo.png"
            alt="Marco colonial antiguo"
            className="relative z-10 w-full h-full object-contain pointer-events-none select-none block"
          />
        </div>
      </div>
      <button type="button" aria-label={paused ? 'Reanudar carrusel' : 'Pausar carrusel'}
        onClick={() => setPaused(value => !value)}
        className="absolute bottom-20 right-4 z-30 min-h-11 rounded-full bg-black/70 px-4 text-sm font-semibold text-white">
        {paused ? 'Reanudar' : 'Pausar'} · {currentIndex + 1} / {images.length}
      </button>
    </section>
  )
}

export default HeroCarousel
