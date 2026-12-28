import PageShell from '../components/PageShell'
import ImagePlaceholder from '../components/ImagePlaceholder'

// Lista cronológica de festividades con el programa completo de cada celebración.
const FESTIVIDADES_ANUALES = [
  {
    id: 'bajada-de-reyes',
    day: '06',
    month: 'ENERO',
    title: 'Bajada de Reyes',
    photo: '/imagenes/festividades/bajada-de-reyes.jpg',
    photoAlt: 'Tríptico de la adoración de los Reyes Magos',
    credit: {
      caption: 'Adoración de los Reyes Magos, siglo XVI',
      author: 'Anónimo',
      source: 'https://commons.wikimedia.org/wiki/File:Adoraci%C3%B3n_de_los_Reyes_Magos_El_Prado_P002217.jpg',
      license: 'Dominio público',
    },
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
    photo: '/imagenes/festividades/nino-jesus-de-praga.jpg',
    photoAlt: 'Imagen original del Niño Jesús de Praga con manto rojo',
    credit: {
      caption: 'Niño Jesús de Praga, República Checa',
      author: 'Fotobanka ČTK, René Fluger',
      source: 'https://commons.wikimedia.org/wiki/File:Child_Jesus_of_Prague_(original_statue)_(crop).jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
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
    photo: '/imagenes/festividades/virgen-de-la-candelaria.jpg',
    photoAlt: 'Altar de la Virgen de la Candelaria en la iglesia de San Juan Bautista de Puno',
    credit: {
      caption: 'Santuario de la Candelaria, Puno',
      author: 'Miguel Angel Chong',
      source: 'https://commons.wikimedia.org/wiki/File:Altar_Virgen_de_la_Candelaria_SJB%2C_Puno.jpg',
      license: 'CC BY 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/4.0',
    },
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
    photo: '/imagenes/festividades/semana-santa.jpg',
    photoAlt: 'Procesión de Semana Santa en la plaza de Ayacucho',
    credit: {
      caption: 'Semana Santa en Ayacucho',
      author: 'Grupotres21',
      source: 'https://commons.wikimedia.org/wiki/File:Semana_Santa_en_Ayacucho_.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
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
    photo: '/imagenes/festividades/santu-yaykuy.jpg',
    photoAlt: 'Pintura de la entrada de la procesión del Corpus Christi en la catedral del Cusco',
    credit: {
      caption: 'Ingreso a la catedral del Cusco, pintura',
      author: 'Basilio de Santa Cruz Pumacallao',
      source: 'https://commons.wikimedia.org/wiki/File:Procesi%C3%B3n_del_Corpus_Cristi%2C_Cusco.jpg',
      license: 'Dominio público',
    },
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
    photo: '/imagenes/festividades/corpus-christi.jpg',
    photoAlt: 'Vista panorámica de la procesión del Corpus Christi en el Cusco',
    credit: {
      caption: 'Corpus Christi en el Cusco, pintura',
      author: 'Anónimo',
      source: 'https://commons.wikimedia.org/wiki/File:Procesi%C3%B3n_del_Corpus_Christi_en_el_Cuzco.jpg',
      license: 'Dominio público',
    },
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
    photo: '/imagenes/festividades/santu-qarquy.jpg',
    photoAlt: 'Fieles llevan en andas a Santa Ana al salir de la catedral del Cusco',
    credit: {
      caption: 'Salida de Santa Ana, Cusco',
      author: 'David Stanley',
      source: 'https://commons.wikimedia.org/wiki/File:Statue_of_Santa_Ana_being_carried_from_the_Catedral_del_Cusco%2C_Peru%2C_for_the_Corpus_Christi_procession_-_24_July_2012.jpg',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    },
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
    photo: '/imagenes/festividades/virgen-del-carmen.jpg',
    photoAlt: 'Procesión nocturna de la Virgen del Carmen en Paucartambo, Cusco',
    credit: {
      caption: 'Virgen del Carmen en Paucartambo',
      author: 'JoaquinBoluarte',
      source: 'https://commons.wikimedia.org/wiki/File:Virgen_del_Carmen_durante_la_festividad_de_Paucartambo.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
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
    id: 'senor-de-la-exaltacion',
    day: '14',
    month: 'SEPT',
    title: 'Señor de la Exaltación',
    photo: '/imagenes/patrimonio/altar-crucificado.webp',
    photoAlt: 'Señor de la Exaltación en el templo de San Jerónimo',
    desc: 'Cada 14 de septiembre, la comunidad de San Jerónimo celebra al Señor de la Exaltación. La festividad incluye vísperas, misa y procesión. Los horarios de cada año se confirmarán en el programa parroquial.',
    schedule: [],
  },
  {
    id: 'san-jeronimo',
    day: '30',
    month: 'SEPT',
    title: 'Fiesta Patronal de San Jerónimo',
    photo: '/imagenes/imagenes arqui/WhatsApp Image 2025-09-05 at 12.06.19 PM (2).jpeg',
    photoAlt: 'Imagen de San Jerónimo con las vestiduras rojas de la fiesta patronal',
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
    photo: '/imagenes/festividades/cristo-rey.jpg',
    photoAlt: 'Cristo coronado en un vitral de la catedral de la Anunciación en Boston',
    credit: {
      caption: 'Vitral de Cristo Rey, Boston',
      author: 'Boston',
      source: 'https://commons.wikimedia.org/wiki/File:Melkite-Christ-the-King.jpg',
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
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
    photo: '/imagenes/festividades/inmaculada-y-navidad.jpg',
    photoAlt: 'Figuras del Niño Jesús, María, José y los Reyes Magos en un nacimiento peruano',
    credit: {
      caption: 'Nacimiento peruano',
      author: 'MiguelAlanCS',
      source: 'https://commons.wikimedia.org/wiki/File:Nacimiento_peruano.jpg',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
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
  return (
    <PageShell title="Festividades Religiosas">
      <div className="max-w-5xl mx-auto space-y-6">
        {FESTIVIDADES_ANUALES.map((fest) => (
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

                <figure className="w-full md:w-56 shrink-0">
                  <div className="h-44 md:h-36 rounded-xl overflow-hidden border border-[#c5a059]/40 bg-slate-100">
                    {fest.photo
                      ? <img src={fest.photo} alt={fest.photoAlt} loading="lazy" className="w-full h-full object-cover block" />
                      : <ImagePlaceholder className="h-full w-full" />}
                  </div>
                  {fest.credit && (
                    <figcaption className="mt-2 text-center text-xs leading-relaxed text-slate-600">
                      <span className="block">{fest.credit.caption}</span>
                      <a href={fest.credit.source} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#5e1224]">
                        {fest.credit.author}
                      </a>
                      {' · '}
                      {fest.credit.licenseUrl ? (
                        <a href={fest.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-[#5e1224]">
                          {fest.credit.license}
                        </a>
                      ) : fest.credit.license}
                    </figcaption>
                  )}
                </figure>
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

              {fest.schedule?.length > 0 && (
                <details className="group/program mt-5 border-t border-[#c5a059]/30 pt-4">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded-lg bg-[#fdfaf3] px-4 py-3 font-semibold text-[#5e1224] hover:bg-[#c5a059]/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5e1224] [&::-webkit-details-marker]:hidden">
                    <span>Ver programa completo</span>
                    <svg aria-hidden="true" className="h-5 w-5 shrink-0 transition-transform group-open/program:rotate-180" viewBox="0 0 20 20" fill="none">
                      <path d="m4 7 6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </summary>
                  <div className="mt-5 border-l-2 border-[#c5a059]/50 pl-4 sm:pl-6">
                    {fest.schedule.map((dayItem, dayIndex) => (
                      <section key={`${fest.id}-${dayIndex}`} className="relative pb-6 last:pb-0">
                        <span aria-hidden="true" className="absolute -left-[1.35rem] top-1.5 h-2.5 w-2.5 rounded-full bg-[#5e1224] sm:-left-[1.85rem]" />
                        <p className="text-xs font-bold uppercase tracking-wider text-[#8a6233]">{dayItem.tab}</p>
                        <h3 className="mt-1 font-serif text-lg font-bold text-[#5e1224]">{dayItem.heading}</h3>
                        <ul className="mt-3 space-y-2">
                          {dayItem.activities.map((activity, activityIndex) => (
                            <li key={activityIndex} className="grid grid-cols-[5.5rem_1fr] gap-3 text-sm leading-relaxed sm:grid-cols-[6.5rem_1fr] sm:text-base">
                              <time className="font-bold text-[#5e1224]">{activity.time}</time>
                              <span className="text-slate-700">{activity.text}</span>
                            </li>
                          ))}
                        </ul>
                      </section>
                    ))}
                  </div>
                </details>
              )}
          </article>
        ))}
      </div>
    </PageShell>
  )
}

export default FestividadesPage
