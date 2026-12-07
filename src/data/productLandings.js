/* Full 7-section cinematographic landing copy for every NOVA ecosystem product.
 * NOVA PRO preserves 100% verbatim copy from content.js.
 */
import {
  DESIGN_CONTENT,
  FINAL_CTA_CONTENT,
  HERO_CONTENT,
  IMMERSION_CONTENT,
  PRODUCT_REVEAL_CONTENT,
  SPECIFICATIONS_CONTENT,
  TECHNOLOGY_CONTENT,
} from './content.js';
import { getProductById } from './products.js';

const NOVA_PRO_LANDING = {
  productId: 'nova-pro',
  productName: 'NOVA PRO',
  hero: HERO_CONTENT,
  reveal: PRODUCT_REVEAL_CONTENT,
  technology: TECHNOLOGY_CONTENT,
  immersion: IMMERSION_CONTENT,
  design: DESIGN_CONTENT,
  specifications: SPECIFICATIONS_CONTENT,
  finalCta: {
    ...FINAL_CTA_CONTENT,
    finishes: getProductById('nova-pro').finishes,
  },
};

const NOVA_BUDS_LANDING = {
  productId: 'nova-buds',
  productName: 'NOVA BUDS',
  hero: {
    id: 'inicio',
    title: 'Silencio que cabe en tu mano',
    subtitle: 'Precisión acústica sin ataduras',
    scrollCueLabel: 'Desplázate para descubrir',
    productAlt: 'Auriculares inalámbricos NOVA BUDS y estuche magnético en aluminio anodizado',
  },
  reveal: {
    id: 'producto',
    headline: 'Potencia de estudio en escala mínima',
    productAlt: 'Vista 3D detallada de NOVA BUDS',
    leftCallout: {
      title: 'Transductores de 11 mm',
      detail: 'Respuesta lineal sin distorsión',
    },
    rightCallout: {
      title: 'Estuche magnético CNC',
      detail: 'Carga inalámbrica y USB-C',
    },
  },
  technology: {
    id: 'tecnologia',
    sectionLabel: 'Tecnología',
    features: [
      {
        id: 'anc-buds',
        layout: 'split',
        eyebrow: '01',
        title: 'Cancelación adaptativa de bolsillo',
        description:
          'Seis micrófonos de haz dirigido analizan el ruido ambiental en tiempo real y esculpen una burbuja de silencio donde estés.',
        visualView: 'exploded',
        visualAlt: 'Despiece 3D interactivo de las 4 piezas internas de NOVA BUDS',
        disassemblyLabel: 'Arquitectura interna',
        pieces: [
          {
            id: 'lid',
            number: '01',
            name: 'Tapa magnética de aluminio anodizado',
            detail:
              'Bisagra calibrada de cierre asistido que protege el conjunto con acabado metálico microgranallado.',
          },
          {
            id: 'stems',
            number: '02',
            name: 'Tallos metálicos con sensores táctiles',
            detail:
              'Superficie capacitiva de precisión para controlar reproducción, volumen y modo transparencia sin presión.',
          },
          {
            id: 'chambers',
            number: '03',
            name: 'Cámaras acústicas y transductor de 11 mm',
            detail:
              'Diafragma ultraligero afinado para entregar graves firmes y voces cristalinas en un volumen compacto.',
          },
          {
            id: 'case',
            number: '04',
            name: 'Almohadillas de silicona y estuche de carga',
            detail:
              'Sellado pasivo ergonómico en cuatro tallas junto a la batería integrada con carga rápida USB-C.',
          },
        ],
      },
      {
        id: 'spatial-buds',
        layout: 'fullbleed',
        eyebrow: '02',
        title: 'Escena envolvente personal',
        description:
          'Procesamiento espacial calibrado para el canal auditivo que amplía el escenario sonoro más allá de tus oídos.',
        visualView: 'front',
        visualAlt: 'Representación atmosférica del audio envolvente de NOVA BUDS',
      },
      {
        id: 'battery-buds',
        layout: 'stat',
        eyebrow: '03',
        statValue: '30 h',
        title: 'Hasta 30 horas con estuche',
        description:
          'Ocho horas continuas por carga y veintidós horas adicionales en el estuche con carga rápida en minutos.',
        visualView: 'side',
        visualAlt: 'Vista lateral 3D de NOVA BUDS y estuche de carga',
      },
    ],
  },
  immersion: {
    id: 'inmersion',
    headline: 'El ruido desaparece. Tu música permanece',
    sceneAlt: 'Escena nocturna inmersiva con NOVA BUDS',
  },
  design: {
    id: 'diseno',
    sectionLabel: 'Diseño y materiales',
    items: [
      {
        id: 'metallic',
        title: 'Acabados metálicos',
        description:
          'Tallos y collarín en aluminio anodizado resistente al uso diario con reflejos sobrios.',
        visualAlt: 'Acabado metálico de NOVA BUDS',
      },
      {
        id: 'materials',
        title: 'Sellado hipoalergénico',
        description:
          'Silicona líquida acústica que se adapta con suavidad a la geometría del oído.',
        visualAlt: 'Materiales y almohadillas de NOVA BUDS',
      },
      {
        id: 'craftsmanship',
        title: 'Precisión en miniatura',
        description:
          'Ensamblaje sellado contra salpicaduras con tolerancias submilimétricas en cada unión.',
        visualAlt: 'Detalle macro de construcción de NOVA BUDS',
      },
      {
        id: 'ergonomics',
        title: 'Ligereza imperceptible',
        description:
          'Solo 5.2 gramos por auricular con centro de gravedad equilibrado para horas de uso.',
        visualAlt: 'Ergonomía de NOVA BUDS',
      },
    ],
  },
  specifications: {
    id: 'especificaciones',
    sectionLabel: 'Especificaciones',
    items: [
      { id: 'bt', icon: 'Bluetooth', label: 'Bluetooth 5.4 multipunto' },
      { id: 'anc', icon: 'AudioWaveform', label: 'Cancelación activa adaptativa' },
      { id: 'spatial', icon: 'Orbit', label: 'Audio espacial personalizado' },
      { id: 'bat', icon: 'BatteryCharging', label: 'Hasta 30 horas con estuche' },
      { id: 'usbc', icon: 'Cable', label: 'USB-C y carga inalámbrica' },
      { id: 'ipx', icon: 'Droplets', label: 'Resistencia IPX4' },
    ],
  },
  finalCta: {
    id: 'comprar',
    title: 'Lleva el silencio a todas partes',
    price: '$179 USD',
    priceNote: 'Precio ficticio de referencia',
    buttonLabel: 'Comprar NOVA BUDS',
    productAlt: 'NOVA BUDS iluminado con luz de estudio',
    finishes: getProductById('nova-buds').finishes,
  },
};

