import { useRef, useState } from 'react'
import PageShell from '../components/PageShell'
import { contactos, direccion } from '../data/parroquia'
import ImagePlaceholder from '../components/ImagePlaceholder'

// Datos del Comedor Parroquial con fotografías de la parroquia.
const COMEDOR_DATA = {
  badge: 'Caridad y Servicio Cristiano',
  title: 'Comedor Parroquial de San Jerónimo',
  mainPhoto: '/imagenes/comedor/vista-lateral.jpeg',
  description:
    'Una obra de amor y solidaridad impulsada por nuestra parroquia para brindar alimentación diaria, acogida fraterna y compañía espiritual a los adultos mayores en situación vulnerable, niños y hermanos más necesitados de nuestra comunidad.',
  cards: [
    {
      label: 'Atención Solidaria',
      title: 'Horario del Comedor',
      content: 'Lunes a Viernes (Almuerzo solidario)',
      highlight: '12:00 PM – 2:00 PM',
      featured: false,
    },
    {
      label: 'Beneficiarios',
      title: '¿A quiénes servimos?',
      content:
        'Adultos mayores, personas con discapacidad y familias vulnerables de los barrios y comunidades rurales de San Jerónimo.',
      featured: false,
    },
    {
      label: 'Manos Solidarias',
      title: '¿Cómo puedes apoyar?',
      content:
        'Puedes colaborar donando víveres no perecibles, productos agrícolas de la zona o sumándote como voluntario en el despacho parroquial.',
      featured: true,
    },
  ],
  gallery: [
    { src: '/imagenes/comedor/comedor-1.jpeg', alt: 'Mesas del comedor parroquial' },
    { src: '/imagenes/comedor/vista-superior.jpeg', alt: 'Vista desde arriba de las mesas alrededor del patio del comedor' },
    { src: '/imagenes/comedor/comedor-4.jpeg', alt: 'Área de atención del comedor parroquial' },
  ],
}

// 2. Programas de Preparación Sacramental y Catequesis
const PREPARACION_PROGRAMAS = [
  {
    id: 'primera-comunion',
    badge: 'Niños y Adolescentes',
    title: 'Catequesis de Primera Comunión',
    photo: '/imagenes/preparacion/primera-comunion.jpeg',
    desc: 'Formación doctrinal, bíblica y vivencial para niños que se preparan a recibir por primera vez el Cuerpo y la Sangre de Nuestro Señor Jesucristo.',
    schedule: 'Sábados • 03:00 PM – 05:00 PM y participación en la Santa Misa dominical',
    place: 'Salones Parroquiales y Templo Matriz',
    requirements: [
      'Edad mínima: a partir de los 9 años cumplidos.',
      'Copia de la partida de Bautismo.',
      'Copia simple del DNI del niño(a) y de los padres.',
      'Compromiso de asistencia puntual a los encuentros y a la Misa dominical.',
    ],
  },
  {
    id: 'confirmacion',
    badge: 'Jóvenes y Adultos',
    title: 'Preparación para el Sacramento de la Confirmación',
    photo: '/imagenes/preparacion/confirmacion.jpeg',
    desc: 'Camino de madurez en la fe para jóvenes y adultos que desean recibir la plenitud de los dones del Espíritu Santo y fortalecer su compromiso cristiano.',
    schedule: 'Sábados • 04:00 PM – 06:30 PM (Incluye jornadas y retiro espiritual)',
    place: 'Salón Parroquial de San Jerónimo',
    requirements: [
      'Edad mínima: a partir de los 14 años (jóvenes) o programa especial de adultos.',
      'Partida de Bautismo original o copia actualizada.',
      'Constancia o recuerdo de Primera Comunión.',
      'Copia de DNI del confirmando y del padrino o madrina (católico confirmado).',
    ],
  },
  {
    id: 'charlas-pre-bautismales',
    badge: 'Padres y Padrinos',
    title: 'Charlas Pre-Bautismales',
    desc: 'Encuentros catequéticos obligatorios dirigidos a los padres de familia y padrinos sobre la misión de educar cristianamente al nuevo miembro de la Iglesia.',
    schedule: 'Lunes y Miércoles (05:00 PM) o Domingos (07:00 AM en Convento Carmelitas)',
    place: 'Salón Parroquial / Convento Carmelitas',
    requirements: [
      'Inscripción previa en el despacho parroquial (1 mes antes del Bautismo).',
      'Asistencia puntual de ambos padres y padrinos.',
      'Examen y confesión un día antes de la celebración del Bautismo.',
    ],
  },
  {
    id: 'charlas-pre-matrimoniales',
    badge: 'Novios y Padrinos',
    title: 'Charlas Pre-Matrimoniales',
    photo: '/imagenes/preparacion/charlas-prematrimoniales.jpeg',
    desc: 'Acompañamiento pastoral y preparación espiritual para las parejas de novios y sus padrinos antes de celebrar el Sacramento del Matrimonio.',
    schedule: 'Martes y Jueves • 06:00 PM',
    place: 'Salón Parroquial',
    requirements: [
      'Apertura del expediente matrimonial con 3 meses de anticipación.',
      'Asistencia de los novios y padrinos a todas las sesiones programadas.',
      'Confesión sacramental de novios y padrinos un día antes de la boda.',
    ],
  },
  {
    id: 'pastoral-vocacional',
    badge: 'Discernimiento y Llamado',
    title: 'Pastoral Vocacional',
    desc: 'Espacio de oración, acompañamiento espiritual y discernimiento para jóvenes que sienten el llamado de Dios a la vida sacerdotal, religiosa o misionera al servicio de la Iglesia.',
    schedule: 'Encuentros mensuales, jornadas vocacionales y dirección espiritual (Previa coordinación)',
    place: 'Despacho y Salón Parroquial de San Jerónimo',
    requirements: [
      'Jóvenes con inquietud vocacional hacia el sacerdocio o la vida consagrada.',
      'Entrevista personal y acompañamiento espiritual con el Párroco.',
      'Participación en los retiros vocacionales, Hora Santa de los jueves y vida sacramental.',
    ],
  },
]

