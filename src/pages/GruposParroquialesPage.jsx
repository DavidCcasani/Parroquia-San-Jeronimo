import PageShell from '../components/PageShell'

// Lista de Grupos Parroquiales con fotos de referencia listas para reemplazar
const GRUPOS_PARROQUIALES = [
  {
    id: 'pastoral-parroquial',
    name: 'Pastoral Parroquial',
    photo: '/imagenes/imagenes galeria/39.jpg',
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
    photo: '/imagenes/imagenes galeria/img121.jpg',
    desc: 'Hermandad tradicional dedicada al culto y cuidado de la sagrada imagen del Niño Jesús de Reyes, coordinando las festividades de enero, la Bajada de Reyes, misas y expresiones de fe popular.',
  },
  {
    id: 'centro-cultural-kusi-warmas',
    name: 'Centro Cultural Parroquial Kusi Warmas (Redes Sociales)',
    photo: '/imagenes/grupos/centro-cultural-kusi-warmas.jpg',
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
    photo: '/imagenes/imagenes galeria/img070.jpg',
    desc: 'Agentes pastorales que llevan la Palabra de Dios, la enseñanza de la doctrina cristiana en quechua y castellano, y la animación litúrgica a las comunidades campesinas y anexos rurales de la jurisdicción.',
  },
  {
    id: 'catequesis-de-ninos',
    name: 'Catequesis de Niños',
    photo: '/imagenes/imagenes galeria/img074.jpg',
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
    photo: '/imagenes/grupos/coro-procesional.jpg',
    desc: 'Coro tradicional encargado de entonar los cánticos penitenciales, himnos sacros en quechua y castellano, y plegarias marianas durante las procesiones solemnes y la Semana Santa en San Jerónimo.',
  },
  {
    id: 'equipo-de-liturgia',
    name: 'Equipo de Liturgia',
    photo: '/imagenes/imagenes galeria/img027.jpg',
    desc: 'Proclamadores de la Palabra y ministros laicos que colaboran directamente con los sacerdotes en el cuidado del culto divino, la preparación de los ornamentos y el orden de las celebraciones eucarísticas.',
  },
]

// Directorio de personas que apoyan en la iglesia (solo foto, nombre y cargo)
const DIRECTORIO_PERSONAS = [
  {
    id: 'dir-1',
    name: 'P. Moisés Rojas Alcarraz',
    role: 'Párroco de San Jerónimo',
    photo: '/imagenes/parrocos/Parroco 2016-......jpg',
  },
  {
    id: 'dir-2',
    name: 'Pbro. Víctor Raúl Huamán',
    role: 'Vicario Parroquial',
    photo: '/imagenes/imagenes galeria/img070.jpg',
  },
  {
    id: 'dir-3',
    name: 'María Elena Quispe Palomino',
    role: 'Secretaría y Despacho Parroquial',
    photo: '/imagenes/imagenes galeria/54.jpg',
  },
  {
    id: 'dir-4',
    name: 'Juan Carlos Altamirano Rojas',
    role: 'Sacristán Mayor',
    photo: '/imagenes/imagenes galeria/52.jpg',
  },
  {
    id: 'dir-5',
    name: 'Rosaura Céspedes de Huamán',
    role: 'Coordinadora de Catequesis',
    photo: '/imagenes/imagenes galeria/39.jpg',
  },
  {
    id: 'dir-6',
    name: 'Pedro Pablo Silvera Carrasco',
    role: 'Coordinador de Pastoral Rural',
    photo: '/imagenes/imagenes galeria/img007.jpg',
  },
  {
    id: 'dir-7',
    name: 'Carmen Luzmina Vivanco',
    role: 'Responsable del Comedor Parroquial',
    photo: '/imagenes/imagenes galeria/img051.jpg',
  },
  {
    id: 'dir-8',
    name: 'Luis Alberto Samanez Flores',
    role: 'Coordinador del Equipo de Liturgia',
    photo: '/imagenes/imagenes galeria/img027.jpg',
  },
  {
    id: 'dir-9',
    name: 'Lucía Fernanda Vivanco Soto',
    role: 'Coordinadora de Pastoral Juvenil',
    photo: '/imagenes/grupos/centro-cultural-kusi-warmas.jpg',
  },
]

function GruposParroquialesPage({ activeComunidad = 'directorio' }) {
  const isDirectorio = activeComunidad === 'directorio'

  return (
    <PageShell
      title={isDirectorio ? 'Directorio Parroquial' : 'Grupos Parroquiales'}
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
                <img
                  src={person.photo}
                  alt={person.name}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                />
              </div>

              {/* Solo Nombre y Cargo */}
              <div className="p-4 w-full flex-1 flex flex-col justify-center">
                <h2
                  style={{ fontFamily: "'Roboto Slab', serif" }}
                  className="text-base font-bold text-[#5e1224] leading-snug"
                >
                  {person.name}
                </h2>
                <div className="my-2 mx-auto h-0.5 w-8 bg-[#c5a059]" />
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600">
                  {person.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* VISTA 1: GRUPOS PARROQUIALES */
        <div className="space-y-8 max-w-5xl mx-auto">
          {GRUPOS_PARROQUIALES.map((group, idx) => {
            const isReverse = idx % 2 === 1

            return (
              <article
                key={group.id}
                className={`group rounded-2xl overflow-hidden border-2 border-[#c5a059]/40 bg-white shadow-sm hover:border-[#5e1224] hover:shadow-xl transition-all flex flex-col md:h-[270px] ${
                  isReverse ? 'md:flex-row-reverse' : 'md:flex-row'
                }`}
              >
                {/* Fotografía de referencia del grupo */}
                <div className="md:w-5/12 relative h-56 sm:h-64 md:h-full overflow-hidden bg-slate-100 shrink-0">
                  <img
                    src={group.photo}
                    alt={group.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 block"
                  />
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
