import { useState } from 'react'

const CATEGORIES = ['Spots', 'Documentales', 'Charlas']

const AUDIOVISUAL_VIDEOS = [
  {
    id: 'WCe4nQ8bFJ4',
    category: 'Spots',
    title: 'Semana Santa 2025',
    url: 'https://youtu.be/WCe4nQ8bFJ4',
  },
  {
    id: '4Fs_unap6-E',
    category: 'Spots',
    title: 'Spot de Reyes 2026',
    url: 'https://youtu.be/4Fs_unap6-E',
  },
  {
    id: 'wM9eooSAlbw',
    category: 'Spots',
    title: 'Semana Santa 2026',
    url: 'https://youtu.be/wM9eooSAlbw',
  },
  {
    id: 'hPUR5m5jjjw',
    category: 'Spots',
    title: 'Semana Santa 2024',
    url: 'https://youtu.be/hPUR5m5jjjw',
  },
  {
    id: 'KWgEIUvzWpc',
    category: 'Spots',
    title: 'Semana Santa 2023',
    url: 'https://youtu.be/KWgEIUvzWpc',
  },
  {
    id: 'fsE5ztCrsj0',
    category: 'Spots',
    title: 'Semana Santa 2022',
    url: 'https://youtu.be/fsE5ztCrsj0',
  },
  {
    id: 'vdsK8eVEbN8',
    category: 'Spots',
    title: 'Semana Santa 2021',
    url: 'https://youtu.be/vdsK8eVEbN8',
  },
  {
    id: '9E03i2aHcyI',
    category: 'Documentales',
    title: 'Parroquia San Jerónimo',
    url: 'https://youtu.be/9E03i2aHcyI',
  },
  {
    id: '-wafwvcVnlU',
    category: 'Spots',
    title: 'Corpus Christi 2022',
    url: 'https://youtu.be/-wafwvcVnlU',
  },
]

function AudiovisualesSection() {
  const [active, setActive] = useState(0)
  const videos = AUDIOVISUAL_VIDEOS.filter(video => video.category === CATEGORIES[active])

  function handleKeyDown(event, index) {
    const count = CATEGORIES.length
    const next = {
      ArrowRight: (index + 1) % count,
      ArrowLeft: (index + count - 1) % count,
      Home: 0,
      End: count - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setActive(next)
    event.currentTarget.parentElement.children[next].focus()
  }

  return (
    <>
      <div
        role="tablist"
        aria-label="Audiovisuales"
        className="mx-auto mb-8 flex w-fit max-w-full overflow-x-auto rounded-xl border border-[#c5a059]/50 bg-[#faf6ed] p-1"
      >
        {CATEGORIES.map((category, index) => (
          <button
            key={category}
            type="button"
            role="tab"
            id={`video-tab-${index}`}
            aria-selected={active === index}
            aria-controls={`video-panel-${index}`}
            tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => handleKeyDown(event, index)}
            className="min-h-11 shrink-0 cursor-pointer rounded-lg px-2 text-xs font-semibold text-[#5e1224] transition-colors hover:bg-[#c5a059]/15 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#c5a059] aria-selected:bg-[#5e1224] aria-selected:text-white sm:px-6 sm:text-base"
          >
            {category}
          </button>
        ))}
      </div>
      {CATEGORIES.map((category, index) => (
        <div
          key={category}
          role="tabpanel"
          id={`video-panel-${index}`}
          aria-labelledby={`video-tab-${index}`}
          hidden={active !== index}
          tabIndex={0}
        >
          {active === index && (
            videos.length ? <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              {videos.map(video => <VideoCard key={video.id} video={video} />)}
            </div> : (
              <p className="py-10 text-center text-slate-600">
                Aún no hay {category.toLowerCase()} disponibles.
              </p>
            )
          )}
        </div>
      ))}
    </>
  )
}

function VideoCard({ video }) {
  return (
    <div
      className="rounded-2xl overflow-hidden border-2 border-[#c5a059]/40 bg-white shadow-sm hover:border-[#5e1224] hover:shadow-xl transition-all flex flex-col"
    >
      <div className="relative w-full aspect-video bg-black">
        <iframe
          loading="lazy"
          src={`https://www.youtube.com/embed/${video.id}`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="w-full h-full border-0"
        />
      </div>
      <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 bg-white">
        <h3
          style={{ fontFamily: "'Roboto Slab', serif" }}
          className="text-base sm:text-lg font-bold text-[#5e1224]"
        >
          {video.title}
        </h3>
        <a
          href={video.url}
          target="_blank"
          rel="noreferrer"
          className="text-xs font-semibold text-[#85661f] hover:text-[#5e1224] transition-colors shrink-0"
        >
          Ver en YouTube &rarr;
        </a>
      </div>
    </div>
  )
}

export default AudiovisualesSection
