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
  { src: '/imagenes/patrimonio/portada-interior.webp', caption: 'Portada de piedra vista desde el interior, con el vano superior y las cerchas de la cubierta.' },
  { src: '/imagenes/patrimonio/imagen-devocional.webp', caption: 'Imagen devocional en una hornacina de madera tallada y dorada, junto a la pila de piedra.' },
  { src: '/imagenes/patrimonio/pila-de-piedra.webp', caption: 'Pila de piedra de pie tallado y borde labrado junto al muro del templo.' },
  { src: '/imagenes/imagenes arqui/20220526121133_IMG_7211.JPG', caption: 'Vista exterior de la torre campanario.' },
  { src: '/imagenes/imagenes arqui/20220526115751_IMG_7176.JPG', caption: 'Pintura mural en el arco del coro.' },
  { src: '/imagenes/imagenes arqui/20220526120845_IMG_7203.JPG', caption: 'Herraje de bronce del portón principal.' },
  { src: '/imagenes/retablo_mayor.jpg', caption: 'Retablo mayor del templo de San Jerónimo.' },
  { src: '/imagenes/imagenes arqui/_MG_8461.JPG', caption: 'Lienzo de la Pasión de Cristo con marco tallado.' },
]
