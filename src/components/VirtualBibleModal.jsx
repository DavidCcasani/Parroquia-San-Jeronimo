import { useEffect, useState } from 'react'
import {
  FALLBACK_BIBLE_BOOKS,
  fetchHelloAoChapter,
  fetchTranslationBooks,
  getSpanishTranslation,
} from '../data/bibleData'
import BibleIcon from './BibleIcon'

function clampChapter(chapter, maxChapters) {
  return Math.min(Math.max(1, Number(chapter) || 1), Math.max(1, maxChapters))
}

function VirtualBibleModal({
  onClose,
  initialBookId = 'PSA',
  initialChapter = 23,
}) {
  const [selectedBookId, setSelectedBookId] = useState(initialBookId)
  const [selectedChapter, setSelectedChapter] = useState(() =>
    Math.max(1, Number(initialChapter) || 1)
  )
  const [catalogNonce, setCatalogNonce] = useState(0)
  const [chapterNonce, setChapterNonce] = useState(0)

  const [catalogState, setCatalogState] = useState({
    nonce: -1,
    translation: null,
    books: FALLBACK_BIBLE_BOOKS,
    error: '',
  })

  const [chapterState, setChapterState] = useState({
    key: '',
    data: null,
    error: '',
  })

  const isCatalogLoading = catalogState.nonce !== catalogNonce
  const translation = catalogState.translation
  const books = catalogState.books
  const oldTestament = books.filter((book) => book.testament === 'AT')
  const newTestament = books.filter((book) => book.testament === 'NT')

  const matchedBook = books.find((book) => book.id === selectedBookId)
  const activeBook = matchedBook || books[0]
  const totalChapters = activeBook.numberOfChapters
  const activeChapter = clampChapter(selectedChapter, totalChapters)

  const translationId = translation?.id || ''
  const requestKey = translationId
    ? `${translationId}:${activeBook.id}:${activeChapter}:${chapterNonce}`
    : ''

  const isLoading =
    isCatalogLoading ||
    (!catalogState.error && Boolean(requestKey) && chapterState.key !== requestKey)

  const errorMessage = catalogState.error
    ? catalogState.error
    : chapterState.key === requestKey
      ? chapterState.error
      : ''

  const chapterData =
    !catalogState.error && chapterState.key === requestKey
      ? chapterState.data
      : null

  // Cerrar con Escape y bloquear scroll del documento mientras el modal esté abierto
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  // 1. Obtener traducción española y catálogo oficial de libros con sus capítulos
  useEffect(() => {
    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)
    let isActive = true

    getSpanishTranslation(controller.signal)
      .then(async (chosenTranslation) => {
        const bookList = await fetchTranslationBooks(
          chosenTranslation.id,
          controller.signal
        )
        return { chosenTranslation, bookList }
      })
      .then(({ chosenTranslation, bookList }) => {
        if (!isActive) return
        setCatalogState({
          nonce: catalogNonce,
          translation: chosenTranslation,
          books: bookList,
          error: '',
        })
      })
      .catch(() => {
        if (!isActive) return
        setCatalogState({
          nonce: catalogNonce,
          translation: null,
          books: FALLBACK_BIBLE_BOOKS,
          error:
            'No pudimos obtener la lista de libros bíblicos. Verifica tu conexión e intenta nuevamente.',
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
  }, [catalogNonce])

  // 2. Consultar el capítulo seleccionado en la traducción elegida
  useEffect(() => {
    if (isCatalogLoading || catalogState.error || !translationId) return

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 10000)
    let isActive = true

    fetchHelloAoChapter(
      translationId,
      activeBook.id,
      activeChapter,
      controller.signal
    )
      .then((result) => {
        if (!isActive) return
        setChapterState({ key: requestKey, data: result, error: '' })
      })
      .catch(() => {
        if (!isActive) return
        setChapterState({
          key: requestKey,
          data: null,
          error:
            'No pudimos cargar este capítulo en este momento. Verifica tu conexión a internet e intenta nuevamente.',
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
  }, [
    isCatalogLoading,
    catalogState.error,
    translationId,
    activeBook.id,
    activeChapter,
    requestKey,
  ])

  const handleBookChange = (event) => {
    setSelectedBookId(event.target.value)
    setSelectedChapter(1)
  }

  const handleChapterChange = (event) => {
    setSelectedChapter(Number(event.target.value))
  }

  const handlePrevChapter = () => {
    setSelectedChapter(Math.max(1, activeChapter - 1))
  }

  const handleNextChapter = () => {
    setSelectedChapter(Math.min(totalChapters, activeChapter + 1))
  }

  const handleRetry = () => {
    if (catalogState.error || !translationId) {
      setCatalogNonce((prev) => prev + 1)
    } else {
      setChapterNonce((prev) => prev + 1)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="virtual-bible-title"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-3xl max-h-[90dvh] flex flex-col rounded-3xl border-2 border-[#c5a059] bg-[#fffdfa] text-slate-800 shadow-2xl overflow-hidden"
      >
        {/* Cabecera del modal */}
        <header className="bg-[#5e1224] text-white px-5 py-4 sm:px-7 sm:py-5 border-b-2 border-[#c5a059] flex items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-full bg-[#c5a059]/15 border border-[#c5a059] flex items-center justify-center shrink-0 text-[#c5a059]">
              <BibleIcon className="w-5 h-5" strokeWidth={2} />
            </span>
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#e9ce97] truncate">
                Sagrada Escritura · {translation?.name || 'Traducción en Español'}
              </p>
              <h2
                id="virtual-bible-title"
                style={{ fontFamily: "'Roboto Slab', serif" }}
                className="text-lg sm:text-xl font-bold text-white truncate"
              >
                Biblia Virtual
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar Biblia Virtual"
            className="w-10 h-10 rounded-full border border-[#c5a059]/60 bg-black/20 hover:bg-[#c5a059] hover:text-[#5e1224] text-white transition-colors flex items-center justify-center text-base font-bold cursor-pointer shrink-0"
          >
            ✕
          </button>
        </header>

        {/* Controles de Libro y Capítulo */}
        <div className="bg-[#fdfaf3] border-b border-[#c5a059]/35 px-5 py-4 sm:px-7 grid grid-cols-1 sm:grid-cols-[1fr_10rem] gap-3 shrink-0">
          <label className="block text-xs font-bold uppercase tracking-wider text-[#5e1224]">
            Libro
            <select
              value={activeBook.id}
              onChange={handleBookChange}
              disabled={isCatalogLoading}
              className="mt-1.5 w-full rounded-xl border border-[#c5a059]/60 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:border-[#5e1224] disabled:opacity-60"
            >
              {oldTestament.length > 0 && (
                <optgroup label="Antiguo Testamento">
                  {oldTestament.map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.name}
                    </option>
                  ))}
                </optgroup>
              )}
              {newTestament.length > 0 && (
                <optgroup label="Nuevo Testamento">
                  {newTestament.map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.name}
                    </option>
                  ))}
                </optgroup>
              )}
            </select>
          </label>

          <label className="block text-xs font-bold uppercase tracking-wider text-[#5e1224]">
            Capítulo
            <select
              value={activeChapter}
              onChange={handleChapterChange}
              disabled={isCatalogLoading}
              className="mt-1.5 w-full rounded-xl border border-[#c5a059]/60 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 focus:outline-none focus:border-[#5e1224] disabled:opacity-60"
            >
              {Array.from({ length: totalChapters }, (_, index) => {
                const chapterNumber = index + 1
                return (
                  <option key={chapterNumber} value={chapterNumber}>
                    Capítulo {chapterNumber}
                  </option>
                )
              })}
            </select>
          </label>
        </div>

        {/* Cuerpo de Lectura */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          {isLoading ? (
            <div className="py-16 flex flex-col items-center justify-center text-center gap-3">
              <span className="w-8 h-8 rounded-full border-3 border-[#c5a059] border-t-[#5e1224] animate-spin" />
              <p className="text-sm text-slate-600">
                {isCatalogLoading
                  ? 'Cargando libros y traducción en español...'
                  : `Cargando ${activeBook.name} ${activeChapter}...`}
              </p>
            </div>
          ) : errorMessage ? (
            <div className="my-8 rounded-2xl border border-[#c5a059]/50 bg-[#faf6ed] p-6 text-center space-y-4">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {errorMessage}
              </p>
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-2 rounded-full bg-[#5e1224] hover:bg-[#480d1b] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#c5a059] border border-[#c5a059] transition-colors cursor-pointer"
              >
                Reintentar
              </button>
            </div>
          ) : chapterData ? (
            <article className="space-y-4">
              <div className="pb-3 border-b border-[#c5a059]/30 flex items-baseline justify-between gap-2">
                <h3
                  style={{ fontFamily: "'Roboto Slab', serif" }}
                  className="text-xl sm:text-2xl font-bold text-[#5e1224]"
                >
                  {chapterData.bookName} {chapterData.chapter}
                </h3>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#8a6233]">
                  {chapterData.verses.length} versículos
                </span>
              </div>

              <ol className="space-y-3.5 text-[15px] sm:text-base leading-relaxed text-slate-800">
                {chapterData.verses.map((item) => (
                  <li key={item.number} className="space-y-1.5">
                    {item.heading && (
                      <h4 className="pt-2 text-xs font-bold uppercase tracking-wider text-[#8a6233]">
                        {item.heading}
                      </h4>
                    )}
                    <p>
                      <sup className="mr-1.5 font-bold text-xs text-[#5e1224]">
                        {item.number}
                      </sup>
                      <span>{item.text}</span>
                    </p>
                  </li>
                ))}
              </ol>
            </article>
          ) : null}
        </div>

        {/* Pie con navegación entre capítulos */}
        <footer className="bg-[#fdfaf3] border-t border-[#c5a059]/35 px-5 py-3.5 sm:px-7 flex items-center justify-between gap-3 shrink-0">
          <button
            type="button"
            onClick={handlePrevChapter}
            disabled={activeChapter <= 1 || isCatalogLoading}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#c5a059]/60 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#5e1224] hover:bg-[#faf6ed] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <span>&larr;</span>
            <span>Anterior</span>
          </button>

          <span className="text-xs font-semibold text-slate-600 text-center">
            {activeBook.name} · {activeChapter} / {totalChapters}
          </span>

          <button
            type="button"
            onClick={handleNextChapter}
            disabled={activeChapter >= totalChapters || isCatalogLoading}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#5e1224] hover:bg-[#480d1b] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#c5a059] border border-[#c5a059] disabled:opacity-40 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <span>Siguiente</span>
            <span>&rarr;</span>
          </button>
        </footer>
      </div>
    </div>
  )
}

export default VirtualBibleModal
