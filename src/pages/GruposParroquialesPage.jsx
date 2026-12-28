import { lazy, Suspense } from 'react'
import PageShell from '../components/PageShell'
import ImagePlaceholder from '../components/ImagePlaceholder'

const PueblosMap = lazy(() => import('../components/PueblosMap'))

// Lista de Grupos Parroquiales con fotos de referencia listas para reemplazar
const GRUPOS_PARROQUIALES = [
  {
    id: 'pastoral-parroquial',
    name: 'Pastoral Parroquial',
    confirmedPhoto: '/imagenes/grupos/pastoral-parroquial.jpeg',
    desc: 'Equipo de agentes y laicos comprometidos con la acción evangelizadora de la parroquia, articulando las labores pastorales, misioneras y comunitarias en los barrios y anexos de San Jerónimo.',
  },
  {
    id: 'hermandad-senor-exaltacion',
    name: 'Hermandad del Señor de Exaltación',
    photo: '/imagenes/imagenes galeria/52.jpg',
    desc: 'Fieles y devotos encargados de custodiar y promover la veneración a la sagrada imagen del Señor de Exaltación, organizando sus novenas, celebraciones litúrgicas y recorridos procesionales.',
  },
  {
    id: 'hermandad-nino-jesus-de-reyes',
    name: 'Hermandad del Niño Jesús de Reyes',
    confirmedPhoto: '/imagenes/grupos/hermandad-nino-jesus-de-reyes.webp',
    photoClass: 'aspect-[8/5] md:h-full object-contain lg:object-cover',
    desc: 'Hermandad tradicional dedicada al culto y cuidado de la sagrada imagen del Niño Jesús de Reyes, coordinando las festividades de enero, la Bajada de Reyes, misas y expresiones de fe popular.',
  },
  {
    id: 'centro-cultural-kusi-warmas',
    name: 'Centro Cultural Parroquial Kusi Warmas',
    confirmedPhoto: '/imagenes/grupos/centro-cultural-confirmado.jpeg',
    photoClass: 'h-auto md:absolute md:inset-0 md:h-full object-cover',
    redes: [
      {
        nombre: 'TikTok',
        url: 'https://www.tiktok.com/@cuadrilladenegrilloskw',
        icono: <path d="M14 2h3a5.5 5.5 0 0 0 5 5.5V11a9 9 0 0 1-5-1.6V16a7 7 0 1 1-7-7v3.6a3.4 3.4 0 1 0 3.4 3.4V2Z" />,
      },
      {
        nombre: 'YouTube',
        url: 'https://youtube.com/@ccpkusiwarmas-sanjeronimoandah',
        icono: <path fill="#c00" fillRule="evenodd" d="M12 4C2 4 1 4.5 1 12s1 8 11 8 11-.5 11-8S22 4 12 4ZM10 8.5v7l6-3.5Z" />,
      },
      {
        nombre: 'Spotify',
        url: 'https://open.spotify.com/artist/3C8O0MD8ReYdzZKVS80Ynf',
        icono: (
          <>
            <circle cx="12" cy="12" r="11" fill="#16833d" />
            <path d="M5 9q7-2.4 14 1.3M6 12.5q6-2 12 1.1M7 16q5-1.5 10 1" fill="none" stroke="white" strokeWidth="1.7" strokeLinecap="round" />
          </>
        ),
      },
      {
        nombre: 'Facebook',
        url: 'https://www.facebook.com/share/1FKW18NaDD/',
        icono: <path fill="#1864d9" d="M23 12A11 11 0 1 0 10 22.82V15H7v-3.5h3V9q0-5 5-5l3 .3v3h-2q-2 0-2 2v2.2h3.7L17 15h-3v7.82A11 11 0 0 0 23 12Z" />,
      },
    ],
    desc: 'Espacio cultural, formativo y de comunicación digital de la parroquia que impulsa el arte, la identidad juvenil y la difusión evangelizadora a través de las redes sociales y medios audiovisuales.',
  },
  {
    id: 'catequistas-parroquiales',
    name: 'Catequistas Parroquiales',
    photo: '/imagenes/imagenes galeria/54.jpg',
    desc: 'Equipo de catequistas dedicados a la formación doctrinal y espiritual en la sede parroquial, acompañando a jóvenes y adultos que se preparan para recibir los sacramentos de iniciación cristiana.',
  },
  {
    id: 'catequistas-rurales',
    name: 'Catequistas Rurales',
    confirmedPhoto: '/imagenes/grupos/catequistas-rurales.jpeg',
    desc: 'Agentes pastorales que llevan la Palabra de Dios, la enseñanza de la doctrina cristiana en quechua y castellano, y la animación litúrgica a las comunidades campesinas y anexos rurales de la jurisdicción.',
  },
  {
    id: 'catequesis-de-ninos',
    name: 'Catequesis de Niños',
    confirmedPhoto: '/imagenes/preparacion/primera-comunion.jpeg',
    photoClass: 'h-64 md:h-80 object-contain',
    desc: 'Ministerio dedicado con especial cariño a la iniciación en la fe de la niñez jeronimiana, preparándolos para su Primera Comunión mediante encuentros dinámicos, oración y vivencia del Evangelio.',
  },
  {
    id: 'coro-emaus',
    name: 'Coro Emaús',
    photo: '/imagenes/imagenes galeria/img007.jpg',
    desc: 'Ministerio musical que acompaña y solemniza las celebraciones eucarísticas dominicales y tiempos litúrgicos, elevando la oración de la asamblea a través del canto sacro y comunitario.',
  },
  {
    id: 'coro-voz-de-maria',
    name: 'Coro Voz de María',
    photo: '/imagenes/imagenes galeria/img129.jpg',
    desc: 'Agrupación coral inspirada en la espiritualidad mariana que anima las santas misas, vigilias, fiestas patronales y encuentros de oración con cantos de alabanza y recogimiento espiritual.',
  },
  {
    id: 'coro-procesional-virgen-dolorosa',
    name: 'Coro Procesional Virgen Dolorosa',
    confirmedPhoto: '/imagenes/grupos/coro-procesional-confirmado.jpeg',
    desc: 'Coro tradicional encargado de entonar los cánticos penitenciales, himnos sacros en quechua y castellano, y plegarias marianas durante las procesiones solemnes y la Semana Santa en San Jerónimo.',
  },
  {
    id: 'equipo-de-liturgia',
    name: 'Equipo de Liturgia',
    photo: '/imagenes/imagenes galeria/img027.jpg',
    desc: 'Proclamadores de la Palabra y ministros laicos que colaboran directamente con los sacerdotes en el cuidado del culto divino, la preparación de los ornamentos y el orden de las celebraciones eucarísticas.',
  },
]

