/**
 * Configuración central de SEO para la Parroquia San Jerónimo
 * Dominio base configurable para canonicals, sitemap, robots y Open Graph
 */
export const SITE_URL = 'https://parroquiasanjeronimo.pe'

export const DEFAULT_SEO = {
  title: 'Parroquia San Jerónimo — Templo Matriz de Andahuaylas | Diócesis de Abancay',
  description:
    'Sitio oficial de la Parroquia San Jerónimo en Andahuaylas, Apurímac. Horarios de Misas, sacramentos, trámites pastorales, historia virreinal y comunidad de fe.',
  image: `${SITE_URL}/imagenes/DSC_0640.jpg`,
  type: 'website',
  locale: 'es_PE',
}

export const SEO_ROUTES_DATA = {
  '/': {
    title: 'Parroquia San Jerónimo — Templo Matriz de Andahuaylas | Diócesis de Abancay',
    description:
      'Sitio oficial de la Parroquia San Jerónimo en Andahuaylas, Apurímac. Horarios de Misas, sacramentos, trámites pastorales, historia virreinal y comunidad de fe.',
    image: `${SITE_URL}/imagenes/DSC_0640.jpg`,
  },
  '/historia': {
    title: 'Historia del Templo — Parroquia San Jerónimo de Andahuaylas',
    description:
      'Crónica de la fundación virreinal (siglo XVI), doctrina colonial y memoria sagrada de la Parroquia San Jerónimo en el valle del Chumbao.',
    image: `${SITE_URL}/imagenes/DSC_0646.jpg`,
  },
  '/historia/creacion': {
    title: 'Historia del Templo — Parroquia San Jerónimo',
    description:
      'Memoria histórica, doctrina colonial y libro testimonial de la Parroquia San Jerónimo ambientado con el himno sacro virreinal Hanaqpachap Kusikuynin (1631).',
    image: `${SITE_URL}/imagenes/DSC_0646.jpg`,
  },
  '/historia/arquitectura': {
    title: 'Arquitectura y Arte Sacro — Parroquia San Jerónimo Andahuaylas',
    description:
      'Conoce el patrimonio arquitectónico de San Jerónimo: su torre exenta de piedra sillar, retablos barrocos en pan de oro, coro alto y pintura virreinal.',
    image: `${SITE_URL}/imagenes/retablo_mayor.jpg`,
  },
  '/historia/parrocos': {
    title: 'Párrocos — Parroquia San Jerónimo de Andahuaylas',
    description:
      'Sucesión pastoral y memoria testimonial de los párrocos y sacerdotes que guiaron la Doctrina de San Jerónimo desde el siglo XVI hasta hoy.',
    image: `${SITE_URL}/imagenes/DSC_0661.jpg`,
  },
  '/tramites': {
    title: 'Trámites Sacramentales y Despacho — Parroquia San Jerónimo',
    description:
      'Orientación, requisitos y expedientes eclesiásticos para la recepción de los Santos Sacramentos en la Parroquia San Jerónimo de Andahuaylas.',
    image: `${SITE_URL}/imagenes/imagenes galeria/img053.jpg`,
  },
  '/tramites/bautismo': {
    title: 'Sacramento de Bautismo: Requisitos y Trámites — Parroquia San Jerónimo',
    description:
      'Requisitos para el sacramento del Bautismo, charlas prebautismales para padres y padrinos, y documentación requerida en la Parroquia San Jerónimo.',
    image: `${SITE_URL}/imagenes/imagenes galeria/img053.jpg`,
  },
  '/tramites/matrimonio': {
    title: 'Sacramento de Matrimonio: Requisitos y Pliego — Parroquia San Jerónimo',
    description:
      'Guía paso a paso para el expediente matrimonial, pliego canónico y celebración de bodas religiosas en el Templo Matriz de San Jerónimo, Andahuaylas.',
    image: `${SITE_URL}/imagenes/imagenes galeria/img074.jpg`,
  },
  '/publicaciones': {
    title: 'Publicaciones y Cartelera Pastoral — Parroquia San Jerónimo',
    description:
      'Gaceta parroquial, noticias comunitarias, cronogramas de fe y comunicados oficiales de la Parroquia San Jerónimo de Andahuaylas.',
    image: `${SITE_URL}/imagenes/imagenes arqui/14.jpg`,
  },
  '/publicaciones/eventos': {
    title: 'Cartelera de Eventos Parroquiales — Parroquia San Jerónimo',
    description:
      'Cronograma actualizado de fiestas patronales, jornadas eucarísticas, retiros juveniles y campañas solidarias en San Jerónimo, Andahuaylas.',
    image: `${SITE_URL}/imagenes/imagenes arqui/14.jpg`,
  },
  '/publicaciones/audiovisuales': {
    title: 'Documentales y Archivo Audiovisual — Parroquia San Jerónimo',
    description:
      'Registros litúrgicos, grabaciones en video del patrimonio monumental y documentales históricos de la Parroquia San Jerónimo de Andahuaylas.',
    image: `${SITE_URL}/imagenes/imagenes arqui/20220526120009_IMG_7185.JPG`,
  },
  '/servicios': {
    title: 'Obras de misericordia — Parroquia San Jerónimo',
    description:
      'Comedor Parroquial y programas de preparación sacramental y catequesis de la Parroquia San Jerónimo.',
    image: `${SITE_URL}/imagenes/DSC_0640.jpg`,
  },
  '/servicios/comedor': {
    title: 'Comedor Parroquial — Parroquia San Jerónimo',
    description:
      'Obra social y servicio alimentario solidario de la Parroquia San Jerónimo para adultos mayores y familias vulnerables.',
    image: `${SITE_URL}/imagenes/comedor/comedor-1.jpeg`,
  },
  '/servicios/asilo': {
    title: 'Asilo de Ancianos — Parroquia San Jerónimo',
    description: 'Información para consultar sobre el Asilo de Ancianos de San Jerónimo, Andahuaylas.',
  },
  '/servicios/preparacion': {
    title: 'Preparación Sacramental y Catequesis — Parroquia San Jerónimo',
    description:
      'Horarios, inscripciones y requisitos de preparación para Primera Comunión, Confirmación y charlas pre-bautismales y pre-matrimoniales.',
    image: `${SITE_URL}/imagenes/logo principal.png`,
  },
  '/galeria': {
    title: 'Galería Fotográfica y Patrimonio Sacro — Parroquia San Jerónimo',
    description:
      'Recorrido visual en alta definición por el templo virreinal, festividades patronales, arquitectura de piedra y la comunidad de fe de San Jerónimo.',
    image: `${SITE_URL}/imagenes/imagenes galeria/img128.jpg`,
  },
  '/festividades': {
    title: 'Festividades Religiosas y Solemnidades — Parroquia San Jerónimo',
    description:
      'Calendario litúrgico anual, Semana Santa, Corpus Christi y la Solemne Fiesta Patronal de San Jerónimo Doctor en el valle del Chumbao.',
    image: `${SITE_URL}/imagenes/patrimonio/altar-crucificado.webp`,
  },
  '/comunidad/grupos': {
    title: 'Grupos Parroquiales y Comunidades — Parroquia San Jerónimo',
    description:
      'Conoce e intégrate a la Pastoral Parroquial, Catequesis, Hermandades y Coros en la Parroquia San Jerónimo de Andahuaylas.',
    image: `${SITE_URL}/imagenes/logo principal.png`,
  },
  '/comunidad/directorio': {
    title: 'Directorio Parroquial — Parroquia San Jerónimo',
    description:
      'Directorio de sacerdotes, colaboradores y servidores que apoyan en la labor pastoral de la Parroquia San Jerónimo de Andahuaylas.',
    image: `${SITE_URL}/imagenes/parrocos/Parroco 2016-......jpg`,
  },
  '/comunidad/pueblos': {
    title: 'Pueblos que atendemos — Parroquia San Jerónimo',
    description: 'Comunidades y pueblos atendidos por la Parroquia San Jerónimo de Andahuaylas.',
    image: `${SITE_URL}/imagenes/logo principal.png`,
  },
  '/grupos-parroquiales': {
    title: 'Grupos Parroquiales y Comunidades — Parroquia San Jerónimo',
    description:
      'Conoce e intégrate a la Pastoral Juvenil, Catequesis, Hermandades, Coro Parroquial y Cáritas en la Parroquia San Jerónimo de Andahuaylas.',
    image: `${SITE_URL}/imagenes/imagenes galeria/img053.jpg`,
  },
}

/**
 * Obtiene los metadatos SEO específicos para una ruta normalizada
 */
export function getSeoForPath(path) {
  const normalized = (path || '/').toLowerCase().replace(/\/+$/, '') || '/'
  const match = SEO_ROUTES_DATA[normalized] || DEFAULT_SEO

  return {
    title: match.title || DEFAULT_SEO.title,
    description: match.description || DEFAULT_SEO.description,
    image: match.image || DEFAULT_SEO.image,
    url: `${SITE_URL}${normalized === '/' ? '' : normalized}`,
    type: DEFAULT_SEO.type,
    locale: DEFAULT_SEO.locale,
  }
}
