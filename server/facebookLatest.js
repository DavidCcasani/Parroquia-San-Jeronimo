const GRAPH_VERSION = 'v27.0'

let cachedPost = null
let cacheUntil = 0
let cachedKey = null

export function pickLatestFacebookPost(data) {
  const posts = Array.isArray(data?.data) ? data.data : []
  const post = posts
    .filter((item) => item?.id && item?.created_time)
    .sort((a, b) => Date.parse(b.created_time) - Date.parse(a.created_time))[0]

  if (!post) return null
  const permalink = post.permalink_url || `https://www.facebook.com/${post.id}`
  let image = null
  try {
    const url = new URL(post.full_picture)
    if (url.protocol === 'https:') image = url.href
  } catch {
    // Algunas publicaciones no incluyen fotografía.
  }

  return {
    id: post.id,
    message: typeof post.message === 'string' ? post.message : '',
    publishedAt: post.created_time,
    url: permalink,
    image,
  }
}

export async function getLatestFacebookPost({
  token = process.env.FACEBOOK_PAGE_ACCESS_TOKEN,
  pageId = process.env.FACEBOOK_PAGE_ID || '61597727493590',
} = {}) {
  if (!token) return null
  const cacheKey = `${pageId}:${token}`
  if (Date.now() < cacheUntil && cacheKey === cachedKey) return cachedPost

  const url = new URL(`https://graph.facebook.com/${GRAPH_VERSION}/${encodeURIComponent(pageId)}/published_posts`)
  url.searchParams.set('fields', 'id,message,created_time,permalink_url,full_picture')
  url.searchParams.set('limit', '5')

  const response = await fetch(url, {
    signal: AbortSignal.timeout(8000),
    headers: { Authorization: `Bearer ${token}` },
  })
  if (!response.ok) {
    const body = await response.json().catch(() => null)
    const code = Number.isInteger(body?.error?.code) ? body.error.code : 'desconocido'
    const subcode = Number.isInteger(body?.error?.error_subcode) ? body.error.error_subcode : 'ninguno'
    throw new Error(`Meta Graph API: HTTP ${response.status}, código ${code}, subcódigo ${subcode}`)
  }

  const post = pickLatestFacebookPost(await response.json())
  if (!post) throw new Error('Meta Graph API: sin publicaciones visibles')
  cachedPost = post
  cachedKey = cacheKey
  cacheUntil = Date.now() + 5 * 60 * 1000
  return post
}