const DIRECTORIO_PERSONAS = [
  { id: 'obispo', name: 'Monseñor Gilberto Gómez González', role: 'Obispo', photo: '/imagenes/parrocos/gilberto-gomez-gonzalez.png', photoPosition: 'object-top' },
  { id: 'parroco', name: 'P. Moisés Rojas Alcarraz', role: 'Párroco', photo: '/imagenes/directorio/moises-rojas-alcarraz.jpg', photoPosition: 'object-top' },
  { id: 'vicario', name: 'P. Juan Canchari Orosco', role: 'Vicario' },
  {
    id: 'comite-pastoral',
    name: 'Yasmani Quispe Zúñiga',
    role: 'Encargado del Consejo Pastoral Parroquial',
  },
  {
    id: 'comite-economico',
    name: 'Edgar Huamán Hurtado',
    role: 'Encargado del Consejo de Asuntos Económicos',
    photo: '/imagenes/directorio/edgar-huaman-hurtado.png',
    photoPosition: 'object-top',
  },
  { id: 'secretaria', name: 'Alexia Laura Vivanco', role: 'Secretaria' },
  { id: 'sacristan', name: 'Edi Laura', role: 'Sacristán' },
  { id: 'catequistas-rurales', role: 'Catequistas rurales' },
  { id: 'historiador', name: 'Julio Samanez Moreno', role: 'Historiador y gestor cultural', photo: '/imagenes/directorio/julio-samanez-moreno.jpg', photoPosition: 'object-top' },
]

