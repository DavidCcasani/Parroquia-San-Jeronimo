export const CHAPTERS = [
  { id: 'creacion', label: 'Historia del Templo' },
  { id: 'arquitectura', label: 'Arquitectura y Arte Sacro' },
  { id: 'parrocos', label: 'Párrocos' },
]

// Lista de Párrocos para el camino serpenteante vertical (ordenados del actual al más antiguo)
export const PARROCOS_HISTORICOS = [
  {
    id: 'parroco-2016',
    name: 'P. Moisés Rojas Alcarraz (2016 – Actualidad)',
    photo: '/imagenes/parrocos/Parroco 2016-......jpg',
    bio: 'Párroco actual de San Jerónimo desde el año 2016. Su labor pastoral se distingue por el fortalecimiento de los grupos parroquiales, la catequesis familiar y rural, el impulso de las obras sociales como el Comedor Parroquial y el cuidado constante del patrimonio histórico y litúrgico de nuestro templo colonial.',
  },
  {
    id: 'parroco-2008-2015',
    name: 'P. Adolfo Marcilla Patiño (2008 – 2015)',
    photo: '/imagenes/parrocos/Parroco 2008-2015.jpg',
    bio: 'Guió la Parroquia de San Jerónimo entre los años 2008 y 2015, promoviendo con dedicación la formación sacramental de la juventud, el acompañamiento espiritual a las hermandades y la evangelización activa en los barrios y comunidades anexas.',
  },
  {
    id: 'parroco-2008',
    name: 'P. Leopoldo Huamán Chiclla (2008)',
    photo: '/imagenes/parrocos/Parroco 2008.jpg',
    bio: 'Sirvió pastoralmente a la comunidad jeronimiana durante el año 2008, destacándose por su cercanía fraterna con los fieles, su predicación en quechua y castellano, y su celo por la vida litúrgica y sacramental.',
  },
  {
    id: 'parroco-2004-2008',
    name: 'P. José D. Paliza Pinto (2004 – 2008)',
    photo: '/imagenes/parrocos/Parroco 2004-2008.jpg',
    bio: 'Pastoreó la parroquia entre 2004 y 2008, impulsando la participación de los laicos, la animación de la liturgia, el trabajo con los catequistas parroquiales y la conservación de las tradiciones religiosas del distrito.',
  },
  {
    id: 'parroco-1997-2004',
    name: 'P. Mario Santi Guizado (1997 – 2004)',
    photo: '/imagenes/parrocos/Parroco 1997-2004.jpg',
    bio: 'Estuvo al frente de la Parroquia de San Jerónimo desde 1997 hasta 2004, acompañando con espíritu misionero a las familias del valle del Chumbao y fortaleciendo la labor pastoral en las comunidades campesinas.',
  },
  {
    id: 'parroco-1986-1997',
    name: 'P. Jesús López Pérez (1986 – 1997)',
    photo: '/imagenes/parrocos/Parroco 1986-1997.jpg',
    bio: 'Dedicó once años de fecundo ministerio sacerdotal en San Jerónimo (1986 – 1997), recordado con profundo cariño por su entrega caritativa, su acompañamiento en tiempos difíciles y su impulso a la catequesis y obras parroquiales.',
  },
  {
    id: 'parroco-1975-1986',
    name: 'Mons. Isidro Sala Ribera (1975 – 1986)',
    photo: '/imagenes/parrocos/Parroco 1975-1986.jpg',
    bio: 'Pastor de grata e imborrable memoria en San Jerónimo entre 1975 y 1986, quien posteriormente fue consagrado Obispo de la Diócesis de Abancay. Sembró una profunda huella de caridad, promoción humana y fervor evangelizador en todo nuestro pueblo.',
  },
]

