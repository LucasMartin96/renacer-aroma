import { placeholderImage } from '../lib/placeholder'
import type { Product } from '../types/product'

// 30 handwritten seed products (spec: Dataset bounds — 24 to 36 items).
// Distribution (design): 6 families x 5 items; 12 Femenino / 12 Masculino /
// 6 Unisex; every gender x family pair non-empty so no filter combination
// yields a dead end. 8 featured, 3 out-of-stock. Sizes drawn from
// {30, 50, 100} ml with strictly increasing prices.
//
// Names follow the brief's own pattern ("Renacer 042 — Inspirado en Bleu de
// Chanel"): `name` carries the in-house code, `inspiredBy` carries the
// referenced fragrance. Copy always frames these as alternative fragrances,
// never as the original brand (legal requirement, see footer disclaimer).
export const PRODUCTS: readonly Product[] = [
  {
    id: 'ra-01',
    name: 'Renacer 001',
    inspiredBy: 'Coco Mademoiselle',
    gender: 'Femenino',
    family: 'Amaderado',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description:
      'Un amaderado floral elegante, cálido y envolvente. Ideal para quien busca un aroma con carácter que acompañe todo el día.',
    notes: {
      top: ['Bergamota', 'Naranja dulce'],
      heart: ['Jazmín', 'Rosa'],
      base: ['Sándalo', 'Almizcle blanco'],
    },
    image: '/tmp-preview/ali-bakhtiari-7ic3yF64FS8-unsplash.jpg', // PREVIEW ONLY — do not commit
    featured: true,
    stock: true,
  },
  {
    id: 'ra-02',
    name: 'Renacer 002',
    inspiredBy: 'Good Girl',
    gender: 'Femenino',
    family: 'Amaderado',
    sizes: [
      { ml: 30, price: 12500 },
      { ml: 50, price: 18500 },
      { ml: 100, price: 29900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description:
      'Amaderado intenso con un fondo dulce y magnético. Un aroma de noche que se hace notar sin gritar.',
    notes: {
      top: ['Café', 'Almendra amarga'],
      heart: ['Jazmín', 'Tuberosa'],
      base: ['Cacao', 'Haba tonka'],
    },
    image: '/tmp-preview/charlesdeluvio-3IMl0kCxpHQ-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-03',
    name: 'Renacer 003',
    inspiredBy: 'Sauvage',
    gender: 'Masculino',
    family: 'Amaderado',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description:
      'Fresco y amaderado, pensado para el uso diario. Abre fresco, cierra con carácter.',
    notes: {
      top: ['Pomelo', 'Pimienta rosa'],
      heart: ['Geranio', 'Salvia'],
      base: ['Ambroxan', 'Cedro'],
    },
    image: '/tmp-preview/deanna-alys-xQwRvghauaU-unsplash.jpg', // PREVIEW ONLY — do not commit
    featured: true,
    stock: true,
  },
  {
    id: 'ra-04',
    name: 'Renacer 004',
    inspiredBy: 'Bleu de Chanel',
    gender: 'Masculino',
    family: 'Amaderado',
    sizes: [
      { ml: 30, price: 16900 },
      { ml: 50, price: 24900 },
      { ml: 100, price: 39900 },
    ],
    intensity: 'Media',
    duration: '8+ horas',
    description:
      'Un clásico amaderado cítrico, sobrio y versátil, tan cómodo en la oficina como en una salida de noche.',
    notes: {
      top: ['Limón', 'Menta'],
      heart: ['Jengibre', 'Nuez moscada'],
      base: ['Vetiver', 'Incienso'],
    },
    image: '/tmp-preview/delfina-iacub-nrkgRRskOBo-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-05',
    name: 'Renacer 005',
    inspiredBy: 'Molecule 01',
    gender: 'Unisex',
    family: 'Amaderado',
    sizes: [
      { ml: 30, price: 18900 },
      { ml: 50, price: 27900 },
      { ml: 100, price: 47900 },
    ],
    intensity: 'Suave',
    duration: '4-6 horas',
    description:
      'Minimalista y adictivo: una sola nota amaderada que reacciona distinto en cada piel. Para quienes prefieren lo discreto.',
    notes: {
      top: ['Iso E Super'],
      heart: ['Cedro'],
      base: ['Almizcle'],
    },
    image: '/tmp-preview/edoardo-cuoghi-ufuchdZawng-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: false,
  },
  {
    id: 'ra-06',
    name: 'Renacer 006',
    inspiredBy: 'Chance',
    gender: 'Femenino',
    family: 'Floral',
    sizes: [
      { ml: 30, price: 12500 },
      { ml: 50, price: 18500 },
      { ml: 100, price: 29900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description: 'Floral fresco y juguetón, con un toque afrutado que alegra cualquier momento.',
    notes: {
      top: ['Pera', 'Limón'],
      heart: ['Jazmín', 'Ylang-ylang'],
      base: ['Almizcle', 'Pachulí'],
    },
    image: '/tmp-preview/fernando-andrade-potCPE_Cw8A-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-07',
    name: 'Renacer 007',
    inspiredBy: 'Daisy',
    gender: 'Femenino',
    family: 'Floral',
    sizes: [
      { ml: 30, price: 12500 },
      { ml: 50, price: 18500 },
      { ml: 100, price: 29900 },
    ],
    intensity: 'Suave',
    duration: '4-6 horas',
    description:
      'Floral frutal luminoso, perfecto para el día. Fresco, joven y fácil de llevar todo el año.',
    notes: {
      top: ['Fresa silvestre', 'Pomelo'],
      heart: ['Violeta', 'Jazmín'],
      base: ['Almizcle blanco', 'Madera de la India'],
    },
    image: '/tmp-preview/filip-baotic-tgqnnQfq6C8-unsplash.jpg', // PREVIEW ONLY — do not commit
    featured: true,
    stock: true,
  },
  {
    id: 'ra-08',
    name: 'Renacer 008',
    inspiredBy: 'Eros',
    gender: 'Masculino',
    family: 'Floral',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description:
      'Floral amaderado con mucha proyección. Un aroma seguro, pensado para dejar huella.',
    notes: {
      top: ['Menta', 'Manzana verde'],
      heart: ['Geranio', 'Salvia'],
      base: ['Vainilla', 'Haba tonka'],
    },
    image: '/tmp-preview/jeroen-den-otter-2b0JeJTEclQ-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-09',
    name: 'Renacer 009',
    inspiredBy: 'Legend',
    gender: 'Masculino',
    family: 'Floral',
    sizes: [
      { ml: 30, price: 12500 },
      { ml: 50, price: 18500 },
      { ml: 100, price: 29900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description: 'Floral especiado con un fondo cálido. Aroma clásico para el día a día.',
    notes: {
      top: ['Lavanda', 'Bergamota'],
      heart: ['Geranio', 'Manzana'],
      base: ['Cuero', 'Sándalo'],
    },
    image: '/tmp-preview/jeroen-van-roij-sLQt9PjsCcs-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-10',
    name: 'Renacer 010',
    inspiredBy: 'CK One',
    gender: 'Unisex',
    family: 'Floral',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Suave',
    duration: '4-6 horas',
    description: 'Floral cítrico neutro y liviano, pensado para compartir entre dos.',
    notes: {
      top: ['Bergamota', 'Cardamomo'],
      heart: ['Notas verdes', 'Té verde'],
      base: ['Almizcle blanco', 'Cedro'],
    },
    image: '/tmp-preview/jess-bailey-NaTza96eJm0-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-11',
    name: 'Renacer 011',
    inspiredBy: 'Black Opium',
    gender: 'Femenino',
    family: 'Oriental',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description: 'Oriental gourmand con café y vainilla. Adictivo, ideal para la noche.',
    notes: {
      top: ['Mandarina', 'Pimienta rosa'],
      heart: ['Café', 'Jazmín'],
      base: ['Vainilla', 'Pachulí'],
    },
    image: '/tmp-preview/kelvin-lutan-5f4yovjJw4c-unsplash.jpg', // PREVIEW ONLY — do not commit
    featured: true,
    stock: true,
  },
  {
    id: 'ra-12',
    name: 'Renacer 012',
    inspiredBy: 'Opium',
    gender: 'Femenino',
    family: 'Oriental',
    sizes: [
      { ml: 30, price: 16900 },
      { ml: 50, price: 24900 },
      { ml: 100, price: 39900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description: 'Oriental especiado clásico, denso y sofisticado. Un aroma que envuelve.',
    notes: {
      top: ['Mandarina', 'Clavo de olor'],
      heart: ['Flor de naranjo', 'Canela'],
      base: ['Mirra', 'Ámbar'],
    },
    image: '/tmp-preview/laura-chouette--W7o_WC102U-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-13',
    name: 'Renacer 013',
    inspiredBy: 'Tobacco Vanille',
    gender: 'Masculino',
    family: 'Oriental',
    sizes: [
      { ml: 30, price: 18900 },
      { ml: 50, price: 27900 },
      { ml: 100, price: 47900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description: 'Tabaco y vainilla en equilibrio cálido. Un oriental de lujo, denso y ahumado.',
    notes: {
      top: ['Tabaco', 'Canela'],
      heart: ['Cacao', 'Especias'],
      base: ['Vainilla', 'Haba tonka'],
    },
    image: '/tmp-preview/laura-chouette-4sKdeIMiFEI-unsplash.jpg', // PREVIEW ONLY — do not commit
    featured: true,
    stock: true,
  },
  {
    id: 'ra-14',
    name: 'Renacer 014',
    inspiredBy: 'Spicebomb',
    gender: 'Masculino',
    family: 'Oriental',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description: 'Oriental especiado explosivo, con canela y tabaco. Pensado para destacar.',
    notes: {
      top: ['Pomelo', 'Pimienta negra'],
      heart: ['Canela', 'Azafrán'],
      base: ['Tabaco', 'Haba tonka'],
    },
    image: '/tmp-preview/laura-chouette-gbT2KAq1V5c-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-15',
    name: 'Renacer 015',
    inspiredBy: 'Baccarat Rouge 540',
    gender: 'Unisex',
    family: 'Oriental',
    sizes: [
      { ml: 30, price: 18900 },
      { ml: 50, price: 27900 },
      { ml: 100, price: 47900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description:
      'Oriental amaderado de nicho, cálido y mineral. Uno de los aromas más pedidos del catálogo.',
    notes: {
      top: ['Azafrán', 'Jazmín'],
      heart: ['Ámbar gris'],
      base: ['Madera de cedro', 'Almizcle'],
    },
    image: '/tmp-preview/laura-chouette-jmSl8pSJDFM-unsplash.jpg', // PREVIEW ONLY — do not commit
    featured: true,
    stock: false,
  },
  {
    id: 'ra-16',
    name: 'Renacer 016',
    inspiredBy: 'Light Blue',
    gender: 'Femenino',
    family: 'Cítrico',
    sizes: [
      { ml: 30, price: 12500 },
      { ml: 50, price: 18500 },
      { ml: 100, price: 29900 },
    ],
    intensity: 'Suave',
    duration: '4-6 horas',
    description: 'Cítrico fresco de verano, liviano y luminoso. Ideal para el uso diario.',
    notes: {
      top: ['Limón siciliano', 'Manzana'],
      heart: ['Jazmín', 'Bambú'],
      base: ['Almizcle liviano', 'Cedro'],
    },
    image: '/tmp-preview/laurissi-CVz2Ove_NuI-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-17',
    name: 'Renacer 017',
    inspiredBy: 'Si Passione',
    gender: 'Femenino',
    family: 'Cítrico',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description: 'Cítrico afrutado con fondo amaderado. Fresco pero con más presencia.',
    notes: {
      top: ['Grosella negra', 'Bergamota'],
      heart: ['Rosa', 'Frambuesa'],
      base: ['Pachulí', 'Almizcle'],
    },
    image: '/tmp-preview/pavlo-talpa-1Mhre9qvZeY-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-18',
    name: 'Renacer 018',
    inspiredBy: 'Acqua di Giò',
    gender: 'Masculino',
    family: 'Cítrico',
    sizes: [
      { ml: 30, price: 12500 },
      { ml: 50, price: 18500 },
      { ml: 100, price: 29900 },
    ],
    intensity: 'Suave',
    duration: '4-6 horas',
    description: 'Cítrico acuático clásico, fresco y marino. El aroma de verano por excelencia.',
    notes: {
      top: ['Bergamota', 'Limón'],
      heart: ['Romero', 'Jazmín'],
      base: ['Almizcle blanco', 'Cedro'],
    },
    image: '/tmp-preview/pavlo-talpa-x6uDzV1AHRI-unsplash.jpg', // PREVIEW ONLY — do not commit
    featured: true,
    stock: true,
  },
  {
    id: 'ra-19',
    name: 'Renacer 019',
    inspiredBy: 'Eau Sauvage',
    gender: 'Masculino',
    family: 'Cítrico',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description: 'Cítrico atemporal, elegante y discreto. Un básico que nunca falla.',
    notes: {
      top: ['Limón', 'Bergamota'],
      heart: ['Jazmín', 'Albahaca'],
      base: ['Vetiver', 'Almizcle'],
    },
    image: '/tmp-preview/pavlo-talpa-XL1DXcwE2fg-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-20',
    name: 'Renacer 020',
    inspiredBy: 'Bergamote 22',
    gender: 'Unisex',
    family: 'Cítrico',
    sizes: [
      { ml: 30, price: 18900 },
      { ml: 50, price: 27900 },
      { ml: 100, price: 47900 },
    ],
    intensity: 'Suave',
    duration: '4-6 horas',
    description:
      'Cítrico de nicho, verde y mineral. Minimalista, para pieles que prefieren lo sutil.',
    notes: {
      top: ['Bergamota'],
      heart: ['Petitgrain'],
      base: ['Almizcle'],
    },
    image: '/tmp-preview/ali-bakhtiari-7ic3yF64FS8-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-21',
    name: 'Renacer 021',
    inspiredBy: 'Miss Dior',
    gender: 'Femenino',
    family: 'Fougère',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description: 'Fougère floral chic, fresco y romántico. Un clásico moderno.',
    notes: {
      top: ['Bergamota', 'Mandarina'],
      heart: ['Rosa', 'Peonía'],
      base: ['Almizcle', 'Pachulí'],
    },
    image: '/tmp-preview/charlesdeluvio-3IMl0kCxpHQ-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-22',
    name: 'Renacer 022',
    inspiredBy: 'Flowerbomb',
    gender: 'Femenino',
    family: 'Fougère',
    sizes: [
      { ml: 30, price: 16900 },
      { ml: 50, price: 24900 },
      { ml: 100, price: 39900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description: 'Fougère floral explosivo, dulce y con muchísima proyección.',
    notes: {
      top: ['Té verde', 'Bergamota'],
      heart: ['Jazmín', 'Orquídea'],
      base: ['Pachulí', 'Vainilla'],
    },
    image: '/tmp-preview/deanna-alys-xQwRvghauaU-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: false,
  },
  {
    id: 'ra-23',
    name: 'Renacer 023',
    inspiredBy: 'Fahrenheit',
    gender: 'Masculino',
    family: 'Fougère',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description: 'Fougère amaderado con un toque de cuero. Personalidad fuerte y reconocible.',
    notes: {
      top: ['Lavanda', 'Bergamota'],
      heart: ['Violeta', 'Geranio'],
      base: ['Cuero', 'Sándalo'],
    },
    image: '/tmp-preview/delfina-iacub-nrkgRRskOBo-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-24',
    name: 'Renacer 024',
    inspiredBy: 'Jazz',
    gender: 'Masculino',
    family: 'Fougère',
    sizes: [
      { ml: 30, price: 12500 },
      { ml: 50, price: 18500 },
      { ml: 100, price: 29900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description: 'Fougère especiado clásico, cálido y elegante. Ideal para la oficina.',
    notes: {
      top: ['Salvia', 'Limón'],
      heart: ['Geranio', 'Canela'],
      base: ['Musgo de roble', 'Cumarina'],
    },
    image: '/tmp-preview/edoardo-cuoghi-ufuchdZawng-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-25',
    name: 'Renacer 025',
    inspiredBy: 'Le Male',
    gender: 'Unisex',
    family: 'Fougère',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Media',
    duration: '8+ horas',
    description: 'Fougère aromático icónico, fresco con fondo dulce de vainilla. Muy reconocible.',
    notes: {
      top: ['Lavanda', 'Menta'],
      heart: ['Especias'],
      base: ['Vainilla', 'Cuero'],
    },
    image: '/tmp-preview/fernando-andrade-potCPE_Cw8A-unsplash.jpg', // PREVIEW ONLY — do not commit
    featured: true,
    stock: true,
  },
  {
    id: 'ra-26',
    name: 'Renacer 026',
    inspiredBy: 'Lady Million',
    gender: 'Femenino',
    family: 'Gourmand',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description: 'Gourmand floral dorado, dulce y glamoroso. Aroma para ocasiones especiales.',
    notes: {
      top: ['Frambuesa', 'Naranja'],
      heart: ['Flor de azahar', 'Jazmín'],
      base: ['Praliné', 'Miel'],
    },
    image: '/tmp-preview/filip-baotic-tgqnnQfq6C8-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-27',
    name: 'Renacer 027',
    inspiredBy: 'Prada Candy',
    gender: 'Femenino',
    family: 'Gourmand',
    sizes: [
      { ml: 30, price: 16900 },
      { ml: 50, price: 24900 },
      { ml: 100, price: 39900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description: 'Gourmand caramelo dulce, moderno y envolvente. Un capricho para todos los días.',
    notes: {
      top: ['Caramelo'],
      heart: ['Flor de azahar'],
      base: ['Vainilla', 'Almizcle'],
    },
    image: '/tmp-preview/jeroen-den-otter-2b0JeJTEclQ-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-28',
    name: 'Renacer 028',
    inspiredBy: 'Boss Bottled',
    gender: 'Masculino',
    family: 'Gourmand',
    sizes: [
      { ml: 30, price: 12500 },
      { ml: 50, price: 18500 },
      { ml: 100, price: 29900 },
    ],
    intensity: 'Media',
    duration: '6-8 horas',
    description: 'Gourmand especiado cálido, con manzana y canela. Un clásico versátil.',
    notes: {
      top: ['Manzana', 'Ciruela'],
      heart: ['Canela', 'Clavo de olor'],
      base: ['Vainilla', 'Sándalo'],
    },
    image: '/tmp-preview/jeroen-van-roij-sLQt9PjsCcs-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-29',
    name: 'Renacer 029',
    inspiredBy: '1 Million',
    gender: 'Masculino',
    family: 'Gourmand',
    sizes: [
      { ml: 30, price: 14500 },
      { ml: 50, price: 21500 },
      { ml: 100, price: 34900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description: 'Gourmand especiado con canela y cuero. Aroma con mucha proyección y carácter.',
    notes: {
      top: ['Pomelo', 'Menta'],
      heart: ['Canela', 'Rosa'],
      base: ['Cuero', 'Ámbar'],
    },
    image: '/tmp-preview/jess-bailey-NaTza96eJm0-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
  {
    id: 'ra-30',
    name: 'Renacer 030',
    inspiredBy: 'Tonka Imperiale',
    gender: 'Unisex',
    family: 'Gourmand',
    sizes: [
      { ml: 30, price: 18900 },
      { ml: 50, price: 27900 },
      { ml: 100, price: 47900 },
    ],
    intensity: 'Alta',
    duration: '8+ horas',
    description: 'Gourmand amaderado de nicho, cálido y adictivo. Haba tonka en el centro de todo.',
    notes: {
      top: ['Almendra'],
      heart: ['Haba tonka'],
      base: ['Vainilla', 'Ámbar'],
    },
    image: '/tmp-preview/kelvin-lutan-5f4yovjJw4c-unsplash.jpg', // PREVIEW ONLY — do not commit
    stock: true,
  },
] satisfies readonly Product[]
