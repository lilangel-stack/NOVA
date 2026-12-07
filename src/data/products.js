/* Centralized Spanish e-commerce catalog for the NOVA Audio ecosystem */

export const STORE_HOME_CONTENT = {
  eyebrow: 'Tienda NOVA',
  title: 'El ecosistema del sonido.',
  subtitle: 'Diseño acústico de precisión, aluminio anodizado y audio espacial en cada dispositivo.',
  navLinks: [
    { id: 'all', label: 'Tienda' },
    { id: 'headphones', label: 'Audífonos' },
    { id: 'in-ear', label: 'In-Ear' },
    { id: 'speakers', label: 'Altavoces' },
    { id: 'hifi', label: 'Audio Hi-Fi' },
  ],
  categories: [
    { id: 'all', label: 'Todos' },
    { id: 'headphones', label: 'Audífonos' },
    { id: 'in-ear', label: 'In-Ear' },
    { id: 'speakers', label: 'Altavoces' },
    { id: 'hifi', label: 'Audio Hi-Fi' },
  ],
  latestHeading: 'Lo más reciente.',
  latestSubheading: 'Ingeniería acústica con identidad propia.',
  spotlight: {
    eyebrow: 'Experiencia inmersiva',
    title: 'NOVA PRO',
    subtitle: 'El sonido del futuro. Explora la presentación cinematográfica interactiva en 3D.',
    ctaExplore: 'Explorar experiencia',
    ctaBuy: 'Comprar desde $299 USD',
  },
};

export const PRODUCTS = [
  {
    id: 'nova-pro',
    category: 'headphones',
    badge: 'NUEVO',
    name: 'NOVA PRO',
    tagline: 'El sonido del futuro. Cancelación de ruido inteligente y 40 horas de autonomía.',
    subtitle: 'Cancelación de ruido inteligente, audio espacial 360° y hasta 40 horas de autonomía.',
    unitPrice: 299,
    currency: 'USD',
    hasLandingExperience: true,
    finishes: [
      { id: 'silver', name: 'Plata anodizado', swatch: '#d2d2d7' },
      { id: 'graphite', name: 'Grafito oscuro', swatch: '#2c2c32' },
    ],
    inTheBox: [
      {
        id: 'headphones',
        icon: 'Headphones',
        name: 'Audífonos NOVA PRO',
        description: 'Chasis de aluminio anodizado con almohadillas viscoelásticas instaladas.',
      },
      {
        id: 'case',
        icon: 'Briefcase',
        name: 'Estuche rígido de viaje',
        description: 'Carcasa compacta de polímero técnico con interior de microfibra protectora.',
      },
      {
        id: 'usbc',
        icon: 'Cable',
        name: 'Cable USB-C a USB-C (1.2 m)',
        description: 'Cable trenzado de alta durabilidad compatible con carga rápida.',
      },
      {
        id: 'docs',
        icon: 'BookOpen',
        name: 'Cable auxiliar 3.5 mm y guía',
        description: 'Conexión analógica de baja latencia y documentación de inicio rápido.',
      },
    ],
  },
  {
    id: 'nova-buds',
    category: 'in-ear',
    badge: 'NUEVO',
    name: 'NOVA BUDS',
    tagline: 'Silencio adaptativo de bolsillo con estuche metálico de carga inalámbrica.',
    subtitle: 'Transductores dinámicos de 11 mm, cancelación activa y hasta 30 horas con estuche.',
    unitPrice: 179,
    currency: 'USD',
    hasLandingExperience: false,
    finishes: [
      { id: 'silver', name: 'Plata anodizado', swatch: '#d2d2d7' },
      { id: 'graphite', name: 'Grafito oscuro', swatch: '#2c2c32' },
    ],
    inTheBox: [
      {
        id: 'buds',
        icon: 'Headphones',
        name: 'Auriculares NOVA BUDS',
        description: 'Par de auriculares in-ear con acabado metálico y resistencia IPX4.',
      },
      {
        id: 'case',
        icon: 'Briefcase',
        name: 'Estuche de carga USB-C',
        description: 'Estuche compacto magnético compatible con carga inalámbrica.',
      },
      {
        id: 'tips',
        icon: 'Disc',
        name: 'Almohadillas de silicona (4 tallas)',
        description: 'Puntas acústicas XS, S, M y L para un sellado pasivo preciso.',
      },
      {
        id: 'usbc',
        icon: 'Cable',
        name: 'Cable USB-C y guía rápida',
        description: 'Cable trenzado compacto de 1 m y documentación.',
      },
    ],
  },
  {
    id: 'nova-sound',
    category: 'speakers',
    badge: 'NUEVO',
    name: 'NOVA SOUND',
    tagline: 'Altavoz espacial 360° en aluminio cepillado y malla acústica sin costuras.',
    subtitle: 'Proyección omnidireccional calibrada por sala, woofer de largo alcance y Wi-Fi / Bluetooth 5.4.',
    unitPrice: 249,
    currency: 'USD',
    hasLandingExperience: false,
    finishes: [
      { id: 'silver', name: 'Plata anodizado', swatch: '#d2d2d7' },
      { id: 'graphite', name: 'Grafito oscuro', swatch: '#2c2c32' },
    ],
    inTheBox: [
      {
        id: 'speaker',
        icon: 'Speaker',
        name: 'Altavoz NOVA SOUND',
        description: 'Cuerpo cilíndrico con anillo superior táctil en aluminio anodizado.',
      },
      {
        id: 'power',
        icon: 'Cable',
        name: 'Cable de alimentación trenzado',
        description: 'Cable de corriente de 2 m en acabado oscuro mate.',
      },
      {
        id: 'docs',
        icon: 'BookOpen',
        name: 'Guía de calibración acústica',
        description: 'Documentación de inicio rápido y recomendaciones de ubicación.',
      },
    ],
  },
  {
    id: 'nova-dac',
    category: 'hifi',
    badge: 'EDICIÓN HI-FI',
    name: 'NOVA DAC',
    tagline: 'Amplificador DAC portátil en aluminio CNC para audio sin pérdida 32-bit.',
    subtitle: 'Conversión PCM 384 kHz / DSD256, dial rotatorio mecanizado y doble salida balanceada.',
    unitPrice: 149,
    currency: 'USD',
    hasLandingExperience: false,
    finishes: [
      { id: 'silver', name: 'Plata anodizado', swatch: '#d2d2d7' },
      { id: 'graphite', name: 'Grafito oscuro', swatch: '#2c2c32' },
    ],
    inTheBox: [
      {
        id: 'dac',
        icon: 'Cpu',
        name: 'Amplificador NOVA DAC',
        description: 'Chasis monolítico de aluminio CNC con dial de volumen estriado.',
      },
      {
        id: 'usbc',
        icon: 'Cable',
        name: 'Cable USB-C OTG blindado',
        description: 'Conexión digital directa de ultra baja interferencia (15 cm).',
      },
      {
        id: 'pouch',
        icon: 'Briefcase',
        name: 'Funda protectora de microfibra',
        description: 'Bolsa ligera con cierre magnético para transporte diario.',
      },
      {
        id: 'docs',
        icon: 'BookOpen',
        name: 'Documentación técnica',
        description: 'Guía de compatibilidad y especificaciones de impedancia.',
      },
    ],
  },
];

export function getProductById(productId) {
  return PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
}
