import { useState } from 'react'
import PageShell from '../components/PageShell'

// Lista cronológica de Festividades con fotos de referencia y cronograma por días (Propuesta 2: Pestañas por día)
const FESTIVIDADES_ANUALES = [
  {
    id: 'bajada-de-reyes',
    day: '06',
    month: 'ENERO',
    title: 'Bajada de Reyes',
    photo: '/imagenes/imagenes galeria/img121.jpg',
    desc: 'Tradicional adoración al Niño Jesús de Reyes con la participación de familias, cuadrillas y danzantes de la comunidad jeronimiana que acompañan la procesión y la Santa Misa.',
    schedule: [
      {
        tab: '05 Ene • Víspera',
        heading: 'Víspera de la Epifanía del Señor',
        activities: [
          { time: '06:30 PM', text: 'Rezo del Santo Rosario y vísperas solemnes en honor al Niño Jesús de Reyes.' },
          { time: '07:30 PM', text: 'Presentación de cuadrillas de pastores y cánticos tradicionales en el atrio.' },
        ],
      },
      {
        tab: '06 Ene • Día Central',
        heading: 'Solemnidad de la Bajada de Reyes',
        activities: [
          { time: '10:00 AM', text: 'Misa Solemne de Epifanía presidida en el Templo Matriz junto a la Hermandad del Niño Jesús de Reyes.' },
          { time: '11:30 AM', text: 'Tradicional procesión y adoración de los Reyes Magos y comparsas por la Plaza de Armas.' },
        ],
      },
    ],
  },
  {
    id: 'nino-jesus-de-praga',
    day: '25',
    month: 'ENERO',
    title: 'Festividad del Niño Jesús de Praga',
    photo: '/imagenes/imagenes galeria/img074.jpg',
    desc: 'Veneración y fiesta devocional en honor a la milagrosa imagen del Niño Jesús de Praga conservada en el interior de nuestro templo colonial, congregando a niños, familias y devotos.',
    schedule: [
      {
        tab: '24 Ene • Víspera',
        heading: 'Vísperas y Novenario al Niño Jesús de Praga',
        activities: [
          { time: '06:00 PM', text: 'Rezo del Santo Rosario, conclusión de la novena y bendición de las familias.' },
          { time: '07:00 PM', text: 'Misa de Vísperas y cánticos de alabanza en el altar del Niño Jesús de Praga.' },
        ],
      },
      {
        tab: '25 Ene • Día Central',
        heading: 'Solemnidad del Divino Niño Jesús de Praga',
        activities: [
          { time: '10:00 AM', text: 'Solemne Eucaristía de Fiesta con participación especial de la Catequesis de Niños y mayordomos.' },
          { time: '11:30 AM', text: 'Procesión de la sagrada imagen del Niño Jesús de Praga alrededor de la Plaza Principal.' },
        ],
      },
    ],
  },
  {
    id: 'virgen-de-la-candelaria',
    day: '02',
    month: 'FEBRERO',
    title: 'Festividad de la Virgen de la Candelaria',
    photo: '/imagenes/imagenes galeria/img118.jpg',
    desc: 'Fiesta de la Presentación del Señor y Purificación de Nuestra Señora. Los fieles acuden al templo portando cirios para su bendición y acompañan la procesión de la Mamacha Candelaria.',
    schedule: [
      {
        tab: '01 Feb • Víspera',
        heading: 'Vísperas Solemnes a Nuestra Señora de la Candelaria',
        activities: [
          { time: '06:30 PM', text: 'Rezo del Santo Rosario y novena en el altar de la Virgen de la Candelaria.' },
          { time: '07:30 PM', text: 'Misa de Vísperas y homenaje de cánticos marianos en quechua y castellano.' },
        ],
      },
      {
        tab: '02 Feb • Día Central',
        heading: 'Fiesta de la Luz y Procesión de la Virgen de la Candelaria',
        activities: [
          { time: '09:30 AM', text: 'Bendición de candelas y cirios en el atrio e ingreso procesional de la luz al Templo Matriz.' },
          { time: '10:00 AM', text: 'Misa Solemne de Fiesta y recorrido procesional de la Virgen de la Candelaria por la plaza.' },
        ],
      },
    ],
  },
  {
    id: 'semana-santa',
    day: 'MAR',
    month: 'ABRIL',
    title: 'Semana Santa en San Jerónimo',
    photo: '/imagenes/imagenes galeria/img129.jpg',
    desc: 'Días solemnes de recogimiento, Vía Crucis, Sermón de las Siete Palabras, procesión del Cristo de la Pasión y del Santo Sepulcro, culminando con la Vigilia Pascual de Resurrección.',
    schedule: [
      {
        tab: 'Dom. de Ramos',
        heading: 'Domingo de Ramos — Entrada Triunfal en Jerusalén',
        activities: [
          { time: '07:00 AM', text: 'Concentración de fieles y bendición solemne de ramos y palmas.' },
          { time: '08:00 AM', text: 'Procesión del Señor del Triunfo hacia el Templo Matriz y Santa Misa.' },
        ],
      },
      {
        tab: 'Lun – Mié Santo',
        heading: 'Lunes, Martes y Miércoles Santo — Días de Reconciliación',
        activities: [
          { time: '04:00 PM', text: 'Jornadas penitenciales de confesiones y dirección espiritual en el templo.' },
          { time: '06:30 PM', text: 'Eucaristía vespertina y procesiones de reflexión por las calles del distrito.' },
        ],
      },
      {
        tab: 'Jueves Santo',
        heading: 'Jueves Santo — Institución de la Eucaristía y del Sacerdocio',
        activities: [
          { time: '06:00 PM', text: 'Misa Vespertina de la Cena del Señor y gesto del Lavatorio de los Pies.' },
          { time: '08:00 PM', text: 'Traslado del Santísimo Sacramento al Monumento y turnos de adoración nocturna.' },
        ],
      },
      {
        tab: 'Viernes Santo',
        heading: 'Viernes Santo — Pasión y Muerte del Señor',
        activities: [
          { time: '05:00 AM', text: 'Vía Crucis parroquial con estaciones preparadas por las familias y barrios.' },
          { time: '03:00 PM', text: 'Sermón de las Siete Palabras y Celebración Litúrgica de la Pasión del Señor.' },
          { time: '07:00 PM', text: 'Solemne procesión del Santo Sepulcro y la Virgen Dolorosa acompañada por el Coro Procesional.' },
        ],
      },
      {
        tab: 'Sábado y Pascua',
        heading: 'Vigilia Pascual y Domingo de Resurrección',
        activities: [
          { time: '08:00 PM', text: 'Solemne Vigilia Pascual (Sábado Santo): bendición del fuego nuevo y canto del Pregón Pascual.' },
          { time: '05:00 AM', text: 'Misa de Aurora y procesión festiva del Señor de la Resurrección en la Plaza de Armas.' },
        ],
      },
    ],
  },
  {
    id: 'santu-yaykuy',
    day: 'MAY',
    month: 'JUNIO',
    title: 'Santu Yaykuy (Ingreso de los Santos)',
    photo: '/imagenes/imagenes galeria/img153.jpg',
    desc: 'Tradicional llegada y recibimiento de las imágenes sagradas de los santos patronos desde las distintas comunidades y capillas hacia el Templo Matriz de San Jerónimo, ocho días antes de la solemnidad de Corpus Christi, entre cánticos, música tradicional y profunda fe comunitaria.',
    schedule: [
      {
        tab: 'Recibimiento',
        heading: 'Peregrinación y Llegada desde las Comunidades',
        activities: [
          { time: '08:00 AM', text: 'Salida en peregrinación de las imágenes patronales desde los anexos y comunidades rurales.' },
          { time: '11:00 AM', text: 'Encuentro fraterno y bienvenida en las entradas del distrito con música tradicional y flores.' },
        ],
      },
      {
        tab: 'Ingreso al Templo',
        heading: 'Ingreso Solemne al Templo Matriz',
        activities: [
          { time: '02:00 PM', text: 'Ingreso procesional de las andas sagradas al atrio y nave central del Templo Colonial.' },
          { time: '04:00 PM', text: 'Liturgia de acción de gracias y colocación de las imágenes para el novenario de Corpus Christi.' },
        ],
      },
    ],
  },
  {
    id: 'corpus-christi',
    day: 'MES',
    month: 'JUNIO',
    title: 'Solemnidad de Corpus Christi',
    photo: '/imagenes/imagenes galeria/img187.jpg',
    desc: 'Adoración y procesión solemne del Santísimo Sacramento alrededor de la Plaza de Armas sobre alfombras florales elaboradas por las instituciones, barrios y grupos parroquiales.',
    schedule: [
      {
        tab: 'Víspera y Alfombras',
        heading: 'Preparación de Altares y Alfombras Florales',
        activities: [
          { time: '06:00 PM', text: 'Vísperas solemnes y exposición del Santísimo Sacramento en el Templo Matriz.' },
          { time: '05:00 AM', text: 'Elaboración comunitaria de alfombras de flores y armado de altares alrededor de la Plaza de Armas.' },
        ],
      },
      {
        tab: 'Día Central',
        heading: 'Solemne Eucaristía y Procesión del Cuerpo de Cristo',
        activities: [
          { time: '10:00 AM', text: 'Misa Solemne de Corpus Christi concelebrada con presencia de todas las hermandades y comunidades.' },
          { time: '11:30 AM', text: 'Procesión del Santísimo Sacramento por los cuatro altares de la plaza y bendición solemne.' },
        ],
      },
    ],
  },
  {
    id: 'santu-qarquy',
    day: 'OCTAVA',
    month: 'JUNIO',
    title: 'Santu Qarquy (Despedida y Retorno de los Santos)',
    photo: '/imagenes/imagenes galeria/img161.jpg',
    desc: 'Emotiva despedida y peregrinación de retorno de las imágenes de los santos patronos hacia sus respectivas comunidades y capillas de origen, celebrada ocho días después del Corpus Christi con altares, comparsas, cánticos en quechua y el acompañamiento devoto del pueblo jeronimiano.',
    schedule: [
      {
        tab: 'Misa de Despedida',
        heading: 'Octava de Corpus Christi y Bendición de Envío',
        activities: [
          { time: '09:00 AM', text: 'Santa Misa de despedida en honor a los santos patronos de las comunidades y anexos.' },
          { time: '10:30 AM', text: 'Salida solemne de las imágenes al atrio del templo entre cánticos en quechua y repique de campanas.' },
        ],
      },
      {
        tab: 'Peregrinación de Retorno',
        heading: 'Acompañamiento hacia las Capillas de Origen',
        activities: [
          { time: '11:30 AM', text: 'Recorrido procesional de despedida por las calles principales con paradas en altares familiares.' },
          { time: '02:00 PM', text: 'Retorno en peregrinación hacia cada comunidad rural acompañado por mayordomos, músicos y devotos.' },
        ],
      },
    ],
  },
  {
    id: 'virgen-del-carmen',
    day: '16',
    month: 'JULIO',
    title: 'Festividad de la Virgen del Carmen',
    photo: '/imagenes/imagenes galeria/img224.jpg',
    desc: 'Celebraciones eucarísticas, novenas y procesión mariana en comunión espiritual con el Convento de las Madres Carmelitas y la feligresía del valle.',
    schedule: [
      {
        tab: '07–14 Jul • Novena',
        heading: 'Novenario en Honor a Nuestra Señora del Carmen',
        activities: [
          { time: '06:00 PM', text: 'Rezo del Santo Rosario, novena e imposición del Santo Escapulario.' },
          { time: '07:00 PM', text: 'Celebración eucarística animada por los coros y grupos parroquiales.' },
        ],
      },
      {
        tab: '15 Jul • Víspera',
        heading: 'Solemnes Vísperas y Serenata Mariana',
        activities: [
          { time: '07:00 PM', text: 'Misa de Vísperas en honor a la Virgen del Carmen.' },
          { time: '08:30 PM', text: 'Homenaje musical, cánticos marianos y confraternidad en el atrio.' },
        ],
      },
      {
        tab: '16 Jul • Día Central',
        heading: 'Solemnidad de Nuestra Señora del Carmen',
        activities: [
          { time: '10:00 AM', text: 'Solemne Misa Central de Fiesta en comunión con las Madres Carmelitas.' },
          { time: '11:30 AM', text: 'Procesión de la sagrada imagen de la Virgen del Carmen por el perímetro de la plaza.' },
        ],
      },
    ],
  },
  {
    id: 'san-jeronimo',
    day: '30',
    month: 'SEPT',
    title: 'Fiesta Patronal de San Jerónimo',
    photo: '/imagenes/imagenes arqui/WhatsApp Image 2025-09-05 at 12.06.19 PM (2).jpeg',
    desc: 'Solemnidad central de nuestro santo patrono y Doctor de la Iglesia. Congrega a todo el pueblo con novenas, vísperas, misa central concelebrada y procesión por la Plaza de Armas.',
    schedule: [
      {
        tab: '20–28 Sept • Novena',
        heading: 'Novenario Patronal a San Jerónimo Doctor',
        activities: [
          { time: '06:00 PM', text: 'Santo Rosario y novena patronal con participación de instituciones, barrios y comunidades.' },
          { time: '07:00 PM', text: 'Santa Misa de novena en el Templo Colonial de San Jerónimo.' },
        ],
      },
      {
        tab: '29 Sept • Víspera',
        heading: 'Vísperas Solemnes de la Fiesta Patronal',
        activities: [
          { time: '07:00 PM', text: 'Solemne Misa de Vísperas y bendición de ornamentos y ofrendas.' },
          { time: '08:30 PM', text: 'Serenata tradicional, repique general de campanas y homenaje cultural en la Plaza de Armas.' },
        ],
      },
      {
        tab: '30 Sept • Día Central',
        heading: 'Solemnidad de San Jerónimo — Patrono del Distrito',
        activities: [
          { time: '06:00 AM', text: 'Salva de camaretazos, repique de campanas y Misa de Alba.' },
          { time: '10:00 AM', text: 'Misa Central Solemne concelebrada con presencia de autoridades y todo el pueblo jeronimiano.' },
          { time: '11:30 AM', text: 'Tradicional procesión de la efigie colonial de San Jerónimo alrededor de la Plaza Principal.' },
        ],
      },
    ],
  },
  {
    id: 'cristo-rey',
    day: 'NOV',
    month: 'NOVIEMBRE',
    title: 'Solemnidad de Jesucristo, Rey del Universo (Cristo Rey)',
    photo: '/imagenes/imagenes galeria/img248.jpg',
    desc: 'Cierre solemne del Año Litúrgico proclamando la realeza de Nuestro Señor Jesucristo con adoración eucarística, comunión de todos los grupos parroquiales y procesión.',
    schedule: [
      {
        tab: 'Sábado • Vigilia',
        heading: 'Vigilia Eucarística y Adoración a Cristo Rey',
        activities: [
          { time: '06:00 PM', text: 'Hora Santa, exposición del Santísimo Sacramento y oración con los grupos parroquiales.' },
          { time: '07:00 PM', text: 'Santa Misa de Vísperas de la Solemnidad de Cristo Rey.' },
        ],
      },
      {
        tab: 'Domingo • Día Central',
        heading: 'Solemnidad de Cristo Rey del Universo',
        activities: [
          { time: '10:00 AM', text: 'Misa Solemne de clausura del Año Litúrgico y consagración de las familias a Cristo Rey.' },
          { time: '11:30 AM', text: 'Procesión solemne y bendición con el Santísimo Sacramento en el atrio del Templo Matriz.' },
        ],
      },
    ],
  },
  {
    id: 'inmaculada-y-navidad',
    day: '24–25',
    month: 'DIC',
    title: 'Natividad del Señor y Misa de Gallo',
    photo: '/imagenes/imagenes galeria/JULIO-3.jpg',
    desc: 'Tiempo de Adviento, celebración de la Inmaculada Concepción y la tradicional Misa de Gallo en la Nochebuena celebrando el nacimiento del Salvador.',
    schedule: [
      {
        tab: '24 Dic • Nochebuena',
        heading: 'Vigilia de la Natividad y Misa de Gallo',
        activities: [
          { time: '08:00 PM', text: 'Bendición del nacimiento parroquial y villancicos tradicionales con los coros de la parroquia.' },
          { time: '10:00 PM', text: 'Solemne Misa de Gallo celebrando el nacimiento de Nuestro Señor Jesucristo.' },
        ],
      },
      {
        tab: '25 Dic • Navidad',
        heading: 'Solemnidad de la Natividad del Señor',
        activities: [
          { time: '10:00 AM', text: 'Misa Solemne de Navidad y bendición de las imágenes del Niño Jesús de las familias.' },
          { time: '11:30 AM', text: 'Adoración de los niños y familias ante el pesebre del Templo Matriz.' },
        ],
      },
    ],
  },
]

