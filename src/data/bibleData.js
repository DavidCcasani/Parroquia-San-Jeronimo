export const HELLOAO_API_BASE = 'https://bible.helloao.org/api'

const NT_BOOK_IDS = new Set([
  'MAT', 'MRK', 'LUK', 'JHN', 'ACT', 'ROM', '1CO', '2CO', 'GAL', 'EPH',
  'PHP', 'COL', '1TH', '2TH', '1TI', '2TI', 'TIT', 'PHM', 'HEB', 'JAS',
  '1PE', '2PE', '1JN', '2JN', '3JN', 'JUD', 'REV',
])

export const FALLBACK_BIBLE_BOOKS = [
  { id: 'GEN', name: 'Génesis', testament: 'AT', numberOfChapters: 50, order: 1 },
  { id: 'EXO', name: 'Éxodo', testament: 'AT', numberOfChapters: 40, order: 2 },
  { id: 'PSA', name: 'Salmos', testament: 'AT', numberOfChapters: 150, order: 19 },
  { id: 'PRO', name: 'Proverbios', testament: 'AT', numberOfChapters: 31, order: 20 },
  { id: 'ISA', name: 'Isaías', testament: 'AT', numberOfChapters: 66, order: 23 },
  { id: 'MAT', name: 'Mateo', testament: 'NT', numberOfChapters: 28, order: 40 },
  { id: 'MRK', name: 'Marcos', testament: 'NT', numberOfChapters: 16, order: 41 },
  { id: 'LUK', name: 'Lucas', testament: 'NT', numberOfChapters: 24, order: 42 },
  { id: 'JHN', name: 'Juan', testament: 'NT', numberOfChapters: 21, order: 43 },
  { id: 'ACT', name: 'Hechos', testament: 'NT', numberOfChapters: 28, order: 44 },
  { id: 'ROM', name: 'Romanos', testament: 'NT', numberOfChapters: 16, order: 45 },
  { id: '1CO', name: '1 Corintios', testament: 'NT', numberOfChapters: 16, order: 46 },
  { id: 'PHP', name: 'Filipenses', testament: 'NT', numberOfChapters: 4, order: 50 },
  { id: 'REV', name: 'Apocalipsis', testament: 'NT', numberOfChapters: 22, order: 66 },
]

export const DAILY_VERSES = [
  {
    bookId: 'PSA',
    chapter: 23,
    verse: 1,
    reference: 'Salmos 23:1',
    fallbackText: 'Jehová es mi pastor; nada me faltará.',
    motivation: 'Camina hoy con serenidad: el Señor guía tus pasos y sostiene cada necesidad de tu familia.',
  },
  {
    bookId: 'PHP',
    chapter: 4,
    verse: 13,
    reference: 'Filipenses 4:13',
    fallbackText: 'Todo lo puedo en Cristo que me fortalece.',
    motivation: 'Cuando la jornada parezca exigente, recuerda que tu verdadera fuerza nace de la gracia de Cristo.',
  },
  {
    bookId: 'JOS',
    chapter: 1,
    verse: 9,
    reference: 'Josué 1:9',
    fallbackText: 'Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.',
    motivation: 'Avanza con valentía y esperanza; Dios camina contigo en cada decisión y proyecto.',
  },
  {
    bookId: 'MAT',
    chapter: 11,
    verse: 28,
    reference: 'Mateo 11:28',
    fallbackText: 'Venid a mí todos los que estáis trabajados y cargados, y yo os haré descansar.',
    motivation: 'Entrega tus preocupaciones en oración y encuentra en el Señor el descanso que renueva el alma.',
  },
  {
    bookId: 'JHN',
    chapter: 3,
    verse: 16,
    reference: 'Juan 3:16',
    fallbackText: 'Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.',
    motivation: 'Eres profundamente amado por Dios; deja que su misericordia ilumine hoy tu hogar y tu comunidad.',
  },
  {
    bookId: 'PRO',
    chapter: 3,
    verse: 5,
    reference: 'Proverbios 3:5',
    fallbackText: 'Fíate de Jehová de todo tu corazón, y no te apoyes en tu propia prudencia.',
    motivation: 'Confía en la providencia divina incluso cuando el camino no parezca del todo claro.',
  },
  {
    bookId: 'ISA',
    chapter: 41,
    verse: 10,
    reference: 'Isaías 41:10',
    fallbackText: 'No temas, porque yo estoy contigo; no desmayes, porque yo soy tu Dios que te esfuerzo; siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.',
    motivation: 'En los momentos de incertidumbre, Dios mismo te toma de la mano y fortalece tu corazón.',
  },
  {
    bookId: 'ROM',
    chapter: 8,
    verse: 28,
    reference: 'Romanos 8:28',
    fallbackText: 'Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados.',
    motivation: 'Confía en que Dios transforma cada etapa de nuestra historia en semilla de bien y esperanza.',
  },
  {
    bookId: 'PSA',
    chapter: 46,
    verse: 1,
    reference: 'Salmos 46:1',
    fallbackText: 'Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.',
    motivation: 'El Señor es refugio seguro en la tormenta; acude a Él con confianza filial.',
  },
  {
    bookId: '1CO',
    chapter: 13,
    verse: 13,
    reference: '1 Corintios 13:13',
    fallbackText: 'Y ahora permanecen la fe, la esperanza y el amor, estos tres; pero el mayor de ellos es el amor.',
    motivation: 'Que cada gesto de servicio hoy sea reflejo vivo de la caridad que nos une como hermanos.',
  },
]

