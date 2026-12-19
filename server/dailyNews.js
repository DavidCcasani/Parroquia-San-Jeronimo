import { XMLParser } from 'fast-xml-parser'

const SOURCES = [
  { id: 'aci', name: 'ACI Prensa', feed: 'https://www.aciprensa.com/rss/news', homepage: 'https://www.aciprensa.com/' },
  { id: 'vatican', name: 'Vatican News', feed: 'https://www.vaticannews.va/es.rss.xml', homepage: 'https://www.vaticannews.va/es.html' },
]
const parser = new XMLParser({ ignoreAttributes: false, trimValues: true })
const selectedForDay = new Map()
const lastSuccessful = new Map()
let cachedDay = null
let cachedResult = null
let cacheUntil = 0

function peruDay(date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima', year: 'numeric', month: '2-digit', day: '2-digit' }).format(date)
}

function secondsToPeruMidnight() {
  const peruNow = new Date(Date.now() - 5 * 60 * 60 * 1000)
  return Math.max(60, 86400 - (peruNow.getUTCHours() * 3600 + peruNow.getUTCMinutes() * 60 + peruNow.getUTCSeconds()))
}

function textValue(value) {
  if (typeof value === 'string') return value.trim()
  if (typeof value === 'number') return String(value)
  if (value && typeof value === 'object') return textValue(value['#text'])
  return ''
}

function validArticleUrl(value, source) {
  try {
    const url = new URL(textValue(value))
    const domains = source.id === 'aci' ? ['aciprensa.com', 'ewtnnews.com'] : ['vaticannews.va']
    return url.protocol === 'https:' && domains.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`)) ? url.href : null
  } catch {
    return null
  }
}

function imageFromItem(item, source) {
  const media = item['media:content'] || item['media:thumbnail'] || item.enclosure
  const image = Array.isArray(media) ? media.find((entry) => entry?.['@_medium'] === 'image' || entry?.['@_type']?.startsWith('image/')) || media[0] : media
  const rawUrl = image?.['@_url']
  if (!rawUrl) return null
  try {
    const url = new URL(rawUrl)
    const allowedHosts = source.id === 'aci' ? ['ewtn.com', 'ewtnnews.com', 'aciprensa.com'] : ['vaticannews.va']
    return url.protocol === 'https:' && allowedHosts.some((domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`)) ? url.href : null
  } catch {
    return null
  }
}

export function latestFromRss(xml, source) {
  const parsed = parser.parse(xml)
  const items = parsed?.rss?.channel?.item
  const entries = (Array.isArray(items) ? items : items ? [items] : [])
    .map((item) => {
      const title = textValue(item.title)
      const url = validArticleUrl(item.link, source)
      const timestamp = Date.parse(textValue(item.pubDate) || textValue(item['dc:date']))
      const image = imageFromItem(item, source)
      const imageCredit = textValue(item['media:content']?.['media:credit'])
      return title && url ? { title, url, image, imageCredit, publishedAt: Number.isNaN(timestamp) ? null : new Date(timestamp).toISOString(), timestamp } : null
    })
    .filter(Boolean)

  entries.sort((a, b) => (Number.isNaN(b.timestamp) ? 0 : b.timestamp) - (Number.isNaN(a.timestamp) ? 0 : a.timestamp))
  const latest = entries[0]
  return latest ? { source: source.name, title: latest.title, url: latest.url, image: latest.image, imageCredit: latest.imageCredit, publishedAt: latest.publishedAt } : null
}

async function fetchSource(source) {
  const response = await fetch(source.feed, { signal: AbortSignal.timeout(8000), headers: { Accept: 'application/rss+xml, application/xml, text/xml' } })
  if (!response.ok) throw new Error(`${source.name}: HTTP ${response.status}`)
  const article = latestFromRss(await response.text(), source)
  if (!article) throw new Error(`${source.name}: RSS sin artículos válidos`)
  lastSuccessful.set(source.id, article)
  return article
}

export async function getDailyNews() {
  const day = peruDay()
  if (cachedDay !== day) {
    selectedForDay.clear()
    cachedDay = day
    cachedResult = null
  }
  if (!cachedResult || Date.now() >= cacheUntil) {
    cachedResult = Promise.all(SOURCES.map(async (source) => {
      if (selectedForDay.has(source.id)) return selectedForDay.get(source.id)
      try {
        const article = await fetchSource(source)
        selectedForDay.set(source.id, article)
        return article
      } catch (error) {
        console.error(`No se pudo consultar ${source.name}:`, error)
        const previous = lastSuccessful.get(source.id)
        return previous ? { ...previous, stale: true } : { source: source.name, homepage: source.homepage, unavailable: true }
      }
    })).then((articles) => {
      cacheUntil = articles.some((article) => article.unavailable || article.stale) ? Date.now() + 5 * 60 * 1000 : Infinity
      return { day, articles }
    }).catch((error) => {
      cachedResult = null
      throw error
    })
  }
  return cachedResult
}

export function dailyNewsCacheControl(news) {
  const seconds = news.articles.some((article) => article.unavailable || article.stale) ? 300 : secondsToPeruMidnight()
  return `public, max-age=0, s-maxage=${seconds}`
}