function GruposParroquialesPage({ activeComunidad = 'directorio' }) {
  const isDirectorio = activeComunidad === 'directorio'
  const isPueblos = activeComunidad === 'pueblos'

  return (
    <PageShell
      title={isDirectorio ? 'Directorio Parroquial' : isPueblos ? 'Pueblos que atendemos' : 'Grupos Parroquiales'}
    >
      {isDirectorio ? (
        /* VISTA 1: DIRECTORIO DE PERSONAS QUE APOYAN EN LA IGLESIA (3 columnas, solo Foto, Nombre y Cargo) */
        <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DIRECTORIO_PERSONAS.map((person) => (
            <article
              key={person.id}
              className="group rounded-2xl overflow-hidden border-2 border-[#c5a059]/40 bg-white shadow-xs hover:border-[#5e1224] hover:shadow-xl transition-all flex flex-col items-center text-center"
            >
              {/* Fotografía */}
              <div className="w-full aspect-[4/4.3] overflow-hidden bg-slate-100 border-b border-[#c5a059]/30">
                {person.photo ? (
                  <img
                    src={person.photo}
                    alt={person.photoAlt || person.name || person.role}
                    loading="lazy"
                    className={`block size-full ${person.photoClass ?? 'object-cover'} ${person.photoPosition || ''}`}
                  />
                ) : <ImagePlaceholder className="h-full w-full" />}
              </div>

              {/* Solo Nombre y Cargo */}
              <div className="p-4 w-full flex-1 flex flex-col justify-center">
                <h2
                  style={{ fontFamily: "'Roboto Slab', serif" }}
                  className="text-base font-bold text-[#5e1224] leading-snug"
                >
                  {person.name || 'Nombre por confirmar'}
                </h2>
                <div className="my-2 mx-auto h-0.5 w-8 bg-[#c5a059]" />
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  {person.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : isPueblos ? (
        <Suspense fallback={<p className="text-center" role="status">Cargando mapa…</p>}>
          <PueblosMap />
        </Suspense>
      ) : (
        /* VISTA 1: GRUPOS PARROQUIALES */
        <div className="space-y-8 max-w-5xl mx-auto">
          {GRUPOS_PARROQUIALES.map((group, idx) => {
            const isReverse = !group.redes && idx % 2 === 1

            return (
              <article
                key={group.id}
                className={`group rounded-2xl overflow-hidden border-2 border-[#c5a059]/40 bg-white shadow-sm hover:border-[#5e1224] hover:shadow-xl transition-all flex flex-col ${group.redes ? 'md:min-h-[270px]' : 'md:h-[270px]'} ${
                  isReverse ? 'md:flex-row-reverse' : 'md:flex-row'
                }`}
              >
                {/* Fotografía confirmada o espacio pendiente */}
                <div className={`md:w-5/12 relative overflow-hidden bg-slate-100 shrink-0 ${group.redes ? '' : 'md:h-full'}`}>
                  {group.confirmedPhoto
                    ? <img
                        src={group.confirmedPhoto}
                        alt={group.name}
                        loading="lazy"
                        className={`block w-full ${group.photoClass ?? 'h-56 sm:h-64 md:h-full object-cover'}`}
                      />
                    : <ImagePlaceholder className="h-56 sm:h-64 md:h-full w-full" />}
                </div>

                {/* Descripción del grupo parroquial */}
                <div className="md:w-7/12 p-7 sm:p-10 flex flex-col justify-center">
                  <h2
                    style={{ fontFamily: "'Roboto Slab', serif" }}
                    className="text-xl sm:text-2xl font-bold text-[#5e1224] leading-snug"
                  >
                    {group.name}
                  </h2>
                  <div className="mt-3 mb-4 h-0.5 w-12 bg-[#c5a059]" />
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                    {group.desc}
                  </p>
                  {group.redes && (
                    <nav aria-label={`Redes sociales de ${group.name}`} className="mt-5 flex flex-wrap gap-2">
                      {group.redes.map(red => (
                        <a
                          key={red.nombre}
                          href={red.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[#c5a059]/50 px-3 text-sm font-semibold text-[#5e1224] hover:border-[#c5a059] hover:bg-[#faf6ed] focus-visible:outline-2 focus-visible:outline-[#5e1224]"
                        >
                          <svg aria-hidden="true" className="size-5" viewBox="0 0 24 24">{red.icono}</svg>
                          {red.nombre}
                        </a>
                      ))}
                    </nav>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      )}
    </PageShell>
  )
}

export default GruposParroquialesPage