export const CREACION_STAGES = [
  {
    step: '01',
    bg: '#6d1f2f',
    fg: '#f5efe1',
    category: 'Historia y doctrina colonial',
    title: 'La doctrina colonial y su plaza',
    paragraph:
      'Fundada en la comarca Chanka en la segunda mitad del siglo XVI. El trazo de la plaza, su arboleda y el templo matriz constituyeron el corazón de la fe y la vida civil en el valle de Andahuaylas.',
    buttonText: 'Conoce los orígenes',
    image: '/imagenes/imagenes historia/3.jpg',
    imageTitle: 'Vista histórica de la plaza y templo',
    imageCaption:
      'Perspectiva histórica de la Plaza Principal de San Jerónimo con su arboleda, el templo y el campanario virreinal exento.',
  },
  {
    step: '02',
    bg: '#d6a846',
    fg: '#1c1512',
    category: 'Memoria y arquitectura',
    title: 'El campanario exento de sillar',
    paragraph:
      'Levantado con sillares de piedra labrada y calicanto. Su torre campanario exenta de tres vanos, separada del templo para resistir los movimientos sísmicos andinos, se erige como vigía espiritual del valle.',
    buttonText: 'Conoce su estructura',
    image: '/imagenes/imagenes historia/4.jpg',
    imageTitle: 'Torre campanario y entorno histórico',
    imageCaption:
      'Registro fotográfico histórico del templo y su torre campanario de tres vanos de medio punto frente a la plaza.',
  },
  {
    step: '03',
    bg: '#2f5b46',
    fg: '#f5efe1',
    category: 'Cantería y bienvenida',
    title: 'El umbral sagrado y portón virreinal',
    paragraph:
      'El arco de medio punto de piedra labrada y el portón monumental de madera noble tachonada marcan el paso solemne entre la vida cotidiana del pueblo y la intimidad del recinto sagrado.',
    buttonText: 'Recorre sus detalles',
    image: '/imagenes/imagenes historia/11.jpg',
    imageTitle: 'Portón colonial y umbral hacia la plaza',
    imageCaption:
      'Perspectiva desde el interior del templo a través del portón colonial de madera tachonada hacia el atrio y la plaza.',
  },
  {
    step: '04',
    bg: '#e6c2a8',
    fg: '#1c1512',
    category: 'Campanas y tradición',
    title: 'Voz de bronce en el valle',
    paragraph:
      'Fundidas en la época virreinal, las campanas de San Jerónimo doblan en las solemnidades, anuncian el ángelus y convocan a la asamblea litúrgica de toda la feligresía chanka.',
    buttonText: 'Descubrir tradición',
    image: '/imagenes/imagenes historia/5.jpg',
    imageTitle: 'Campanario y campanas al atardecer',
    imageCaption:
      'El campanario virreinal con sus campanas centenarias de bronce recortadas contra el cielo del valle de Chumbao.',
  },
  {
    step: '05',
    bg: '#2c4566',
    fg: '#f5efe1',
    category: 'Patrimonio vivo',
    title: 'El templo y su atrio hoy',
    paragraph:
      'La fachada encalada, la portada de sillar, la cruz atrial y el amplio pavimento de piedra continúan congregando a las familias de San Jerónimo en una fe viva que custodia su legado histórico.',
    buttonText: 'Ver el patrimonio',
    image: '/imagenes/imagenes historia/6.jpeg',
    imageTitle: 'Atrio y fachada principal actual',
    imageCaption:
      'Vista actual del atrio adoquinado, la portada de piedra y la fachada del Templo Parroquial de San Jerónimo.',
  },
]

