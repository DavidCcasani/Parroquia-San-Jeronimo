export const NAV_ROUTES = [
  { path: '/recursos', label: 'Recursos' },
  { path: '/historia', label: 'Historia' },
  { path: '/publicaciones', label: 'Publicaciones' },
  { path: '/servicios', label: 'Obras de misericordia' },
  { path: '/galeria', label: 'Galería' },
  { path: '/festividades', label: 'Festividades' },
  { path: '/comunidad', label: 'Comunidad' },
]

export const RECURSOS_LINKS = [
  { label: 'Trámites', path: '/tramites' },
  { label: 'Documentos', href: 'https://drive.google.com/drive/folders/1MAUcgYhKoy4g2BdMuUlbj87O49LBROf4' },
  { label: 'Materiales', href: 'https://drive.google.com/drive/folders/13TV0OelQANDq5tIl2FgVgxtnQokQTGoc' },
  { label: 'YOUCAT', href: 'https://youcat.org/es/' },
]

export const TRAMITES_SUBROUTES = [
  { id: 'bautismo', path: '/tramites/bautismo', label: 'Sacramento de Bautismo' },
  { id: 'matrimonio', path: '/tramites/matrimonio', label: 'Sacramento de Matrimonio' },
]

export const HISTORIA_SUBROUTES = [
  { id: 'creacion', path: '/historia/creacion', label: 'Historia del Templo' },
  { id: 'arquitectura', path: '/historia/arquitectura', label: 'Arquitectura y Arte Sacro' },
  { id: 'parrocos', path: '/historia/parrocos', label: 'Párrocos' },
]

export const PUBLICACIONES_SUBROUTES = [
  { id: 'noticias', path: '/publicaciones/noticias', label: 'Noticias' },
  { id: 'audiovisuales', path: '/publicaciones/audiovisuales', label: 'Audiovisuales' },
]

export const SERVICIOS_SUBROUTES = [
  { id: 'comedor', path: '/servicios/comedor', label: 'Comedor Parroquial' },
  { id: 'preparacion', path: '/servicios/preparacion', label: 'Preparación' },
  { id: 'asilo', path: '/servicios/asilo', label: 'Asilo de Ancianos' },
]

export const COMUNIDAD_SUBROUTES = [
  { id: 'directorio', path: '/comunidad/directorio', label: 'Directorio' },
  { id: 'grupos', path: '/comunidad/grupos', label: 'Grupos Parroquiales' },
  { id: 'pueblos', path: '/comunidad/pueblos', label: 'Pueblos que atendemos' },
]

export function normalizePath(p) {
  if (!p || p === '/') return '/'
  const lower = p.replace(/\/+$/, '').toLowerCase()

  if (lower === '/tramites' || lower === '/tramites/bautismo') {
    return '/tramites/bautismo'
  }
  if (lower === '/tramites/matrimonio') {
    return '/tramites/matrimonio'
  }

  if (lower === '/historia' || lower === '/historia/creacion') {
    return '/historia/creacion'
  }
  if (lower === '/historia/arquitectura') {
    return '/historia/arquitectura'
  }
  if (lower === '/historia/parrocos') {
    return '/historia/parrocos'
  }

  if (lower === '/publicaciones' || lower === '/publicaciones/eventos') {
    return '/publicaciones/noticias'
  }
  if (lower === '/publicaciones/audiovisuales' || lower === '/publicaciones/documentales') {
    return '/publicaciones/audiovisuales'
  }

  if (lower === '/servicios' || lower === '/servicios/comedor') {
    return '/servicios/comedor'
  }
  if (lower === '/servicios/preparacion' || lower === '/preparacion') {
    return '/servicios/preparacion'
  }

  if (
    lower === '/comunidad' ||
    lower === '/comunidad/directorio' ||
    lower === '/directorio'
  ) {
    return '/comunidad/directorio'
  }
  if (lower === '/comunidad/grupos' || lower === '/grupos-parroquiales') {
    return '/comunidad/grupos'
  }
  if (lower === '/comunidad/pueblos') return lower

  return lower
}

export function resolveRouteInfo(path) {
  const lower = normalizePath(path)

  if (lower.startsWith('/tramites')) {
    const sub = lower.split('/')[2] || 'bautismo'
    const activeTab = sub === 'matrimonio' ? 'matrimonio' : 'bautismo'
    return { baseRoute: '/tramites', activeTab }
  }

  if (lower.startsWith('/historia')) {
    const sub = lower.split('/')[2] || 'creacion'
    const activeChapter =
      sub === 'arquitectura'
        ? 'arquitectura'
        : sub === 'parrocos'
        ? 'parrocos'
        : 'creacion'
    return { baseRoute: '/historia', activeChapter }
  }

  if (lower.startsWith('/publicaciones')) {
    const sub = lower.split('/')[2] || 'noticias'
    const activePublicacion = sub === 'audiovisuales' ? 'audiovisuales' : 'noticias'
    return { baseRoute: '/publicaciones', activePublicacion }
  }

  if (lower.startsWith('/servicios')) {
    const sub = lower.split('/')[2] || 'comedor'
    const activeServicio = SERVICIOS_SUBROUTES.find((route) => route.id === sub)?.id || 'comedor'
    return { baseRoute: '/servicios', activeServicio }
  }

  if (lower.startsWith('/comunidad')) {
    const sub = lower.split('/')[2] || 'directorio'
    const activeComunidad = COMUNIDAD_SUBROUTES.find((route) => route.id === sub)?.id || 'directorio'
    return { baseRoute: '/comunidad', activeComunidad }
  }

  return { baseRoute: lower }
}
