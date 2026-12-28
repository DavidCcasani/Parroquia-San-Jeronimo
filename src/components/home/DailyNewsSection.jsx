import { useEffect, useState } from 'react'

const SOURCES = [
  { name: 'ACI Prensa', homepage: 'https://www.aciprensa.com/', initials: 'ACI' },
  { name: 'Vatican News', homepage: 'https://www.vaticannews.va/es.html', initials: 'VN' },
]

function publicationDate(value) {
  if (!value) return 'Fecha no disponible'
  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? 'Fecha no disponible' : new Intl.DateTimeFormat('es-PE', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'America/Lima' }).format(date)
}

function DailyNewsSection() {
  const [news, setNews] = useState(null)
  const [error, setError] = useState(false)
  const [facebook, setFacebook] = useState(null)
  const [facebookStatus, setFacebookStatus] = useState('loading')
  const isPreview = import.meta.env.DEV || import.meta.env.VITE_VERCEL_ENV === 'preview'
  const showFacebook = Boolean(facebook) || isPreview

  useEffect(() => {
    const controller = new AbortController()
    fetch('/api/noticias-diarias', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`)
        return response.json()
      })
      .then((data) => setNews(data.articles))
      .catch((cause) => {
        if (cause.name !== 'AbortError') setError(true)
      })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    let timer
    async function refresh() {
      try {
        const response = await fetch('/api/facebook-latest', { signal: controller.signal })
        const data = response.ok ? await response.json() : null
        if (!controller.signal.aborted) {
          setFacebook(data?.post ?? null)
          setFacebookStatus(response.ok ? (data?.post ? 'ready' : 'empty') : 'unavailable')
        }
      } catch {
        if (!controller.signal.aborted) {
          setFacebook(null)
          setFacebookStatus('unavailable')
        }
      } finally {
        if (!controller.signal.aborted) timer = setTimeout(refresh, 300_000)
      }
    }
    refresh()
    return () => {
      controller.abort()
      clearTimeout(timer)
    }
  }, [])

  return (
    <section id="publicaciones" className="w-full bg-gradient-to-b from-[#520d1f] via-[#5e1224] to-[#420815] px-6 py-20 text-white sm:px-10" aria-label="Noticias católicas y actualidad">
      <div className="mx-auto max-w-5xl">
      <div className="mb-8 text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#c5a059]">Actualidad de la Iglesia</span>
        <h2 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">Noticias católicas</h2>
        <p className="mt-3 text-sm text-white/80">{showFacebook ? 'Noticias de ACI Prensa y Vatican News junto a las publicaciones de Facebook.' : 'Una noticia diaria de ACI Prensa y otra de Vatican News.'}</p>
        <p className="mt-3 text-sm text-white/70">Consulta el artículo completo en el sitio de cada medio.</p>
      </div>

      <div className={`grid gap-5 md:grid-cols-2 ${showFacebook ? 'lg:grid-cols-3' : 'lg:grid-cols-2'}`} aria-live="polite">
        {SOURCES.map((source) => {
          const article = news?.find((item) => item.source === source.name)
          const available = article && !article.unavailable
          return (
            <article key={source.name} className="flex min-h-48 flex-col rounded-2xl border border-[#c5a059]/35 bg-[#fffdfa] p-6 text-slate-800 shadow-lg sm:p-7">
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5e1224] text-xs font-bold text-[#c5a059]">{source.initials}</span>
                <span className="text-xs font-bold uppercase tracking-widest text-[#5e1224]">{source.name}</span>
              </div>
              {available ? (
                <>
                  {article.image && (
                    <figure className="mb-5 overflow-hidden rounded-xl bg-slate-100">
                      <img src={article.image} alt={article.title} loading="lazy" decoding="async" className="aspect-[16/9] w-full object-cover" />
                      {article.imageCredit && <figcaption className="px-2 py-1 text-[10px] text-slate-500">{article.imageCredit}</figcaption>}
                    </figure>
                  )}
                  <h4 className="font-serif text-lg font-bold leading-snug text-slate-900">{article.title}</h4>
                  <p className="mt-3 text-xs text-slate-500">Publicado el {publicationDate(article.publishedAt)}</p>
                  <a className="mt-auto pt-5 text-sm font-bold text-[#5e1224] hover:underline" href={article.url} target="_blank" rel="noopener noreferrer">
                    Leer en {source.name} <span aria-hidden="true">↗</span>
                  </a>
                </>
              ) : (
                <>
                  <p className="text-sm text-slate-600">{error || article?.unavailable ? 'No pudimos cargar la noticia de hoy.' : 'Cargando noticia…'}</p>
                  {(error || article?.unavailable) && (
                    <a className="mt-auto pt-5 text-sm font-bold text-[#5e1224] hover:underline" href={source.homepage} target="_blank" rel="noopener noreferrer">
                      Visitar {source.name} <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </>
              )}
            </article>
          )
        })}
        {showFacebook && (
          <article className="flex min-h-48 flex-col rounded-2xl border border-[#c5a059]/35 bg-[#fffdfa] p-6 text-slate-800 shadow-lg sm:p-7">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#5e1224] text-xs font-bold text-[#c5a059]">FB</span>
              <span className="text-xs font-bold uppercase tracking-widest text-[#5e1224]">{(isPreview || facebook?.preview) ? 'Facebook · Prueba' : 'Facebook parroquial'}</span>
            </div>
            {facebook?.image && (
              <img key={facebook.image} src={facebook.image} onError={event => { event.currentTarget.hidden = true }} alt="Imagen de la última publicación de Facebook" loading="lazy" decoding="async" className="mb-5 aspect-[16/9] w-full rounded-xl bg-slate-100 object-cover" />
            )}
            {!facebook && (
              <div className="mb-5 flex aspect-[16/9] w-full items-center justify-center rounded-xl border border-dashed border-[#c5a059]/50 bg-[#f7f1e8] p-4 text-center text-sm text-[#5e1224]">
                Imagen de la publicación
              </div>
            )}
            <h4 className="line-clamp-5 whitespace-pre-line wrap-anywhere font-serif text-lg font-bold leading-snug text-slate-900">
              {facebook ? (facebook.message || 'Última publicación en Facebook') : 'Vista previa de la última publicación'}
            </h4>
            {facebook ? (
              <>
                <p className="mt-3 text-xs text-slate-500">Publicado el {publicationDate(facebook.publishedAt)}</p>
                <a className="mt-auto pt-5 text-sm font-bold text-[#5e1224] hover:underline" href={facebook.url} target="_blank" rel="noopener noreferrer">
                  Ver en Facebook <span aria-hidden="true">↗</span>
                </a>
              </>
            ) : (
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {facebookStatus === 'loading' ? 'Consultando Facebook…' : facebookStatus === 'empty' ? 'La página aún no tiene publicaciones. Esta tarjeta muestra el diseño de prueba.' : 'Facebook no está disponible o no está configurado. Esta tarjeta muestra el diseño de prueba.'}
              </p>
            )}
          </article>
        )}
      </div>
      </div>
    </section>
  )
}

export default DailyNewsSection