const NOVA_SOUND_LANDING = {
  productId: 'nova-sound',
  productName: 'NOVA SOUND',
  hero: {
    id: 'inicio',
    title: 'Acústica que llena el espacio',
    subtitle: 'Proyección omnidireccional 360°',
    scrollCueLabel: 'Desplázate para descubrir',
    productAlt: 'Altavoz espacial NOVA SOUND en aluminio anodizado y malla acústica',
  },
  reveal: {
    id: 'producto',
    headline: 'Cada rincón es el punto perfecto',
    productAlt: 'Vista 3D detallada del altavoz NOVA SOUND',
    leftCallout: {
      title: 'Matriz de 6 tweeters',
      detail: 'Dispersión homogénea en 360°',
    },
    rightCallout: {
      title: 'Calibración de sala',
      detail: 'Ajuste acústico automático',
    },
  },
  technology: {
    id: 'tecnologia',
    sectionLabel: 'Tecnología',
    features: [
      {
        id: 'architecture-sound',
        layout: 'split',
        eyebrow: '01',
        title: 'Ingeniería acústica omnidireccional',
        description:
          'Seis tweeters perimetrales y un woofer central de largo alcance proyectan un sonido equilibrado en todas direcciones.',
        visualView: 'exploded',
        visualAlt: 'Despiece 3D interactivo de las 4 capas internas de NOVA SOUND',
        disassemblyLabel: 'Arquitectura interna',
        pieces: [
          {
            id: 'top',
            number: '01',
            name: 'Anillo táctil superior y halo espacial',
            detail:
              'Vidrio oscuro biselado rodeado de aluminio anodizado con controles táctiles e indicador luminoso sutil.',
          },
          {
            id: 'tweeters',
            number: '02',
            name: 'Matriz de tweeters omnidireccionales 360°',
            detail:
              'Seis transductores dispuestos en corona que distribuyen agudos precisos sin zonas muertas.',
          },
          {
            id: 'woofer',
            number: '03',
            name: 'Woofer de largo alcance y núcleo DSP',
            detail:
              'Excursión controlada electrónicamente para bajos profundos y limpios incluso a volumen alto.',
          },
          {
            id: 'body',
            number: '04',
            name: 'Malla acústica y base de aluminio CNC',
            detail:
              'Tejido sin costuras acústicamente transparente anclado sobre un zócalo metálico antivibración.',
          },
        ],
      },
      {
        id: 'room-sound',
        layout: 'fullbleed',
        eyebrow: '02',
        title: 'Calibración inteligente de sala',
        description:
          'Micrófonos internos miden las reflexiones de paredes y muebles para adaptar la respuesta tonal en segundos.',
        visualView: 'front',
        visualAlt: 'Atmósfera sonora 360° de NOVA SOUND',
      },
      {
        id: 'dispersion-sound',
        layout: 'stat',
        eyebrow: '03',
        statValue: '360°',
        title: 'Cobertura espacial completa',
        description:
          'Emparejamiento estéreo inalámbrico y audio multisala sin latencia vía Wi-Fi de alta resolución y Bluetooth 5.4.',
        visualView: 'side',
        visualAlt: 'Perfil arquitectónico de NOVA SOUND',
      },
    ],
  },
  immersion: {
    id: 'inmersion',
    headline: 'Convierte tu sala en un escenario vivo',
    sceneAlt: 'Escena nocturna inmersiva con el altavoz NOVA SOUND',
  },
  design: {
    id: 'diseno',
    sectionLabel: 'Diseño y materiales',
    items: [
      {
        id: 'metallic',
        title: 'Aluminio arquitectónico',
        description:
          'Anillo superior y base mecanizados en aluminio sólido para máxima estabilidad acústica.',
        visualAlt: 'Acabados metálicos de NOVA SOUND',
      },
      {
        id: 'materials',
        title: 'Malla tejida transparente',
        description:
          'Tejido técnico de alta densidad diseñado para dejar pasar cada frecuencia sin coloración.',
        visualAlt: 'Textura acústica de NOVA SOUND',
      },
      {
        id: 'craftsmanship',
        title: 'Geometría sin costuras',
        description:
          'Cilindro continuo de 360° sin juntas visibles que integra los puertos en la base inferior.',
        visualAlt: 'Detalle macro de construcción de NOVA SOUND',
      },
      {
        id: 'ergonomics',
        title: 'Presencia equilibrada',
        description:
          'Proporciones compactas con base de elastómero aislante para cualquier superficie.',
        visualAlt: 'Perfil y balance de NOVA SOUND',
      },
    ],
  },
  specifications: {
    id: 'especificaciones',
    sectionLabel: 'Especificaciones',
    items: [
      { id: 'wifi', icon: 'Orbit', label: 'Audio espacial 360°' },
      { id: 'bt', icon: 'Bluetooth', label: 'Wi-Fi 6 y Bluetooth 5.4' },
      { id: 'dsp', icon: 'AudioWaveform', label: 'Calibración automática de sala' },
      { id: 'drivers', icon: 'Speaker', label: '6 tweeters + woofer de largo alcance' },
      { id: 'multi', icon: 'Cpu', label: 'Emparejamiento estéreo y multisala' },
      { id: 'power', icon: 'Cable', label: 'Alimentación trenzada oculta' },
    ],
  },
  finalCta: {
    id: 'comprar',
    title: 'Redefine el sonido de tu espacio',
    price: '$249 USD',
    priceNote: 'Precio ficticio de referencia',
    buttonLabel: 'Comprar NOVA SOUND',
    productAlt: 'NOVA SOUND iluminado en estudio',
    finishes: getProductById('nova-sound').finishes,
  },
};

