import type { Extra } from '../models/Extra';
import type { Product, ProductCategory, StoryChapter } from '../models/Product';
import type { CustomerReview, SpotLocationInfo } from '../models/Schedule';

export const DELIVERY_FEE_CLP = 1500;

export const CATEGORIES: Array<'Todos' | ProductCategory> = [
  'Todos',
  'Burgers Smash',
  'Completos Gourmet',
  'Papas Bravas',
  'Bebidas',
];

export const MENU_PRODUCTS: Product[] = [
  {
    id: 'la-10-clasica-smash',
    slug: 'la-10-clasica-smash',
    name: 'La 10 Clásica Smash',
    category: 'Burgers Smash',
    priceCLP: 6900,
    shortTag: 'Doble Costra',
    description:
      'Doble carne smash con costra crujiente, doble cheddar maduro, pepinillos, cebolla morada y salsa secreta Carrito 10 en pan brioche.',
    image: '/src/assets/images/burger_clasica_1796777168320.jpg',
    mediaPath: '/media/burger-clasica.webp',
    featuredChapter: 'cap-01',
    baseIngredients: [
      { id: 'carne-doble', label: 'Doble smash de vacuno madurado', removable: false },
      { id: 'cheddar-doble', label: 'Doble cheddar maduro fundido', removable: false },
      { id: 'pan-brioche', label: 'Pan brioche sellado en mantequilla', removable: false },
      { id: 'cebolla-morada', label: 'Cebolla morada en pluma', removable: true },
      { id: 'pepinillos', label: 'Pepinillos encurtidos en casa', removable: true },
      { id: 'salsa-10', label: 'Salsa secreta Carrito 10', removable: true },
    ],
  },
  {
    id: 'la-fuego-brasa-tocino',
    slug: 'la-fuego-brasa-tocino',
    name: 'La Fuego Brasa & Tocino',
    category: 'Burgers Smash',
    priceCLP: 8200,
    shortTag: 'Ahumada',
    description:
      'Doble smash, tocino ahumado grueso, cebolla caramelizada en cerveza negra, queso pepper jack y glaseado de jalapeño-chipotle.',
    image: '/src/assets/images/burger_fuego_1796777168161.jpg',
    mediaPath: '/media/burger-fuego.webp',
    baseIngredients: [
      { id: 'carne-doble-fuego', label: 'Doble smash sellado a alta temperatura', removable: false },
      { id: 'tocino-grueso', label: 'Tocino ahumado corte grueso', removable: false },
      { id: 'pepper-jack', label: 'Queso pepper jack fundido', removable: false },
      { id: 'cebolla-cerveza', label: 'Cebolla caramelizada en cerveza negra', removable: true },
      { id: 'glaseado-chipotle', label: 'Glaseado de jalapeño-chipotle', removable: true },
    ],
  },
  {
    id: 'italiano-de-culto',
    slug: 'italiano-de-culto',
    name: 'Italiano de Culto',
    category: 'Completos Gourmet',
    priceCLP: 4500,
    shortTag: 'Palta Hass',
    description:
      'Vienesa artesanal a la plancha, pan brioche tostado, palta Hass fresca, tomate en cubos y mayo casera de ajo asado.',
    image: '/src/assets/images/completo_italiano_1796777169977.jpg',
    mediaPath: '/media/completo-italiano.webp',
    featuredChapter: 'cap-02',
    baseIngredients: [
      { id: 'vienesa-artesanal', label: 'Vienesa artesanal a la plancha', removable: false },
      { id: 'pan-brioche-completo', label: 'Pan brioche tostado en mantequilla', removable: false },
      { id: 'palta-hass', label: 'Palta Hass molida al momento', removable: true },
      { id: 'tomate-cubos', label: 'Tomate fresco en cubos', removable: true },
      { id: 'mayo-ajo', label: 'Mayo casera de ajo asado', removable: true },
    ],
  },
  {
    id: 'el-10-dinamico-brasa',
    slug: 'el-10-dinamico-brasa',
    name: 'El 10 Dinámico Brasa',
    category: 'Completos Gourmet',
    priceCLP: 5400,
    shortTag: 'Cheddar & Chipotle',
    description:
      'Vienesa artesanal bañada en cheddar fundido, tocino crocante, cebolla caramelizada, palta Hass y zigzag de chipotle ahumado.',
    image: '/src/assets/images/completo_especial_1796777168369.jpg',
    mediaPath: '/media/completo-especial.webp',
    baseIngredients: [
      { id: 'vienesa-brasa', label: 'Vienesa artesanal dorada a la brasa', removable: false },
      { id: 'cheddar-dinamico', label: 'Baño de cheddar fundido', removable: false },
      { id: 'tocino-crocante', label: 'Tocino crocante picado', removable: true },
      { id: 'cebolla-caram', label: 'Cebolla caramelizada', removable: true },
      { id: 'palta-dinamico', label: 'Palta Hass fresca', removable: true },
      { id: 'mayo-chipotle', label: 'Zigzag de chipotle ahumado', removable: true },
    ],
  },
  {
    id: 'papas-bravas-carrito-10',
    slug: 'papas-bravas-carrito-10',
    name: 'Papas Bravas Carrito 10',
    category: 'Papas Bravas',
    priceCLP: 5900,
    shortTag: 'Corte Rústico',
    description:
      'Papas rústicas con piel extra crujientes, baño de queso cheddar caliente, lluvia de tocino ahumado y cebollín fresco.',
    image: '/src/assets/images/papas_bravas_1796777170685.jpg',
    mediaPath: '/media/papas-bravas.webp',
    featuredChapter: 'cap-03',
    baseIngredients: [
      { id: 'papas-rusticas', label: 'Papas rústicas con piel doble fritura', removable: false },
      { id: 'cheddar-caliente', label: 'Baño de queso cheddar caliente', removable: true },
      { id: 'tocino-lluvia', label: 'Lluvia de tocino ahumado', removable: true },
      { id: 'cebollin', label: 'Cebollín fresco picado', removable: true },
    ],
  },
  {
    id: 'cola-especiada-naranja',
    slug: 'cola-especiada-naranja',
    name: 'Cola Especiada & Naranja Sanguina',
    category: 'Bebidas',
    priceCLP: 2800,
    shortTag: 'Fría de Autor',
    description:
      'Bebida artesanal helada con especias tostadas, hielo cristalino y rodaja de naranja sanguina ahumada.',
    image: '/src/assets/images/bebida_artesanal_1796777169800.jpg',
    mediaPath: '/media/bebida-artesanal.webp',
    baseIngredients: [
      { id: 'cola-artesanal', label: 'Infusión artesanal de cola y especias tostadas', removable: false },
      { id: 'hielo-cristal', label: 'Hielo cristalino en bloque', removable: true },
      { id: 'naranja-sanguina', label: 'Rodaja de naranja sanguina ahumada', removable: true },
    ],
  },
];