const fotosAsilo = [
  { src: '/imagenes/asilo/conversacion.jpg', alt: 'Dos mujeres conversan sentadas en el asilo' },
  { src: '/imagenes/asilo/patio.jpg', alt: 'Una hermana junto a dos adultos mayores en el patio del hogar' },
  { src: '/imagenes/asilo/cumpleanos.jpg', alt: 'Celebración de cumpleaños en el asilo' },
]

function AsiloPage() {
  const visor = useRef(null)
  const [foto, setFoto] = useState(null)

  function mostrarFoto(imagen, className = '') {
    return (
      <button
        type="button"
        aria-label={`Ampliar foto: ${imagen.alt}`}
        onClick={() => {
          setFoto(imagen)
          visor.current.showModal()
        }}
        className={`group block aspect-3/4 w-full cursor-zoom-in overflow-hidden rounded-2xl shadow-sm ${className}`}
      >
        <img src={imagen.src} alt={imagen.alt} className="size-full object-cover motion-safe:transition-transform motion-safe:group-hover:scale-105" />
      </button>
    )
  }

  return (
    <main className="flex-1 bg-white text-slate-800">
      <article className="mx-auto grid max-w-6xl items-center gap-6 px-6 py-12 sm:px-10 lg:grid-cols-2 lg:gap-x-16 lg:py-16">
        <div className="text-center lg:self-end lg:text-left">
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c5a059]">Parroquia de San Jerónimo</span>
          <h1 className="mt-3 text-3xl font-bold text-[#5e1224] sm:text-4xl lg:text-5xl">Asilo de Ancianos</h1>
          <div className="mx-auto my-6 h-0.5 w-12 bg-[#c5a059] lg:mx-0" />
          <p className="leading-relaxed">Para conocer más sobre el asilo, escríbenos o visita el despacho parroquial en la {direccion}.</p>
          {contactos.map(contacto => (
            <a key={contacto.whatsapp} className="mt-6 inline-flex rounded-lg bg-[#5e1224] px-5 py-3 text-sm font-semibold text-white hover:bg-[#480d1b]" href={'https://wa.me/' + contacto.whatsapp}>
              Consultar por WhatsApp
            </a>
          ))}
        </div>
        {mostrarFoto(fotosAsilo[0], 'mx-auto max-w-md lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:max-w-none')}
        <div className="mx-auto grid w-full max-w-md grid-cols-2 gap-4 lg:mx-0 lg:max-w-64 lg:self-start">
          {mostrarFoto(fotosAsilo[1])}
          {mostrarFoto(fotosAsilo[2])}
        </div>
      </article>
      <dialog
        ref={visor}
        aria-label="Foto ampliada del asilo"
        className="m-auto rounded-xl bg-transparent backdrop:bg-black/85"
        onClick={event => {
          if (event.target === event.currentTarget) visor.current.close()
        }}
      >
        {foto && <img src={foto.src} alt={foto.alt} className="max-h-[88dvh] max-w-[92vw] object-contain" />}
        <button type="button" aria-label="Cerrar foto" onClick={() => visor.current.close()} className="absolute top-2 right-2 size-10 cursor-pointer rounded-full bg-black/70 text-white">✕</button>
      </dialog>
    </main>
  )
}