const NOVA_DAC_LANDING = {
  productId: 'nova-dac',
  productName: 'NOVA DAC',
  hero: {
    id: 'inicio',
    title: 'Fidelidad en estado puro',
    subtitle: 'Conversión portátil 32-bit sin pérdida',
    scrollCueLabel: 'Desplázate para descubrir',
    productAlt: 'Amplificador portátil NOVA DAC en aluminio CNC con dial rotatorio',
  },
  reveal: {
    id: 'producto',
    headline: 'Cada matiz de la grabación original',
    productAlt: 'Vista 3D detallada de NOVA DAC',
    leftCallout: {
      title: 'Arquitectura dual DAC',
      detail: 'PCM 384 kHz y DSD256 nativo',
    },
    rightCallout: {
      title: 'Salida balanceada 4.4 mm',
      detail: 'Potencia limpia para alta impedancia',
    },
  },
  technology: {
    id: 'tecnologia',
    sectionLabel: 'Tecnología',
    features: [
      {
        id: 'architecture-dac',
        layout: 'split',
        eyebrow: '01',
        title: 'Conversión digital de referencia',
        description:
          'Dos chips DAC independientes separados por canal eliminan el ruido de fondo y preservan el rango dinámico íntegro.',
        visualView: 'exploded',
        visualAlt: 'Despiece 3D interactivo de las 4 capas internas de NOVA DAC',
        disassemblyLabel: 'Arquitectura interna',
        pieces: [
          {
            id: 'front',
            number: '01',
            name: 'Cristal OLED y panel frontal biselado',
            detail:
              'Indicador monocromático de frecuencia de muestreo, ganancia y nivel en cristal templado oscuro.',
          },
          {
            id: 'dial',
            number: '02',
            name: 'Dial rotatorio mecanizado de precisión',
            detail:
              'Control escalonado de 120 pasos en aluminio sólido con respuesta táctil firme y silenciosa.',
          },
          {
            id: 'pcb',
            number: '03',
            name: 'Placa DAC dual 32-bit / DSD256',
            detail:
              'Etapa balanceada de ultra baja distorsión con relojes de cristal de femtosegundo.',
          },
          {
            id: 'chassis',
            number: '04',
            name: 'Chasis monolítico de aluminio CNC',
            detail:
              'Bloque fresado en una sola pieza que actúa como blindaje electromagnético y disipador térmico.',
          },
        ],
      },
      {
        id: 'signal-dac',
        layout: 'fullbleed',
        eyebrow: '02',
        title: 'Silencio eléctrico absoluto',
        description:
          'Fuente de alimentación regulada y aislamiento de señal que mantienen un piso de ruido imperceptible.',
        visualView: 'front',
        visualAlt: 'Representación visual de pureza de señal de NOVA DAC',
      },
      {
        id: 'resolution-dac',
        layout: 'stat',
        eyebrow: '03',
        statValue: '32-bit',
        title: 'Resolución maestra portátil',
        description:
          'Compatible con auriculares de estudio desde 16 hasta 600 ohmios mediante salidas de 3.5 mm y 4.4 mm balanceada.',
        visualView: 'side',
        visualAlt: 'Perfil CNC de NOVA DAC',
      },
    ],
  },
  immersion: {
    id: 'inmersion',
    headline: 'Escucha exactamente lo que grabó el artista',
    sceneAlt: 'Escena nocturna minimalista con NOVA DAC',
  },
  design: {
    id: 'diseno',
    sectionLabel: 'Diseño y materiales',
    items: [
      {
        id: 'metallic',
        title: 'Bloque de aluminio CNC',
        description:
          'Fresado con precisión industrial y anodizado en frío para un tacto sólido y atemporal.',
        visualAlt: 'Chasis de aluminio CNC de NOVA DAC',
      },
      {
        id: 'materials',
        title: 'Cristal templado OLED',
        description:
          'Lectura instantánea de formato y volumen con alto contraste en entornos con poca luz.',
        visualAlt: 'Panel frontal OLED de NOVA DAC',
      },
      {
        id: 'craftsmanship',
        title: 'Dial mecánico de precisión',
        description:
          'Ajuste fino sin holguras inspirado en instrumentos de audio profesional.',
        visualAlt: 'Detalle macro del dial de NOVA DAC',
      },
      {
        id: 'ergonomics',
        title: 'Formato de bolsillo',
        description:
          'Perfil estilizado diseñado para acompañarte en escritorio o movilidad con un solo cable USB-C.',
        visualAlt: 'Perfil portátil de NOVA DAC',
      },
    ],
  },
  specifications: {
    id: 'especificaciones',
    sectionLabel: 'Especificaciones',
    items: [
      { id: 'dac', icon: 'Cpu', label: 'Dual DAC 32-bit / 384 kHz' },
      { id: 'dsd', icon: 'AudioWaveform', label: 'Soporte DSD256 nativo' },
      { id: 'bal', icon: 'Cable', label: 'Salidas 4.4 mm balanceada y 3.5 mm' },
      { id: 'imp', icon: 'Orbit', label: 'Amplificación hasta 600 Ω' },
      { id: 'bat', icon: 'BatteryCharging', label: 'Hasta 14 horas de batería interna' },
      { id: 'usbc', icon: 'Bluetooth', label: 'USB-C OTG y Bluetooth LDAC' },
    ],
  },
  finalCta: {
    id: 'comprar',
    title: 'Desbloquea todo el potencial de tus audífonos',
    price: '$149 USD',
    priceNote: 'Precio ficticio de referencia',
    buttonLabel: 'Comprar NOVA DAC',
    productAlt: 'NOVA DAC iluminado en estudio',
    finishes: getProductById('nova-dac').finishes,
  },
};

const LANDING_MAP = {
  'nova-pro': NOVA_PRO_LANDING,
  'nova-buds': NOVA_BUDS_LANDING,
  'nova-sound': NOVA_SOUND_LANDING,
  'nova-dac': NOVA_DAC_LANDING,
};

export function getProductLanding(productId = 'nova-pro') {
  return LANDING_MAP[productId] || NOVA_PRO_LANDING;
}