function FestividadesPage() {
  // Guarda el índice de la pestaña activa para cada festividad (por defecto 0)
  const [activeTabs, setActiveTabs] = useState({})

  const handleSelectTab = (festId, tabIdx) => {
    setActiveTabs((prev) => ({
      ...prev,
      [festId]: tabIdx,
    }))
  }

  return (
    <PageShell title="Festividades Religiosas">
      <div className="max-w-5xl mx-auto space-y-6">
        {FESTIVIDADES_ANUALES.map((fest) => {
          const currentTabIdx = activeTabs[fest.id] ?? 0
          const activeDay = fest.schedule?.[currentTabIdx]

          return (
            <article
              key={fest.id}
              className="group rounded-2xl border-2 border-[#c5a059]/40 bg-white shadow-xs hover:border-[#5e1224] hover:shadow-lg transition-all p-5 sm:p-6"
            >
              {/* Encabezado principal de la festividad */}
              <div className="flex flex-col md:flex-row items-center gap-6">
                {/* Medallón / Insignia de Fecha */}
                <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl bg-[#5e1224] text-[#c5a059] border-2 border-[#c5a059] flex flex-col items-center justify-center shrink-0 shadow-md">
                  <span
                    style={{ fontFamily: "'Roboto Slab', serif" }}
                    className="text-xl sm:text-2xl font-extrabold leading-none"
                  >
                    {fest.day}
                  </span>
                  <span className="text-[11px] font-bold uppercase tracking-widest mt-1.5 text-white/90">
                    {fest.month}
                  </span>
                </div>

                {/* Fotografía de referencia */}
                <div className="w-full md:w-56 h-44 md:h-36 rounded-xl overflow-hidden border border-[#c5a059]/40 bg-slate-100 shrink-0">
                  <img
                    src={fest.photo}
                    alt={fest.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                  />
                </div>

                {/* Título y Descripción */}
                <div className="flex-1 text-center md:text-left">
                  <h2
                    style={{ fontFamily: "'Roboto Slab', serif" }}
                    className="text-lg sm:text-xl font-bold text-[#5e1224] leading-snug"
                  >
                    {fest.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                    {fest.desc}
                  </p>
                </div>
              </div>

              {/* Pestañas interactivas por día (Propuesta 2) */}
              {fest.schedule && fest.schedule.length > 0 && (
                <div className="mt-5 pt-4 border-t border-[#c5a059]/30">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#5e1224]/80 flex items-center gap-1.5">
                      <svg
                        className="w-3.5 h-3.5 text-[#c5a059]"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                        <line x1="16" y1="2" x2="16" y2="6" />
                        <line x1="8" y1="2" x2="8" y2="6" />
                        <line x1="3" y1="10" x2="21" y2="10" />
                      </svg>
                      Programa por día
                    </span>

                    <div className="flex flex-wrap gap-1.5">
                      {fest.schedule.map((dayItem, idx) => {
                        const isSelected = idx === currentTabIdx
                        return (
                          <button
                            key={dayItem.tab}
                            aria-pressed={isSelected}
                            type="button"
                            onClick={() => handleSelectTab(fest.id, idx)}
                            className={`min-h-11 px-3 py-2 rounded-lg text-sm font-bold transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#5e1224] text-[#c5a059] border border-[#c5a059] shadow-xs'
                                : 'bg-[#fdfaf3] hover:bg-[#5e1224]/10 text-slate-700 border border-[#c5a059]/40'
                            }`}
                          >
                            {dayItem.tab}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  {/* Contenido del día seleccionado */}
                  {activeDay && (
                    <div className="p-4 sm:p-6 rounded-xl bg-[#fdfaf3] border border-[#c5a059]/40 space-y-2.5">
                      <h3
                        style={{ fontFamily: "'Roboto Slab', serif" }}
                        className="text-base sm:text-lg font-bold text-[#5e1224]"
                      >
                        {activeDay.heading}
                      </h3>

                      <div className="space-y-2">
                        {activeDay.activities.map((act, i) => (
                          <div
                            key={i}
                            className="grid grid-cols-[5rem_1fr] items-baseline gap-3 border-t border-[#c5a059]/30 py-2 text-sm sm:text-base"
                          >
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-[#5e1224]/10 text-[#5e1224] font-bold text-xs shrink-0 w-fit">
                              <svg
                                className="w-3 h-3 text-[#5e1224]"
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
                              {act.time}
                            </span>
                            <span className="text-slate-700 leading-relaxed">
                              {act.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </article>
          )
        })}
      </div>
    </PageShell>
  )
}

export default FestividadesPage
