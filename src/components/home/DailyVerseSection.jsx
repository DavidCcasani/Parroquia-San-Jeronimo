import { useEffect, useState } from 'react'
import { DAILY_VERSES, fetchHelloAoVerse } from '../../data/bibleData'
import BibleIcon from '../BibleIcon'

function getInitialQuoteIndex() {
  const now = new Date()
  const startOfYear = new Date(now.getFullYear(), 0, 0)
  const dayOfYear = Math.floor((now - startOfYear) / 86400000)
  return dayOfYear % DAILY_VERSES.length
}

function DailyVerseSection({ onOpenBible }) {
  const [quoteIndex, setQuoteIndex] = useState(getInitialQuoteIndex)
  const [verseState, setVerseState] = useState({
    index: null,
    text: '',
    translationLabel: '',
  })

  const currentQuote = DAILY_VERSES[quoteIndex]
  const isLoading = verseState.index !== quoteIndex

  useEffect(() => {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 8000)
    let isActive = true

    fetchHelloAoVerse(
      currentQuote.bookId,
      currentQuote.chapter,
      currentQuote.verse,
      controller.signal
    )
      .then(({ text, translationLabel }) => {
        if (!isActive) return
        setVerseState({ index: quoteIndex, text, translationLabel })
      })
      .catch(() => {
        if (!isActive) return
        setVerseState({
          index: quoteIndex,
          text: currentQuote.fallbackText,
          translationLabel: '',
        })
      })
      .finally(() => {
        clearTimeout(timeoutId)
      })

    return () => {
      isActive = false
      clearTimeout(timeoutId)
      controller.abort()
    }
  }, [quoteIndex, currentQuote])

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % DAILY_VERSES.length)
  }

  const displayedText =
    verseState.index === quoteIndex && verseState.text
      ? verseState.text
      : currentQuote.fallbackText

  const translationSuffix =
    verseState.index === quoteIndex && verseState.translationLabel
      ? ` · ${verseState.translationLabel}`
      : ''

  return (
    <section
      id="palabra-del-dia"
      className="max-w-7xl mx-auto px-6 sm:px-10 pb-24"
    >
      <div className="rounded-3xl border-2 border-[#c5a059]/45 bg-gradient-to-br from-[#fdfaf3] via-[#fffdfa] to-[#faf6ed] p-7 sm:p-12 shadow-sm relative overflow-hidden">
        <div className="text-center max-w-3xl mx-auto">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c5a059]">
            Palabra de Dios para Hoy
          </span>
          <h2
            style={{ fontFamily: "'Roboto Slab', serif" }}
            className="mt-2 text-2xl sm:text-3xl font-bold text-[#5e1224]"
          >
            Cita Bíblica y Reflexión Diaria
          </h2>
          <div className="mt-4 mx-auto h-0.5 w-12 bg-[#c5a059]" />
        </div>

        <div className="mt-8 max-w-3xl mx-auto">
          <div className="rounded-2xl border border-[#c5a059]/35 bg-white px-6 py-7 sm:px-10 sm:py-9 shadow-xs text-center">
            {isLoading ? (
              <div className="py-4 space-y-3" aria-live="polite">
                <div className="mx-auto h-5 w-5 rounded-full border-2 border-[#c5a059] border-t-[#5e1224] animate-spin" />
                <p className="text-sm text-slate-500">
                  Cargando cita bíblica del día...
                </p>
              </div>
            ) : (
              <>
                <blockquote
                  style={{ fontFamily: "'Roboto Slab', serif" }}
                  className="text-lg sm:text-2xl font-medium text-[#5e1224] leading-relaxed"
                >
                  &ldquo;{displayedText}&rdquo;
                </blockquote>
                <p className="mt-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] text-[#8a6233]">
                  {currentQuote.reference}
                  {translationSuffix}
                </p>
              </>
            )}

            <div className="mt-6 pt-5 border-t border-[#c5a059]/25">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                {currentQuote.motivation}
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={handleNextQuote}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#c5a059] bg-white px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#5e1224] hover:bg-[#faf6ed] transition-colors cursor-pointer shadow-xs"
            >
              <svg
                aria-hidden="true"
                className="w-4 h-4 text-[#c5a059]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="23 4 23 10 17 10" />
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10" />
              </svg>
              <span>Ver otra cita</span>
            </button>

            <button
              type="button"
              onClick={() =>
                onOpenBible?.({
                  bookId: currentQuote.bookId,
                  chapter: currentQuote.chapter,
                })
              }
              className="inline-flex items-center gap-2 rounded-full bg-[#5e1224] hover:bg-[#480d1b] border-2 border-[#c5a059] px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#c5a059] transition-colors cursor-pointer shadow-md"
            >
              <BibleIcon className="w-4 h-4" strokeWidth={2.1} />
              <span>Abrir Biblia Virtual</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default DailyVerseSection