export const MENU_EXTRAS: Extra[] = [
  {
    id: 'extra-tocino',
    name: 'Tocino Crujiente',
    priceCLP: 1500,
    appliesToCategories: ['Burgers Smash', 'Completos Gourmet', 'Papas Bravas'],
  },
  {
    id: 'extra-cheddar',
    name: 'Doble Cheddar',
    priceCLP: 1200,
    appliesToCategories: ['Burgers Smash', 'Completos Gourmet', 'Papas Bravas'],
  },
  {
    id: 'extra-palta',
    name: 'Palta Hass Extra',
    priceCLP: 1300,
    appliesToCategories: ['Burgers Smash', 'Completos Gourmet', 'Papas Bravas'],
  },
  {
    id: 'extra-salsa',
    name: 'Salsa Secreta Extra',
    priceCLP: 800,
    appliesToCategories: ['Burgers Smash', 'Completos Gourmet', 'Papas Bravas'],
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'cap-01',
    chapterNumber: 'Capítulo 01',
    title: 'El Smash Perfecto',
    subtitle: '240°C en plancha de hierro fundido',
    description:
      'Presión exacta durante doce segundos para lograr una reacción de Maillard extrema: bordes de encaje caramelizado y centro jugoso sellado bajo doble lámina de cheddar maduro.',
    framesFolder: '/frames/frames-burger-smash/',
    totalFrames: 120,
    linkedProductId: 'la-10-clasica-smash',
    highlights: [
      {
        progressStart: 0.08,
        progressEnd: 0.38,
        kicker: 'Técnica Nocturna',
        heading: 'Doble costra caramelizada en plancha de hierro',
        body: 'Carne molida del día con 25% de infiltración grasa, aplastada directo sobre acero ardiente sin aceite añadido.',
      },
      {
        progressStart: 0.42,
        progressEnd: 0.72,
        kicker: 'Emulsión & Punto',
        heading: 'Cheddar maduro fundido entre capas',
        body: 'Dos láminas fundidas al vapor de la propia carne, coronadas con pepinillos ácidos y nuestra salsa secreta de la casa.',
      },
      {
        progressStart: 0.75,
        progressEnd: 0.96,
        kicker: 'Panadería Propia',
        heading: 'Brioche tostado en mantequilla clarificada',
        body: 'Miga elástica que resiste jugos y salsas hasta el último bocado de madrugada.',
      },
    ],
  },
  {
    id: 'cap-02',
    chapterNumber: 'Capítulo 02',
    title: 'El Completo de Autor',
    subtitle: 'Tradición chilena elevada a oficio nocturno',
    description:
      'Pan brioche de fermentación lenta sellado al momento, vienesa artesanal ahumada y palta Hass machacada al tenedor con mayo casera de ajo y chipotle.',
    framesFolder: '/frames/frames-completo/',
    totalFrames: 120,
    linkedProductId: 'italiano-de-culto',
    highlights: [
      {
        progressStart: 0.08,
        progressEnd: 0.38,
        kicker: 'Base Dorada',
        heading: 'Pan brioche tostado en mantequilla',
        body: 'Exterior crujiente y tibio, abierto con corte superior para abrazar cada capa sin romperse.',
      },
      {
        progressStart: 0.42,
        progressEnd: 0.72,
        kicker: 'Frescura Real',
        heading: 'Palta Hass molida al momento y tomate en cubos',
        body: 'Sin pastas procesadas ni aditivos: palta cremosa de temporada con toque de sal de Cáhuil.',
      },
      {
        progressStart: 0.75,
        progressEnd: 0.96,
        kicker: 'Sello Carrito 10',
        heading: 'Mayo casera de ajo asado y chipotle',
        body: 'Emulsionada cada tarde antes de abrir la ventana del carro, equilibrando acidez, humo y picor suave.',
      },
    ],
  },
  {
    id: 'cap-03',
    chapterNumber: 'Capítulo 03',
    title: 'Papas Bravas al Fuego',
    subtitle: 'Doble fritura rústica para compartir después de medianoche',
    description:
      'Bastones gruesos cortados a mano con piel, baño espeso de queso cheddar fundido, tocino ahumado en leña de manzano y cebollín recién picado.',
    framesFolder: '/frames/frames-papas/',
    totalFrames: 120,
    linkedProductId: 'papas-bravas-carrito-10',
    highlights: [
      {
        progressStart: 0.08,
        progressEnd: 0.38,
        kicker: 'Textura Rústica',
        heading: 'Corte rústico con piel extra crujiente',
        body: 'Doble cocción térmica para lograr cáscara firme y corazón suave que no se ablanda bajo las salsas.',
      },
      {
        progressStart: 0.42,
        progressEnd: 0.72,
        kicker: 'Fuego & Humo',
        heading: 'Cheddar fundido y tocino ahumado',
        body: 'Queso caliente servido al instante sobre la bandeja metálica con trozos crocantes de tocino.',
      },
      {
        progressStart: 0.75,
        progressEnd: 0.96,
        kicker: 'Contraste Fresco',
        heading: 'Lluvia final de cebollín fresco',
        body: 'El toque herbal y crujiente que corta la intensidad del queso y el humo.',
      },
    ],
  },
];