let cachedSpanishTranslation = null
let pendingTranslationPromise = null
const booksCacheByTranslation = new Map()

function scoreSpanishTranslation(translation) {
  const haystack = [
    translation.id,
    translation.shortName,
    translation.name,
    translation.englishName,
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()

  let score = 0
  const bookCount = Number(translation.numberOfBooks) || 0
  if (bookCount >= 66) score += 1000
  else if (bookCount >= 27) score += 200

  if (/reina[\s_-]*valera|rv\s*19|r09|rvr|sparv/.test(haystack)) score += 600
  if (/1909|1960|r09/.test(haystack)) score += 100
  if (/cat[oó]lic|torres\s*amat|jerusal[eé]n|latinoamericana|sagradas\s*escrituras/.test(haystack)) {
    score += 400
  }
  if (/biblia|libre|vbl|blm|sencillo|palabra|nvi|dhh|pdt/.test(haystack)) score += 150

  return score
}

async function fetchJson(url, signal) {
  const response = await fetch(url, { signal })
  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`)
  }
  return response.json()
}

/**
 * Consulta available_translations.json y elige automáticamente la mejor traducción en español.
 */
export async function getSpanishTranslation(signal) {
  if (cachedSpanishTranslation) return cachedSpanishTranslation

  if (!pendingTranslationPromise) {
    pendingTranslationPromise = fetchJson(`${HELLOAO_API_BASE}/available_translations.json`, signal)
      .then((data) => {
        const all = Array.isArray(data) ? data : data?.translations || []
        const spanish = all.filter(
          (item) => typeof item?.language === 'string' && item.language.toLowerCase() === 'spa'
        )

        if (spanish.length === 0) {
          throw new Error('No se encontraron traducciones en español disponibles')
        }

        const sorted = [...spanish].sort(
          (a, b) => scoreSpanishTranslation(b) - scoreSpanishTranslation(a)
        )
        const chosen = sorted[0]

        cachedSpanishTranslation = {
          id: chosen.id,
          name: chosen.name || chosen.englishName || chosen.id,
          shortName: chosen.shortName || chosen.id,
        }
        return cachedSpanishTranslation
      })
      .finally(() => {
        pendingTranslationPromise = null
      })
  }

  return pendingTranslationPromise
}

/**
 * Obtiene la lista dinámica de libros y sus capítulos para una traducción de HelloAO.
 */
export async function fetchTranslationBooks(translationId, signal) {
  if (booksCacheByTranslation.has(translationId)) {
    return booksCacheByTranslation.get(translationId)
  }

  const data = await fetchJson(
    `${HELLOAO_API_BASE}/${encodeURIComponent(translationId)}/books.json`,
    signal
  )
  const rawBooks = Array.isArray(data) ? data : data?.books || []

  const normalized = rawBooks
    .filter((book) => book && book.id && Number(book.numberOfChapters) > 0)
    .map((book, idx) => ({
      id: book.id,
      name: book.commonName || book.name || book.title || book.id,
      testament: NT_BOOK_IDS.has(String(book.id).toUpperCase()) ? 'NT' : 'AT',
      numberOfChapters: Number(book.numberOfChapters),
      order: Number(book.order) || idx + 1,
    }))
    .sort((a, b) => a.order - b.order)

  if (normalized.length === 0) {
    throw new Error('No se encontraron libros para esta traducción')
  }

  booksCacheByTranslation.set(translationId, normalized)
  return normalized
}

/**
 * Une de forma segura los fragmentos dentro de content (strings planos u objetos con text),
 * ignorando notas al pie u objetos sin texto.
 */
export function joinVerseContent(content) {
  if (!Array.isArray(content)) return ''

  let result = ''
  for (const fragment of content) {
    let chunk = ''
    if (typeof fragment === 'string') {
      chunk = fragment
    } else if (fragment && typeof fragment === 'object' && typeof fragment.text === 'string') {
      chunk = fragment.text
    } else if (fragment && typeof fragment === 'object' && fragment.lineBreak) {
      if (result && !result.endsWith(' ')) result += ' '
      continue
    } else {
      continue
    }

    if (!chunk) continue
    if (!result) {
      result = chunk
    } else {
      const prevEndsSpaceOrOpen = /\s$|[([«¿¡"']$/.test(result)
      const nextStartsSpaceOrPunct = /^[\s,.;:!?)\]"»']/.test(chunk)
      result += prevEndsSpaceOrOpen || nextStartsSpaceOrPunct ? chunk : ` ${chunk}`
    }
  }

  return result.replace(/\s+/g, ' ').trim()
}

/**
 * Consulta un capítulo en HelloAO y extrae sus versículos desde chapter.content.
 */
export async function fetchHelloAoChapter(translationId, bookId, chapterNumber, signal) {
  const data = await fetchJson(
    `${HELLOAO_API_BASE}/${encodeURIComponent(translationId)}/${encodeURIComponent(bookId)}/${chapterNumber}.json`,
    signal
  )

  const contentItems = data?.chapter?.content
  if (!Array.isArray(contentItems)) {
    throw new Error('La respuesta del capítulo no contiene contenido válido')
  }

  let pendingHeading = ''
  const verses = []

  for (const item of contentItems) {
    if (!item || typeof item !== 'object') continue

    if (item.type === 'heading') {
      const headingText =
        typeof item.text === 'string'
          ? item.text.trim()
          : typeof item.content === 'string'
            ? item.content.trim()
            : joinVerseContent(item.content)
      if (headingText) pendingHeading = headingText
      continue
    }

    if (item.type === 'verse') {
      const text =
        typeof item.text === 'string'
          ? item.text.trim()
          : typeof item.content === 'string'
            ? item.content.trim()
            : joinVerseContent(item.content)
      if (!text) continue
      verses.push({
        number: Number(item.number),
        text,
        heading: pendingHeading,
      })
      pendingHeading = ''
    }
  }

  if (verses.length === 0) {
    throw new Error('No se encontraron versículos en este capítulo')
  }

  return {
    bookName: data?.book?.commonName || data?.book?.name || bookId,
    chapter: Number(data?.chapter?.number) || chapterNumber,
    verses,
  }
}

/**
 * Obtiene un versículo concreto consultando la traducción española y el capítulo en HelloAO.
 */
export async function fetchHelloAoVerse(bookId, chapterNumber, verseNumber, signal) {
  const translation = await getSpanishTranslation(signal)
  const chapterData = await fetchHelloAoChapter(
    translation.id,
    bookId,
    chapterNumber,
    signal
  )
  const match = chapterData.verses.find((v) => v.number === Number(verseNumber))
  if (!match?.text) {
    throw new Error('No se encontró el versículo solicitado')
  }
  return {
    text: match.text,
    translationLabel: translation.shortName || translation.name,
  }
}
