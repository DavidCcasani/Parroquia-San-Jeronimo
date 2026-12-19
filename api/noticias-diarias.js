import { dailyNewsCacheControl, getDailyNews } from '../server/dailyNews.js'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Método no permitido' })
  }

  try {
    const news = await getDailyNews()
    res.setHeader('Cache-Control', dailyNewsCacheControl(news))
    return res.status(200).json(news)
  } catch (error) {
    console.error('No se pudieron cargar las noticias:', error)
    return res.status(503).json({ error: 'Noticias no disponibles' })
  }
}