function ServiciosPage({ activeServicio = 'comedor' }) {
  if (activeServicio === 'asilo') return <AsiloPage />

  const isPreparacion = activeServicio === 'preparacion'

  return (
    <PageShell
      title={
        isPreparacion
          ? 'Preparación Sacramental y Catequesis'
          : 'Comedor Parroquial'
      }
    >
      {isPreparacion ? (
        /* VISTA 2: PREPARACIÓN SACRAMENTAL Y CATEQUESIS */
        <div className="max-w-5xl mx-auto space-y-8">
          <div className="grid grid-cols-1 gap-5">
            {PREPARACION_PROGRAMAS.map((prog) => (
              <article
                key={prog.id}
                className="group rounded-2xl overflow-hidden border-2 border-[#c5a059]/40 bg-white shadow-xs hover:border-[#5e1224] hover:shadow-xl transition-all flex flex-col sm:grid sm:grid-cols-[minmax(10rem,30%)_1fr]"
              >
                {/* Fotografía del programa */}
                <div className="relative h-48 sm:h-full w-full overflow-hidden bg-slate-100 border-b border-[#c5a059]/30">
                  {prog.photo ? (
                    <img src={prog.photo} alt={prog.title} loading="lazy" className="absolute inset-0 size-full object-cover" />
                  ) : <ImagePlaceholder className="h-full w-full min-h-48" />}
                  <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#5e1224] text-[#c5a059] border border-[#c5a059] text-[10px] font-bold uppercase tracking-wider shadow">
                    {prog.badge}
                  </span>
                </div>

                {/* Contenido de la tarjeta */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h2
                      style={{ fontFamily: "'Roboto Slab', serif" }}
                      className="text-lg sm:text-xl font-bold text-[#5e1224] leading-snug"
                    >
                      {prog.title}
                    </h2>
                    <div className="mt-2 mb-3 h-0.5 w-10 bg-[#c5a059]" />
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {prog.desc}
                    </p>
                  </div>

                  {/* Horario y Lugar */}
                  <div className="p-3.5 rounded-xl bg-[#fdfaf3] border border-[#c5a059]/40 space-y-1.5 text-xs">
                    <div className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-[#5e1224] shrink-0 mt-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      <div>
                        <span className="font-bold text-[#5e1224]">Horario: </span>
                        <span className="text-slate-700">{prog.schedule}</span>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <svg
                        className="w-4 h-4 text-[#5e1224] shrink-0 mt-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <div>
                        <span className="font-bold text-[#5e1224]">Lugar: </span>
                        <span className="text-slate-700">{prog.place}</span>
                      </div>
                    </div>
                  </div>

                  {/* Requisitos */}
                  <div className="pt-2 border-t border-slate-100">
                    <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#5e1224] mb-2">
                      Requisitos e indicaciones:
                    </h3>
                    <ul className="space-y-1.5">
                      {prog.requirements.map((req, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#c5a059] shrink-0 mt-1.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        /* VISTA 1: COMEDOR PARROQUIAL */
        <div className="max-w-6xl mx-auto space-y-10">
          {/* Bloque Principal Horizontal: Fotografía + Misión del Comedor */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-6 sm:p-10 rounded-3xl border-2 border-[#c5a059]/40 bg-white shadow-xs">
            <div className="lg:col-span-6 rounded-2xl overflow-hidden border-2 border-[#c5a059] shadow-lg h-72 sm:h-80 bg-slate-100">
              <img
                src={COMEDOR_DATA.mainPhoto}
                alt={COMEDOR_DATA.title}
                loading="lazy"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500 block"
              />
            </div>

            <div className="lg:col-span-6 space-y-4">
              <span className="inline-block px-3.5 py-1 rounded-full bg-[#5e1224]/10 text-[#5e1224] text-xs font-bold uppercase tracking-wider">
                {COMEDOR_DATA.badge}
              </span>
              <h2
                style={{ fontFamily: "'Roboto Slab', serif" }}
                className="text-2xl sm:text-3xl font-bold text-[#5e1224] leading-tight"
              >
                {COMEDOR_DATA.title}
              </h2>
              <div className="h-0.5 w-14 bg-[#c5a059]" />
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {COMEDOR_DATA.description}
              </p>
            </div>
          </div>

          {/* 3 Tarjetas de Información Clave */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {COMEDOR_DATA.cards.map((card) => (
              <div
                key={card.title}
                className={`p-7 rounded-2xl border-2 transition-all ${
                  card.featured
                    ? 'border-[#5e1224] bg-[#5e1224] text-white shadow-md'
                    : 'border-[#c5a059]/40 bg-slate-50/60 text-slate-800 hover:border-[#c5a059] hover:bg-white'
                }`}
              >
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#c5a059]">
                  {card.label}
                </span>
                <h3
                  style={{ fontFamily: "'Roboto Slab', serif" }}
                  className={`text-lg sm:text-xl font-bold mt-1.5 ${
                    card.featured ? 'text-white' : 'text-[#5e1224]'
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`text-xs sm:text-sm mt-2.5 leading-relaxed ${
                    card.featured ? 'text-white/85' : 'text-slate-600'
                  }`}
                >
                  {card.content}
                </p>
                {card.highlight && (
                  <p className="mt-2 text-sm font-bold text-[#5e1224]">
                    {card.highlight}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Galería del comedor */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {COMEDOR_DATA.gallery.map(({ src, alt }) => (
              <div
                key={src}
                className="group aspect-3/4 rounded-2xl overflow-hidden border-2 border-[#c5a059]/40 bg-slate-100 shadow-xs hover:border-[#5e1224] hover:shadow-md transition-all"
              >
                <img
                  src={src}
                  alt={alt}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </PageShell>
  )
}

export default ServiciosPage
