import { useState, useEffect } from 'react'
import PageShell from '../components/PageShell'

const GALLERY_IMAGES = [
  '/imagenes/imagenes galeria/JULIO-3.jpg',
  '/imagenes/imagenes galeria/39.jpg',
  '/imagenes/imagenes galeria/52.jpg',
  '/imagenes/imagenes galeria/54.jpg',
  '/imagenes/imagenes galeria/img007.jpg',
  '/imagenes/imagenes galeria/img027.jpg',
  '/imagenes/imagenes galeria/img051.jpg',
  '/imagenes/imagenes galeria/img052.jpg',
  '/imagenes/imagenes galeria/img053.jpg',
  '/imagenes/imagenes galeria/img070.jpg',
  '/imagenes/imagenes galeria/img074.jpg',
  '/imagenes/imagenes galeria/img094.jpg',
  '/imagenes/imagenes galeria/img121.jpg',
  '/imagenes/imagenes galeria/img122.jpg',
  '/imagenes/imagenes galeria/img124.jpg',
  '/imagenes/imagenes galeria/img128.jpg',
  '/imagenes/imagenes galeria/img129.jpg',
  '/imagenes/imagenes galeria/img168.jpg',
  '/imagenes/imagenes galeria/img174.jpg',
  '/imagenes/imagenes galeria/img187.jpg',
  '/imagenes/imagenes galeria/img223.jpg',
  '/imagenes/imagenes galeria/img224.jpg',
  '/imagenes/imagenes galeria/img228.jpg',
  '/imagenes/imagenes galeria/img248.jpg',
  '/imagenes/imagenes galeria/img255.jpg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.30 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.31 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.32 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.33 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.33 PM (1).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.34 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.35 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.35 PM (1).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.36 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.36 PM (1).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.39 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.39 PM (1).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.40 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.40 PM (1).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.40 PM (2).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.41 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.41 PM (1).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.41 PM (2).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.41 PM (3).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.42 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.42 PM (1).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.43 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.43 PM (1).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.43 PM (2).jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.44 PM.jpeg',
  '/imagenes/imagenes galeria/WhatsApp Image 2026-12-11 at 5.45.44 PM (1).jpeg',
]
const PREVIEW_COUNT = 12

function GaleriaPage() {
  const [selectedIndex, setSelectedIndex] = useState(null)
  const [showAll, setShowAll] = useState(false)
  const visibleImages = showAll ? GALLERY_IMAGES : GALLERY_IMAGES.slice(0, PREVIEW_COUNT)

  // Navegación con teclado en el modal (Escape, Flecha Izquierda, Flecha Derecha)
  useEffect(() => {
    if (selectedIndex === null) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedIndex(null)
      } else if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) => (prev + 1) % visibleImages.length)
      } else if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) => (prev - 1 + visibleImages.length) % visibleImages.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedIndex, visibleImages.length])

  return (
    <PageShell title="Galería">
      {/* Lightbox / Modal a pantalla completa (Sin texto) */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 select-none animate-in fade-in duration-200"
          onClick={() => setSelectedIndex(null)}
        >
          {/* Botón cerrar */}
          <button
            type="button"
            onClick={() => setSelectedIndex(null)}
            className="absolute top-5 right-5 w-11 h-11 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#5e1224] transition-colors cursor-pointer text-lg font-bold z-50 border border-white/20"
            aria-label="Cerrar"
          >
            ✕
          </button>

          {/* Flecha anterior */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedIndex((prev) => (prev - 1 + visibleImages.length) % visibleImages.length)
            }}
            className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#5e1224] transition-colors cursor-pointer text-xl z-50 border border-white/20"
            aria-label="Anterior"
          >
            &#8249;
          </button>

          {/* Flecha siguiente */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              setSelectedIndex((prev) => (prev + 1) % visibleImages.length)
            }}
            className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#5e1224] transition-colors cursor-pointer text-xl z-50 border border-white/20"
            aria-label="Siguiente"
          >
            &#8250;
          </button>

          {/* Imagen completa sin recortes ni texto */}
          <div
            className="relative max-w-5xl max-h-[90vh] flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={visibleImages[selectedIndex]}
              alt=""
              className="max-w-full max-h-[90vh] w-auto h-auto object-contain rounded-xl shadow-2xl border border-white/20"
            />
          </div>
        </div>
      )}

      {/* Galería Fotográfica: Masonry responsivo, solo imágenes sin texto */}
      <div className="relative">
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-5 space-y-5">
          {visibleImages.map((src, index) => (
            <button
              type="button"
              key={src}
              onClick={() => setSelectedIndex(index)}
              aria-label={`Ver foto ${index + 1}`}
              className="break-inside-avoid group relative block w-full rounded-2xl overflow-hidden border-2 border-[#c5a059]/40 hover:border-[#5e1224] bg-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e1224]"
            >
              <img
                src={src}
                alt=""
                loading="lazy"
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-500 block"
              />
              {/* Overlay sutil al pasar el mouse */}
              <span className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <span className="w-10 h-10 rounded-full bg-white/90 text-[#5e1224] flex items-center justify-center shadow-lg">
                  <svg
                    className="w-4 h-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="15 3 21 3 21 9" />
                    <polyline points="9 21 3 21 3 15" />
                    <line x1="21" y1="3" x2="14" y2="10" />
                    <line x1="3" y1="21" x2="10" y2="14" />
                  </svg>
                </span>
              </span>
            </button>
          ))}
        </div>
        {!showAll && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-48 sm:h-64 bg-gradient-to-b from-transparent via-white/75 to-white"
          />
        )}
      </div>
      {!showAll && (
        <div className="relative z-10 -mt-4 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="rounded-full bg-[#5e1224] px-8 py-3 text-sm font-semibold text-white shadow-lg transition-colors hover:bg-[#7a1c33] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e1224] cursor-pointer"
          >
            Cargar todas las fotos
          </button>
        </div>
      )}
    </PageShell>
  )
}

export default GaleriaPage