export const SPOT_LOCATION: SpotLocationInfo = {
  brandName: 'CARRITO 10',
  address: 'Av. Italia 1420, Patio Nocturno',
  neighborhood: 'Barrio Italia · Providencia',
  city: 'Santiago, Chile',
  coordinatesLabel: '33°26′51″S · 70°37′29″W',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Avenida+Italia+1420+Providencia+Santiago+Chile',
  whatsappPhone: '56900000000',
  instagramHandle: '@carrito10.cl',
  hours: {
    daysLabel: 'Lunes a Domingo',
    openHour: 19,
    closeHour: 2,
    formattedRange: '19:00 A 02:00',
    timezone: 'America/Santiago',
  },
  deliveryZones: [
    { id: 'italia-providencia', name: 'Barrio Italia & Providencia', estimatedMinutes: '20 - 30 min' },
    { id: 'nunoa', name: 'Ñuñoa Norte', estimatedMinutes: '25 - 35 min' },
    { id: 'lastarria-centro', name: 'Lastarria & Santiago Centro', estimatedMinutes: '25 - 40 min' },
  ],
};

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    authorName: 'Matías Valenzuela',
    authorRole: 'Ingeniero de Sonido · Sesión Nocturna',
    neighborhood: 'Barrio Italia',
    orderedItem: 'La Fuego Brasa & Tocino',
    quote:
      'Salimos del estudio a la una de la mañana y esa costra smash con cebolla en cerveza negra es otra liga. Llega ardiendo y el pan brioche no se desarma.',
    rating: 5,
  },
  {
    id: 'rev-2',
    authorName: 'Camila Riquelme',
    authorRole: 'Arquitecta · Cliente Frecuente',
    neighborhood: 'Providencia',
    orderedItem: 'Italiano de Culto + Papas Bravas',
    quote:
      'La palta Hass de verdad molida al momento y la mayo de ajo asado dejan en vergüenza a cualquier fuente de soda tradicional. El completo más honesto de Santiago.',
    rating: 5,
  },
  {
    id: 'rev-3',
    authorName: 'Tomás Echeverría',
    authorRole: 'Director de Arte · Estudio Sur',
    neighborhood: 'Ñuñoa',
    orderedItem: 'El 10 Dinámico Brasa + Cola Especiada',
    quote:
      'Pedimos para todo el equipo cerrando entrega a las 00:30. Las Papas Bravas llegaron crocantes bajo el cheddar y la cola con naranja sanguina corta perfecto.',
    rating: 5,
  },
];