export const ARQUITECTURA_IMAGES = [
  {
    src: '/imagenes/imagenes arqui/14.jpg',
    caption: 'Efigie colonial de San Jerónimo con manto verde bordado en oro y maqueta del templo.',
  },
  {
    src: '/imagenes/imagenes arqui/20220526115751_IMG_7176.JPG',
    caption: 'Pintura mural virreinal en el arco del coro con motivos florales en rojo y azul.',
  },
  {
    src: '/imagenes/imagenes arqui/20220526115951_IMG_7184.JPG',
    caption: 'Detalle central del fresco mural con flor de ocho pétalos y roleos coloniales.',
  },
  {
    src: '/imagenes/imagenes arqui/20220526120009_IMG_7185.JPG',
    caption: 'Vista inferior de la baranda de forja artística y friso pictórico del coro.',
  },
  {
    src: '/imagenes/imagenes arqui/20220526120530_IMG_7197.JPG',
    caption: 'Relieve superior del tachón de bronce con cabeza de ave sobre madera noble.',
  },
  {
    src: '/imagenes/imagenes arqui/20220526120601_IMG_7198.JPG',
    caption: 'Vista lateral del herraje de bronce patinado en el portón del templo.',
  },
  {
    src: '/imagenes/imagenes arqui/20220526120642_IMG_7201.JPG',
    caption: 'Escultura en bronce fundido que adorna y refuerza la carpintería colonial.',
  },
  {
    src: '/imagenes/imagenes arqui/20220526120845_IMG_7203.JPG',
    caption: 'Aldaba monumental de bronce con follaje barroco y mascarón de león.',
  },
  {
    src: '/imagenes/imagenes arqui/20220526120903_IMG_7207.JPG',
    caption: 'Detalle de la argolla y mascarón zoomorfo de la aldaba principal.',
  },
  {
    src: '/imagenes/imagenes arqui/20220526121133_IMG_7211.JPG',
    caption: 'Torre campanario exenta de piedra sillar y calicanto con sus vanos y campanas.',
  },
  {
    src: '/imagenes/imagenes arqui/IMG_20200926_152647868.jpg',
    caption: 'Platería colonial repujada con figura de ángel turiferario y flores en relieve.',
  },
  {
    src: '/imagenes/imagenes arqui/IMG_20200927_102218677.jpg',
    caption: 'Campana mayor virreinal de bronce con vista hacia la plaza de San Jerónimo.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2025-09-05 at 12.06.19 PM (2).jpeg',
    caption: 'San Jerónimo en el presbiterio bajo el Cristo Crucificado con manto bordado en oro.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2025-09-05 at 12.09.18 PM (1).jpeg',
    caption: 'Aldabón barroco de bronce y clavazón colonial sobre la madera del portón.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2025-09-05 at 12.09.18 PM (2).jpeg',
    caption: 'Portón principal tachonado enmarcado por las dovelas de piedra sillar de la portada.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2026-11-26 at 11.14.22 AM.jpeg',
    caption: 'Frontal de plata repujada con el monograma IHS rodeado de roleos y follaje barroco.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2026-11-26 at 11.14.23 AM.jpeg',
    caption: 'Pieza de orfebrería litúrgica en plata repujada con querubín central y motivos vegetales.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2026-11-26 at 11.14.23 AM (1).jpeg',
    caption: 'Arco triunfal de piedra, arquerías laterales con pintura mural y retablo mayor al fondo.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2026-11-26 at 11.14.23 AM (2).jpeg',
    caption: 'Nave central con vigas de madera vista y detalle del sagrario y columnas salomónicas del altar.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2026-11-26 at 11.14.23 AM (3).jpeg',
    caption: 'Mosaico de detalles ornamentales: tallas barrocas, pintura mural, rejería y mascarón de bronce.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2026-11-26 at 11.14.23 AM (4).jpeg',
    caption: 'Lienzo colonial de la Pasión y Crucifixión del Señor con marco tallado y dorado.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2026-11-26 at 11.14.23 AM (5).jpeg',
    caption: 'Lienzo virreinal de la Natividad del Señor y Adoración de los Pastores («Gloria in Excelsis Deo»).',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2026-11-26 at 11.14.23 AM (6).jpeg',
    caption: 'Perspectiva de la nave central desde el presbiterio hacia el portón principal y coro alto.',
  },
  {
    src: '/imagenes/imagenes arqui/WhatsApp Image 2026-11-26 at 11.14.23 AM (7).jpeg',
    caption: 'Campanas centenarias de bronce en la torre espadaña con vista a la Plaza de Armas.',
  },
  {
    src: '/imagenes/imagenes arqui/_MG_8461.JPG',
    caption: 'Lienzo colonial de la Pasión de Cristo con marco tallado y dorado en pan de oro.',
  },
]
