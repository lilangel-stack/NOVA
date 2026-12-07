/* Centralized Spanish copy and structural data for NOVA PRO */

export const SITE_META = {
  brand: 'NOVA',
  productName: 'NOVA PRO',
  skipToContent: 'Saltar al contenido principal',
};

export const NAVBAR_CONTENT = {
  brand: 'NOVA',
  brandAriaLabel: 'NOVA PRO, volver al inicio',
  menuOpenLabel: 'Abrir menú de navegación',
  menuCloseLabel: 'Cerrar menú de navegación',
  navAriaLabel: 'Navegación principal',
  links: [
    { id: 'producto', label: 'Producto', href: '#producto' },
    { id: 'tecnologia', label: 'Tecnología', href: '#tecnologia' },
    { id: 'diseno', label: 'Diseño', href: '#diseno' },
  ],
  cta: {
    label: 'Comprar',
    href: '#comprar',
  },
};

export const HERO_CONTENT = {
  id: 'inicio',
  title: 'El sonido del futuro',
  subtitle: 'Una nueva dimensión de audio',
  scrollCueLabel: 'Desplázate para descubrir',
  productAlt: 'Audífonos inalámbricos NOVA PRO en acabado aluminio anodizado plata y negro mate',
};

export const PRODUCT_REVEAL_CONTENT = {
  id: 'producto',
  headline: 'Escucha lo que antes era imposible',
  productAlt: 'Vista detallada en escala de los audífonos NOVA PRO',
  leftCallout: {
    title: 'Arquitectura acústica cerrada',
    detail: 'Transductores de alta precisión',
  },
  rightCallout: {
    title: 'Chasis de aluminio mecanizado',
    detail: 'Aislamiento pasivo calibrado',
  },
};

export const TECHNOLOGY_CONTENT = {
  id: 'tecnologia',
  sectionLabel: 'Tecnología',
  features: [
    {
      id: 'anc',
      layout: 'split',
      eyebrow: '01',
      title: 'Cancelación de ruido inteligente',
      description:
        'Algoritmos adaptativos analizan tu entorno en tiempo real y aíslan cada frecuencia externa para un silencio puro y natural.',
      visualView: 'exploded',
      visualAlt:
        'Despiece 3D interactivo de las 5 capas acústicas y electrónicas de NOVA PRO',
      disassemblyLabel: 'Arquitectura interna',
      pieces: [
        {
          id: 'shell',
          number: '01',
          name: 'Carcasa de aluminio anodizado',
          detail:
            'Chasis mecanizado con rejilla microperforada que bloquea resonancias externas y alberga los micrófonos de muestreo ambiental.',
        },
        {
          id: 'dsp',
          number: '02',
          name: 'Módulo DSP y matriz de micrófonos',
          detail:
            'Procesador dedicado que analiza el ruido externo en tiempo real y genera la onda inversa de cancelación en microsegundos.',
        },
        {
          id: 'driver',
          number: '03',
          name: 'Transductor dinámico de alta precisión',
          detail:
            'Diafragma metálico ultraligero con imán de neodimio que entrega graves controlados y agudos cristalinos sin distorsión.',
        },
        {
          id: 'baffle',
          number: '04',
          name: 'Bafle acústico ventilado',
          detail:
            'Cámara calibrada con microaperturas de flujo que ecualizan la presión interna para eliminar la fatiga auditiva.',
        },
        {
          id: 'cushion',
          number: '05',
          name: 'Almohadilla viscoelástica',
          detail:
            'Espuma con memoria y tejido acústico transpirable que crea un sello pasivo hermético antes de activar el algoritmo.',
        },
      ],
    },
    {
      id: 'spatial',
      layout: 'fullbleed',
      eyebrow: '02',
      title: 'Audio espacial 360°',
      description:
        'Seguimiento dinámico de cabeza y escena acústica tridimensional que te sitúan exactamente en el centro de cada instrumento.',
      visualView: 'front',
      visualAlt:
        'Representación atmosférica del campo acústico tridimensional de NOVA PRO',
    },
    {
      id: 'battery',
      layout: 'stat',
      eyebrow: '03',
      statValue: '40 h',
      title: 'Autonomía de hasta 40 horas',
      description:
        'Escucha continua durante días con cancelación activa encendida y carga rápida USB-C para horas de música en minutos.',
      visualView: 'side',
      visualAlt: 'Perfil lateral de NOVA PRO mostrando el acabado metálico y puerto de carga',
    },
  ],
};

export const IMMERSION_CONTENT = {
  id: 'inmersion',
  headline: 'No escuches el mundo. Redescúbrelo',
  sceneAlt: 'Escena inmersiva nocturna centrada en la experiencia sonora de NOVA PRO',
};

export const DESIGN_CONTENT = {
  id: 'diseno',
  sectionLabel: 'Diseño y materiales',
  items: [
    {
      id: 'metallic',
      title: 'Acabados metálicos',
      description:
        'Aluminio anodizado y microgranallado a precisión que refleja la luz con una sobriedad atemporal.',
      visualView: 'front',
      visualAlt: 'Acabado en aluminio anodizado plata de las copas de NOVA PRO',
    },
    {
      id: 'materials',
      title: 'Materiales premium',
      description:
        'Almohadillas de espuma viscoelástica recubiertas en tejido acústico transpirable y diadema de polímero técnico suave al tacto.',
      visualView: 'side',
      visualAlt: 'Perfil de almohadillas viscoelásticas y diadema mate de NOVA PRO',
    },
    {
      id: 'craftsmanship',
      title: 'Detalles de construcción',
      description:
        'Rejilla acústica microperforada y bisagras mecanizadas con tolerancias submilimétricas, sin tornillería visible en el perfil principal.',
      visualView: 'detail',
      visualAlt: 'Macro de la rejilla microperforada y yugo metálico mecanizado de NOVA PRO',
    },
    {
      id: 'ergonomics',
      title: 'Ergonomía',
      description:
        'Distribución equilibrada del peso y presión de sujeción calibrada para sesiones prolongadas sin fatiga.',
      visualView: 'exploded',
      visualAlt: 'Estructura interna equilibrada y acoplamiento ergonómico de NOVA PRO',
    },
  ],
};

