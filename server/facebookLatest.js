const GRAPH_VERSION = 'v27.0'

let cachedPost = null
let cacheUntil = 0
let cachedKey = null

export function pickLatestFacebookPost(data) {
  const posts = Array.isArray(data?.data) ? data.data : []
  const post = posts
    .filter((item) => /^\d+(?:_\d+)?$/.test(item?.id) && Number.isFinite(Date.parse(item?.created_time)))
    .sort((a, b) => Date.parse(b.created_time) - Date.parse(a.created_time))[0]

  if (!post) return null
  let permalink = `https://www.facebook.com/${post.id}`
  if (URL.canParse(post.permalink_url)) {
    const link = new URL(post.permalink_url)
    if (link.protocol === 'https:' && /(^|\.)facebook\.com$/.test(link.hostname)) permalink = link.href
  }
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

// Preview and local development never read the production credentials.
export async function readFacebookFeed(env = process.env) {
  const preview = env.VERCEL_ENV !== 'production'
  const prefix = preview ? 'FACEBOOK_TEST_' : 'FACEBOOK_'
  const pageId = env[prefix + 'PAGE_ID']?.trim()
  const token = env[prefix + 'PAGE_ACCESS_TOKEN']?.trim()
  if (!token || !/^\d+$/.test(pageId)) return null
  const post = await getLatestFacebookPost({ pageId, token })
  return { post: post && { ...post, preview } }
}

export async function getLatestFacebookPost({ pageId, token } = {}) {
  if (!pageId || !token) return null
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
  if (!post) return null
  cachedPost = post
  cachedKey = cacheKey
  cacheUntil = Date.now() + 5 * 60 * 1000
  return post
}
