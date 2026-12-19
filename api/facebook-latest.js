import { getLatestFacebookPost } from '../server/facebookLatest.js'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Método no permitido' })
  }

  try {
    const post = await getLatestFacebookPost()
    if (!post) return res.status(503).json({ error: 'Facebook no está configurado' })
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300')
    return res.status(200).json({ post })
  } catch (error) {
    console.error('No se pudo cargar Facebook:', error.message)
    return res.status(503).json({ error: 'Publicación no disponible' })
  }
}