export const SPECIFICATIONS_CONTENT = {
  id: 'especificaciones',
  sectionLabel: 'Especificaciones',
  items: [
    { id: 'bluetooth', icon: 'Bluetooth', label: 'Bluetooth 5.4' },
    { id: 'anc', icon: 'AudioWaveform', label: 'Cancelación activa de ruido' },
    { id: 'spatial', icon: 'Orbit', label: 'Audio espacial' },
    { id: 'battery', icon: 'BatteryCharging', label: 'Hasta 40 horas de batería' },
    { id: 'usbc', icon: 'Cable', label: 'USB-C' },
    { id: 'water', icon: 'Droplets', label: 'Resistencia IPX4' },
  ],
};

export const FINAL_CTA_CONTENT = {
  id: 'comprar',
  title: 'El futuro del sonido está en tus manos',
  price: '$299 USD',
  priceNote: 'Precio ficticio de referencia',
  buttonLabel: 'Comprar NOVA PRO',
  productAlt: 'NOVA PRO iluminado con luz de borde plateada sobre fondo oscuro',
  modal: {
    title: 'NOVA PRO — Edición conceptual',
    description:
      'NOVA PRO es un producto ficticio diseñado exclusivamente como demostración de experiencia web inmersiva. No se procesan pagos ni pedidos reales.',
    priceLabel: 'Precio de referencia: $299 USD',
    closeLabel: 'Entendido',
  },
};

export const BUY_PAGE_CONTENT = {
  backLabel: 'Volver a NOVA PRO',
  eyebrow: 'Edición de estudio',
  title: 'Comprar NOVA PRO',
  subtitle: 'Cancelación de ruido inteligente, audio espacial 360° y hasta 40 horas de autonomía.',
  unitPrice: 299,
  currency: 'USD',
  priceNote: 'Precio ficticio de referencia · Impuestos incluidos',
  finishLabel: 'Acabado',
  finishes: [
    { id: 'silver', name: 'Plata anodizado', swatch: '#d2d2d7' },
    { id: 'graphite', name: 'Grafito oscuro', swatch: '#2c2c32' },
  ],
  quantityLabel: 'Cantidad',
  totalLabel: 'Total estimado',
  confirmButtonLabel: 'Confirmar pedido',
  confirmation: {
    title: 'Pedido conceptual registrado',
    detail:
      'Gracias por explorar NOVA PRO. Este es un producto ficticio creado con fines demostrativos; no se ha realizado ningún cargo real.',
    resetLabel: 'Modificar selección',
  },
  perks: [
    { id: 'shipping', icon: 'Truck', label: 'Envío exprés gratuito' },
    { id: 'warranty', icon: 'ShieldCheck', label: 'Garantía limitada de 2 años' },
    { id: 'returns', icon: 'RotateCcw', label: 'Devolución gratuita en 30 días' },
  ],
  inTheBoxTitle: 'Qué incluye la caja',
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
};

export const FOOTER_CONTENT = {
  brand: 'NOVA',
  tagline:
    'Ingeniería acústica y diseño industrial de precisión. Una nueva dimensión de audio.',
  backToTopLabel: 'Vuelve a la pagina',
  columns: [
    {
      id: 'products',
      title: 'Descubrir',
      links: [
        { label: 'NOVA PRO', href: '#/producto/nova-pro' },
        { label: 'NOVA BUDS', href: '#/producto/nova-buds' },
        { label: 'NOVA SOUND', href: '#/producto/nova-sound' },
        { label: 'NOVA DAC', href: '#/producto/nova-dac' },
      ],
    },
    {
      id: 'store',
      title: 'Tienda',
      links: [
        { label: 'Tienda NOVA', href: '#/' },
        { label: 'Comprar NOVA PRO', href: '#/comprar/nova-pro' },
        { label: 'Comprar NOVA BUDS', href: '#/comprar/nova-buds' },
        { label: 'Comprar NOVA SOUND', href: '#/comprar/nova-sound' },
        { label: 'Comprar NOVA DAC', href: '#/comprar/nova-dac' },
      ],
    },
    {
      id: 'highlights',
      title: 'Tecnología',
      links: [
        { label: 'Cancelación de ruido inteligente', href: '#/producto/nova-pro' },
        { label: 'Audio espacial 360°', href: '#/producto/nova-sound' },
        { label: 'Audio Hi-Fi 32-bit', href: '#/producto/nova-dac' },
        { label: 'Silencio portátil', href: '#/producto/nova-buds' },
      ],
    },
  ],
  author: {
    eyebrow: 'Diseño y desarrollo',
    name: 'Ángel Flórez',
    role: 'Frontend & Experiencias Web 3D',
    email: 'santiagoflorezsalazar@gmail.com',
    stack: 'React · Vite · Three.js · GSAP · Lenis',
  },
  disclaimer:
    'NOVA Audio y todos los productos mostrados son conceptos ficticios creados con fines demostrativos.',
  copyright: '© 2026 NOVA Audio · Creado por Ángel Flórez. Todos los derechos reservados.',
};
