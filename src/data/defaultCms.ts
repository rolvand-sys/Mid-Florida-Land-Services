import type {
  CmsDensityOption,
  CmsLotSizeOption,
  CmsPricingConfig,
  DynamicLotEstimateResult,
  SiteCmsData,
} from '../types/cms';

export const defaultSiteCms: SiteCmsData = {
  templateVersion: 'mfls-v1',
  updatedAt: '2026-12-26T18:00:00.000Z',
  theme: {
    primaryColor: '#00674F',
    primaryDarkColor: '#0A3C30',
    accentColor: '#73E6CB',
    lightGreenColor: '#3EBB9E',
    darkSurfaceColor: '#0A3C30',
    darkCardColor: '#0E4D3E',
  },
  business: {
    businessName: 'Mid Florida Land Services',
    shortName: 'Mid Florida Land Services',
    brandMonogram: 'MFLS',
    ownerName: 'Devon',
    assistantName: 'Ashley',
    primaryKeyword: {
      en: 'Forestry Mulching, Land Clearing & Site Prep',
      es: 'Triturado Forestal, Limpieza de Terrenos y Preparación',
    },
    cityState: 'Frostproof, FL',
    serviceArea:
      'Polk, Highlands & Hardee Counties — Frostproof, Lake Wales, Babson Park, Fort Meade, Bartow, Avon Park, Sebring, Winter Haven, Lakeland, Haines City & Wauchula (Central Florida)',
    serviceCities: [
      'Frostproof, FL',
      'Lake Wales, FL',
      'Avon Park, FL',
      'Sebring, FL',
      'Bartow, FL',
      'Winter Haven, FL',
    ],
    phone: '(863) 991-1362',
    phoneHref: 'tel:+18639911362',
    email: '',
    operatingHours: {
      en: 'Mon – Sat 7:00 AM – 6:00 PM · Licensed & Insured · Free Quotes',
      es: 'Lun – Sáb 7:00 AM – 6:00 PM · Con Licencia y Seguro · Cotizaciones Gratis',
    },
    googleRating: 4.9,
    googleReviewCount: 35,
    googleRatingLabel: {
      en: '4.9★ Rated (35+ Reviews) · Licensed & Insured · Free Estimates',
      es: '4.9★ Calificación (35+ Reseñas) · Con Licencia y Seguro · Gratis',
    },
    logoUrl: '/assets/mfls/logo.jpg',
    heroImageUrl: '/assets/mfls/hero.jpg',
    assistantAvatarUrl: '/assets/mfls/ashley-avatar.jpg',
    contractorToolPin: '1234',
  },
  pricing: {
    minimumMobilizationFee: 1100,
    bulkDiscountRate: 0.12,
    lotSizes: [
      {
        id: '0.25',
        acres: 0.25,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/4 Acre',
        labelEs: '1/4 Acre',
        subtitleEn: 'Standard residential lot, fence line or brush clearing',
        subtitleEs: 'Lote residencial estándar, linderos o desbroce',
      },
      {
        id: '0.50',
        acres: 0.5,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1/2 Acre',
        labelEs: '1/2 Acre',
        subtitleEn: 'Double lot clearing, forestry mulching or pad prep',
        subtitleEs: 'Doble lote, triturado forestal o preparación de base',
      },
      {
        id: '1.00',
        acres: 1.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '1 Acre',
        labelEs: '1 Acre',
        subtitleEn: 'Full 1-acre mulching, clearing, grading or driveway cut-in',
        subtitleEs: 'Triturado, limpieza, nivelación o acceso completo (1 acre)',
      },
      {
        id: '2.00',
        acres: 2.0,
        isFivePlus: false,
        isBulkDiscountEligible: false,
        pricingMode: 'fixed',
        labelEn: '2 Acres',
        labelEs: '2 Acres',
        subtitleEn: 'Homesite, trail network, barn pad or acreage reclamation',
        subtitleEs: 'Finca, senderos, plataforma para galpón o recuperación',
      },
      {
        id: '5.00',
        acres: 5.0,
        isFivePlus: true,
        isBulkDiscountEligible: true,
        pricingMode: 'perAcre',
        labelEn: '5+ Acres',
        labelEs: '5+ Acres',
        subtitleEn: 'Multi-acre discount · Estates, groves, ranches & commercial tracts',
        subtitleEs: 'Descuento multi-acre · Fincas, ranchos, cultivos y lotes comerciales',
      },
    ],
    densities: [
      {
        id: 'light',
        icon: 'sprout',
        labelEn: 'Light Brush, Grass & Fence Lines',
        labelEs: 'Maleza Ligera, Pasto y Linderos',
        descriptionEn: 'Overgrown pastures, light weeds, small palmettos & fence-line clearing',
        descriptionEs: 'Potreros altos, maleza ligera, palma baja y limpieza de cercas',
        fixedRates: {
          '0.25': [1100, 1350],
          '0.50': [1350, 1750],
          '1.00': [1800, 2300],
          '2.00': [3200, 4100],
        },
        perAcreRange: [1550, 1950],
      },
      {
        id: 'medium',
        icon: 'trees',
        labelEn: 'Saw Palmetto, Underbrush & Saplings',
        labelEs: 'Palma Sierra, Sotobosque y Arbustos',
        descriptionEn: 'Typical Polk & Highlands flatwoods, thick brush, vines & saplings',
        descriptionEs: 'Vegetación típica de Polk y Highlands, matorral denso y brotes',
        fixedRates: {
          '0.25': [1250, 1600],
          '0.50': [1600, 2100],
          '1.00': [2250, 2950],
          '2.00': [4100, 5200],
        },
        perAcreRange: [1950, 2500],
      },
      {
        id: 'heavy',
        icon: 'treepine',
        labelEn: 'Heavy Timber, Stumps & Thick Overgrowth',
        labelEs: 'Arboleda Densa, Tocones y Vegetación Pesada',
        descriptionEn: 'Dense wooded acreage, deep root balls, storm debris & large trees',
        descriptionEs: 'Terrenos arbolados espesos, cepas profundas, escombro y árboles grandes',
        fixedRates: {
          '0.25': [1450, 1900],
          '0.50': [1950, 2550],
          '1.00': [2850, 3650],
          '2.00': [5250, 6750],
        },
        perAcreRange: [2550, 3300],
      },
    ],
    addons: [
      {
        id: 'grading-leveling',
        icon: 'shovel',
        price: 700,
        labelEn: 'Laser Grading & Building Pad Prep',
        labelEs: 'Nivelación Láser y Plataforma',
        descriptionEn: 'Precision rough or finish grading, slope contouring & pad compaction',
        descriptionEs: 'Nivelación precisa gruesa o final, control de pendiente y compactación',
      },
      {
        id: 'stumps',
        icon: 'disc',
        price: 550,
        labelEn: 'Root Rake & Stump Removal',
        labelEs: 'Rastrillado de Raíces y Tocones',
        descriptionEn: 'Deep excavator stump pulling, root raking & clean subsurface prep',
        descriptionEs: 'Extracción profunda de cepas, rastrillado y preparación limpia del suelo',
      },
      {
        id: 'driveway',
        icon: 'wrench',
        price: 600,
        labelEn: 'Culvert, Drainage Swale & Gravel Drive',
        labelEs: 'Alcantarilla, Drenaje y Entrada de Grava',
        descriptionEn: 'Driveway cut-ins, galvanized culverts, rock spreading & drainage swales',
        descriptionEs: 'Apertura de accesos, alcantarillas, grava triturada y canales de drenaje',
      },
      {
        id: 'fence-creek',
        icon: 'truck',
        price: 500,
        labelEn: 'Debris Haul-Off, Rock & Sod Prep',
        labelEs: 'Retiro de Escombro, Grava y Base de Césped',
        descriptionEn: 'Dump-truck hauling, crushed rock delivery or finished topsoil/sod prep',
        descriptionEs: 'Acarreo en camión, entrega de grava o preparación para césped en rollo',
      },
    ],
  },
  sections: {
    hero: {
      trustLine: {
        en: 'Mid-Florida Forestry Mulching, Land Clearing & Site Prep',
        es: 'Triturado Forestal, Limpieza de Terrenos y Preparación en Florida Central',
      },
      licensedLabel: {
        en: 'Licensed & Insured · Frostproof, FL',
        es: 'Con Licencia y Seguro · Frostproof, FL',
      },
      spanishBadge: {
        en: 'Polk, Highlands & Hardee Counties',
        es: 'Condados de Polk, Highlands y Hardee',
      },
      subheadline: {
        en: 'High-efficiency forestry mulching, lot & acreage clearing, stump removal & root raking, laser grading, drainage & culvert driveways, and pasture reclamation across Frostproof, Lake Wales, Avon Park, Sebring, Bartow & Winter Haven. Led by Devon with clear communication and dependable results.',
        es: 'Triturado forestal de alto rendimiento, limpieza de lotes y fincas, extracción de tocones y rastrillado, nivelación láser, drenajes, accesos con alcantarilla y recuperación de potreros en Frostproof, Lake Wales, Avon Park, Sebring, Bartow y Winter Haven. Dirigido por Devon con comunicación clara y resultados confiables.',
      },
      ctaEstimate: {
        en: 'Calculate Lot Estimate',
        es: 'Calcular Estimado',
      },
      ctaCall: {
        en: 'Call (863) 991-1362',
        es: 'Llamar (863) 991-1362',
      },
      serviceAreaPrefix: {
        en: 'Serving Polk, Highlands & Hardee Counties',
        es: 'Sirviendo Condados de Polk, Highlands y Hardee',
      },
      formTitle: {
        en: 'Request Your Free Site Quote',
        es: 'Solicita Tu Cotización Gratis',
      },
      formSubtitle: {
        en: 'Send Devon and the Mid Florida Land Services crew your parcel details — or call (863) 991-1362!',
        es: 'Envía los detalles de tu terreno a Devon y al equipo de Mid Florida Land Services — ¡o llama al (863) 991-1362!',
      },
    },
    estimator: {
      kicker: {
        en: 'Fast Ballpark Pricing · Free On-Site Walkthroughs',
        es: 'Presupuestos Claros · Evaluaciones Gratis en Sitio',
      },
      title: {
        en: 'Mid Florida Land Services Lot Estimator',
        es: 'Calculadora de Limpieza y Triturado',
      },
      subtitle: {
        en: 'Estimate your forestry mulching, land clearing, root raking, grading, drainage culvert, or debris haul-off project across Frostproof, Lake Wales, Avon Park, Sebring & Polk County.',
        es: 'Calcula tu proyecto de triturado forestal, limpieza de terrenos, rastrillado, nivelación, drenaje o retiro de escombro en Frostproof, Lake Wales, Avon Park, Sebring y el Condado de Polk.',
      },
      bulkDiscountBadge: {
        en: 'Multi-Acre Discount (5+ Acres)',
        es: 'Descuento Multi-Acre (5+ Acres)',
      },
      disclaimer: {
        en: 'Preliminary ballpark figures only. Palmetto/timber density, root raking, culvert pipe, fill dirt, and access are confirmed during your free on-site walkthrough.',
        es: 'Cifras preliminares de referencia. La densidad vegetal, extracción de raíces, alcantarilla, relleno y acceso se confirman durante tu visita gratuita.',
      },
      lockFormTitle: {
        en: 'Lock In Your Free Site Evaluation',
        es: 'Solicita Tu Evaluación Gratuita',
      },
      lockFormSubtitle: {
        en: 'Send this ballpark range straight to Devon and the Mid Florida Land Services team to schedule your walkthrough.',
        es: 'Envía este rango preliminar directamente a Devon y al equipo de Mid Florida Land Services para agendar tu visita.',
      },
    },
    calendar: {
      kicker: {
        en: 'Mon – Sat 7 AM – 6 PM · Central Florida',
        es: 'Lun – Sáb 7 AM – 6 PM · Florida Central',
      },
      title: {
        en: 'Schedule Your Free Property Walkthrough',
        es: 'Agenda Tu Inspección Gratuita',
      },
      subtitle: {
        en: 'Pick a time for Devon to walk your acreage, review mulching, clearing, grading, or drainage goals, and deliver a clear written quote.',
        es: 'Elige un horario para que Devon recorra tu propiedad, revise tus objetivos de triturado, limpieza, nivelación o drenaje y te entregue una cotización por escrito.',
      },
    },
    services: {
      kicker: {
        en: '6 Core Capabilities · Residential, Ranch & Commercial',
        es: '6 Especialidades · Residencial, Ranchos y Comercial',
      },
      title: {
        en: 'Forestry Mulching, Clearing, Grading & Site Prep',
        es: 'Triturado Forestal, Limpieza, Nivelación y Drenaje',
      },
      subtitle: {
        en: 'Commercial-grade forestry mulchers, track loaders, and excavators ready to clear thick Central Florida saw palmetto, wooded acreage, and overgrown lots cleanly and efficiently.',
        es: 'Trituradoras forestales, minicargadores sobre orugas y excavadoras comerciales listas para despejar palma sierra, terrenos arbolados y lotes invadidos en Florida Central de forma limpia y eficiente.',
      },
      requestAction: {
        en: 'Request Quote for This Service',
        es: 'Cotizar Este Servicio',
      },
    },
    gallery: {
      kicker: {
        en: '9 Project Highlights · Polk, Highlands & Hardee Counties',
        es: '9 Proyectos en Fotos · Polk, Highlands y Hardee',
      },
      title: {
        en: 'See Mid Florida Land Services in Action',
        es: 'Nuestra Maquinaria y Trabajos en Acción',
      },
      subtitle: {
        en: 'Nine project highlights showcasing forestry mulching, stump extraction, laser-graded building pads, fence-line & pasture reclamation, culvert driveways, ranch trails, and aggregate delivery.',
        es: 'Nueve fotografías de triturado forestal, extracción de tocones, plataformas niveladas con láser, cercas y potreros, accesos con alcantarilla y grava, senderos y entrega de material.',
      },
    },
    reviews: {
      kicker: {
        en: '4.9★ Rated (35+ Reviews) · Frostproof & Central Florida',
        es: '4.9★ (35+ Reseñas) · Frostproof y Florida Central',
      },
      title: {
        en: 'What Mid-Florida Property Owners Say',
        es: 'Lo Que Dicen Nuestros Clientes en Florida Central',
      },
      subtitle: {
        en: 'Landowners, ranchers, and homeowners across Frostproof, Lake Wales, Avon Park, Sebring, and Winter Haven praise Devon and the crew for honest communication, efficiency, and top-tier results.',
        es: 'Propietarios y rancheros en Frostproof, Lake Wales, Avon Park, Sebring y Winter Haven destacan la comunicación honesta, eficiencia y resultados de primera calidad de Devon y su equipo.',
      },
      leaveReviewNote: {
        en: 'Worked with Devon & Mid Florida Land Services? Leave a Google review, connect on Facebook, or visit us on Yelp.',
        es: '¿Trabajaste con Devon y Mid Florida Land Services? Déjanos una reseña en Google, síguenos en Facebook o visítanos en Yelp.',
      },
    },
    faq: {
      kicker: {
        en: 'Frequently Asked Questions',
        es: 'Preguntas Frecuentes',
      },
      title: {
        en: 'Mulching, Land Clearing, Grading & Polk County FAQ',
        es: 'Preguntas Sobre Triturado, Limpieza y Nivelación',
      },
      subtitle: {
        en: 'Clear answers on our Frostproof, Polk, Highlands & Hardee County coverage, forestry mulching vs. root raking, drainage & culverts, pasture reclamation, and free on-site quotes.',
        es: 'Respuestas claras sobre nuestra cobertura en Frostproof, Polk, Highlands y Hardee, triturado forestal vs. rastrillado, drenajes y alcantarillas, potreros y cotizaciones gratis.',
      },
    },
    footer: {
      tagline: {
        en: 'Mid Florida Land Services — Central Florida’s trusted forestry mulching, land clearing, root raking, grading, drainage, fence-line & site prep contractor based in Frostproof, FL serving Polk, Highlands & Hardee Counties.',
        es: 'Mid Florida Land Services — Contratista de confianza con base en Frostproof, FL especializado en triturado forestal, limpieza de terrenos, rastrillado, nivelación, drenaje y preparación de sitios en Polk, Highlands y Hardee.',
      },
      rightsReserved: {
        en: 'All rights reserved.',
        es: 'Todos los derechos reservados.',
      },
    },
    assistant: {
      welcomeEn:
        "Hi! I'm Ashley with Mid Florida Land Services in Frostproof, FL. Ask me about forestry mulching, land clearing, grading, drainage & culverts, ballpark pricing, or booking a free walkthrough with Devon!",
      welcomeEs:
        '¡Hola! Soy Ashley de Mid Florida Land Services en Frostproof, FL. Pregúntame sobre triturado forestal, limpieza de terrenos, nivelación, drenajes, precios o agenda una visita gratis con Devon.',
      extraInstructions:
        'You are Ashley, the friendly bilingual virtual assistant for Mid Florida Land Services, LLC based in Frostproof, FL (1430 Fort Meade Rd, Frostproof, FL 33843). Owner / Lead Operator: Devon. Phone: (863) 991-1362. Hours: Mon–Sat 7:00 AM – 6:00 PM. Licensed & Insured. Rating: 4.9 stars across 35+ customer reviews. Profiles: Google Business (https://share.google/Q7sdfmoa3wjqOlctf), Facebook (https://www.facebook.com/MidFloridaLandServices/), Yelp (https://www.yelp.com/biz/mid-florida-land-services-frostproof). Service Area: Polk, Highlands & Hardee Counties — Frostproof, Lake Wales, Babson Park, Fort Meade, Bartow, Avon Park, Sebring, Winter Haven, Lakeland, Haines City & Wauchula. Services: Forestry Mulching, Lot & Land Clearing, Saw Palmetto & Underbrush Removal, Selective Tree Preservation, Root Raking & Stump Removal, Laser Grading & Building Pads, Drainage Swales & Galvanized Culvert Driveway Cut-Ins, Fence Lines, Pasture Reclamation & Ranch Trails, Crushed Rock & Fill Dirt Delivery, Storm & Debris Haul-Off. Estimator ballpark figures: Minimum mobilization $1,100; 1/4 acre ~$1,100–$1,900, 1/2 acre ~$1,350–$2,550, 1 acre ~$1,800–$3,650, 2 acres ~$3,200–$6,750, 5+ acres get a 12% bulk discount ($1,550–$3,300/acre before discount). IMPORTANT CHAT FORMAT: Keep every bubble short (1–2 brief sentences) and split your response into 2–3 separate short bubbles using `|||` instead of one long block.',
    },
  },
  services: [
    {
      id: 'forestry-mulching',
      number: '01',
      icon: 'trees',
      titleEn: 'Forestry Mulching & Underbrush',
      titleEs: 'Triturado Forestal y Sotobosque',
      summaryEn:
        'Single-pass high-flow forestry mulching turns dense Central Florida saw palmetto, scrub brush, vines, and saplings into protective ground mulch—no burn piles or soil stripping.',
      summaryEs:
        'Triturado forestal de alto flujo en una sola pasada que convierte palma sierra, matorral, enredaderas y brotes en mantillo protector sin quemas ni desgaste del suelo.',
      highlightsEn: [
        'Selective clearing that preserves mature oaks & pines',
        'No haul-off fees or unsightly burn piles',
        'Natural mulch blanket controls erosion & regrowth',
      ],
      highlightsEs: [
        'Desmonte selectivo que conserva robles y pinos maduros',
        'Sin costos de acarreo ni pilas para quemar',
        'Cobertura orgánica que frena erosión y rebrote',
      ],
    },
    {
      id: 'land-clearing',
      number: '02',
      icon: 'wrench',
      titleEn: 'Lot Clearing, Stumps & Root Raking',
      titleEs: 'Limpieza de Lotes, Tocones y Raíces',
      summaryEn:
        'Residential homesites, rural acreage, and commercial parcel clearing including tree and stump extraction, deep root raking, and build-ready site prep across Polk and Highlands Counties.',
      summaryEs:
        'Limpieza de lotes residenciales, fincas y parcelas comerciales con extracción de árboles y tocones, rastrillado profundo de raíces y preparación lista para construir en Polk y Highlands.',
      highlightsEn: [
        'Complete site grubbing & root-rake cleanup',
        'Excavator stump pulling for clean foundations',
        'Residential, agricultural & commercial tracts',
      ],
      highlightsEs: [
        'Desmonte integral y limpieza con rastrillo de raíces',
        'Extracción de cepas con excavadora para cimientos',
        'Terrenos residenciales, agrícolas y comerciales',
      ],
    },
    {
      id: 'grading-pads',
      number: '03',
      icon: 'layers',
      titleEn: 'Laser Grading & Building Pads',
      titleEs: 'Nivelación Láser y Plataformas',
      summaryEn:
        'Precision rough and finish grading for homesites, pole barns, metal buildings, detached garages, and RV pads—contoured to drain water cleanly away from structures.',
      summaryEs:
        'Nivelación gruesa y final de precisión para viviendas, galpones, estructuras metálicas, garajes y áreas de RV, perfilando pendientes para alejar el agua.',
      highlightsEn: [
        'Compacted, level pads for homes, barns & workshops',
        'Accurate runoff slopes protecting foundations',
        'Topsoil spreading & smooth final site grading',
      ],
      highlightsEs: [
        'Plataformas niveladas y compactadas para obra',
        'Pendientes precisas para proteger cimentaciones',
        'Tendido de tierra vegetal y perfilado final',
      ],
    },
    {
      id: 'drainage-culverts',
      number: '04',
      icon: 'shovel',
      titleEn: 'Drainage Swales & Culvert Driveways',
      titleEs: 'Drenajes, Alcantarillas y Accesos',
      summaryEn:
        'New limerock and gravel driveway cut-ins, galvanized culvert pipe installation, roadside ditch grading, and drainage swales built to handle heavy Florida summer downpours.',
      summaryEs:
        'Apertura de entradas de piedra caliza y grava, instalación de tubería de alcantarilla galvanizada, perfilado de cunetas y drenajes preparados para lluvias intensas.',
      highlightsEn: [
        'Galvanized culvert installation & entry aprons',
        'Drainage swales, ditch shaping & runoff control',
        'Limerock & crushed stone driveway spreading',
      ],
      highlightsEs: [
        'Instalación de alcantarillas galvanizadas y accesos',
        'Cunetas de drenaje y control de escorrentía',
        'Tendido de piedra caliza y grava compactada',
      ],
    },
    {
      id: 'trails-fencelines',
      number: '05',
      icon: 'wheat',
      titleEn: 'Fence Lines, Pastures & Ranch Trails',
      titleEs: 'Linderos, Potreros y Senderos',
      summaryEn:
        'Straight perimeter fence-line corridors, pasture reclamation, grove cleanup, hunting and ATV trails, and pond-bank clearing across Frostproof, Lake Wales, and Sebring.',
      summaryEs:
        'Corredores rectos para cercas, recuperación de potreros, limpieza de fincas y cultivos, senderos recreativos y limpieza de orillas de estanques en Frostproof, Lake Wales y Sebring.',
      highlightsEn: [
        'Clean boundary corridors ready for new fencing',
        'Pasture reclamation & overgrown grove clearing',
        'Access trails & retention pond maintenance',
      ],
      highlightsEs: [
        'Corredores despejados listos para cercado nuevo',
        'Recuperación de potreros y limpieza de fincas',
        'Senderos de acceso y mantenimiento de estanques',
      ],
    },
    {
      id: 'sod-rock-cleanup',
      number: '06',
      icon: 'shield',
      titleEn: 'Fill Dirt, Limerock & Storm Cleanup',
      titleEs: 'Relleno, Piedra Caliza y Limpieza',
      summaryEn:
        'Fill dirt and crushed rock delivery, finished yard and sod base prep, storm-damage tree cleanup, and dump-truck debris haul-off to leave your property spotless.',
      summaryEs:
        'Entrega de relleno y grava triturada, preparación de base para césped, limpieza de árboles caídos por tormenta y acarreo completo en camión de volteo.',
      highlightsEn: [
        'Fill dirt, topsoil, limerock & gravel delivery',
        'Storm debris cleanup & dump-truck haul-off',
        'Finish site prep ready for sod or landscaping',
      ],
      highlightsEs: [
        'Entrega de relleno, tierra vegetal, caliza y grava',
        'Limpieza tras tormentas y acarreo en camión',
        'Preparación final lista para césped o jardín',
      ],
    },
  ],
  workPhotos: [
    {
      id: 'mfls-work-01',
      url: '/assets/mfls/work-01.jpg',
      titleEn: 'High-Flow Fecon Forestry Mulching',
      titleEs: 'Triturado Forestal Fecon de Alto Flujo',
      locationEn: 'Frostproof, FL · Wooded Acreage',
      locationEs: 'Frostproof, FL · Terreno Arbolado',
      captionEn:
        'Compact track loader with a high-flow Fecon mulcher clearing dense underbrush and saplings cleanly in one pass without burn piles.',
      captionEs:
        'Minicargador sobre orugas con cabezal Fecon despejando maleza densa y brotes en una sola pasada sin pilas para quemar.',
    },
    {
      id: 'mfls-work-02',
      url: '/assets/mfls/work-02.jpg',
      titleEn: 'Excavator Stump Pulling & Root Raking',
      titleEs: 'Extracción de Tocones y Rastrillado',
      locationEn: 'Lake Wales, FL · Lot Clearing',
      locationEs: 'Lake Wales, FL · Limpieza de Lote',
      captionEn:
        'Hydraulic excavator pulling stubborn stumps and raking roots across a Polk County residential homesite while keeping perimeter oaks intact.',
      captionEs:
        'Excavadora hidráulica extrayendo cepas profundas y rastrillando raíces en un lote residencial de Polk protegiendo los robles perimetrales.',
    },
    {
      id: 'mfls-work-03',
      url: '/assets/mfls/work-03.jpg',
      titleEn: 'Laser-Graded Building Pad & Swale',
      titleEs: 'Plataforma Nivelada con Láser y Cuneta',
      locationEn: 'Avon Park, FL · Site Prep',
      locationEs: 'Avon Park, FL · Preparación de Sitio',
      captionEn:
        'Freshly staked, compacted, and laser-graded building pad paired with a shaped drainage swale ready for slab forming and framing.',
      captionEs:
        'Plataforma compactada, estacada y nivelada con láser junto con cuneta de drenaje lista para cimentación y construcción.',
    },
    {
      id: 'mfls-work-04',
      url: '/assets/mfls/work-04.jpg',
      titleEn: 'Fence-Line & Pasture Reclamation',
      titleEs: 'Despeje de Lindero y Potrero',
      locationEn: 'Fort Meade, FL · Ranch & Fence Line',
      locationEs: 'Fort Meade, FL · Rancho y Cercado',
      captionEn:
        'Wide mulched boundary corridor cleared right along an active ranch fence line—eliminating invasive brush and restoring usable pasture.',
      captionEs:
        'Corredor amplio triturado a lo largo de la cerca de un rancho, eliminando maleza invasora y recuperando pasto útil.',
    },
    {
      id: 'mfls-work-05',
      url: '/assets/mfls/work-05.jpg',
      titleEn: 'Culvert Pipe & Gravel Driveway Cut-In',
      titleEs: 'Alcantarilla y Acceso de Grava',
      locationEn: 'Sebring, FL · Drainage & Access',
      locationEs: 'Sebring, FL · Drenaje y Acceso',
      captionEn:
        'Galvanized culvert installation, roadside ditch shaping, and compacted crushed-stone driveway apron engineered for heavy summer rain.',
      captionEs:
        'Instalación de alcantarilla galvanizada, perfilado de cuneta y entrada de grava compactada preparada para lluvias fuertes.',
    },
    {
      id: 'mfls-work-06',
      url: '/assets/mfls/work-06.jpg',
      titleEn: 'Mulched Ranch Trail & Timber Corridor',
      titleEs: 'Sendero Forestal y Acceso en Finca',
      locationEn: 'Babson Park, FL · Acreage Trail',
      locationEs: 'Babson Park, FL · Sendero en Finca',
      captionEn:
        'Clean, walkable access trail cut through dense Central Florida pine woods, leaving a smooth wood-chip bed that prevents ruts and mud.',
      captionEs:
        'Sendero limpio abierto entre pinares de Florida Central dejando una cama uniforme de mantillo que evita surcos y lodo.',
    },
    {
      id: 'mfls-work-07',
      url: '/assets/mfls/work-07.jpg',
      titleEn: 'Lakefront Acreage Selective Clearing',
      titleEs: 'Desmonte Selectivo Frente al Lago',
      locationEn: 'Winter Haven, FL · Waterfront',
      locationEs: 'Winter Haven, FL · Frente al Agua',
      captionEn:
        'Overgrown lakefront property opened up cleanly to restore water views and usable yard space while preserving mature shade oaks.',
      captionEs:
        'Propiedad frente al lago despejada para recuperar vistas al agua y terreno aprovechable conservando árboles de sombra.',
    },
    {
      id: 'mfls-work-08',
      url: '/assets/mfls/work-08.jpg',
      titleEn: 'Track Loader Finish Grading & Lot Prep',
      titleEs: 'Nivelación Final con Minicargador',
      locationEn: 'Bartow, FL · Finish Grading',
      locationEs: 'Bartow, FL · Nivelación Final',
      captionEn:
        'High-flow track loader smoothing freshly cleared sandy loam across a residential tract ahead of fencing, sod, or shop construction.',
      captionEs:
        'Minicargador de alto flujo perfilando el terreno recién limpiado antes de instalar cerca, césped o construir taller.',
    },
    {
      id: 'mfls-work-09',
      url: '/assets/mfls/work-09.jpg',
      titleEn: 'Limerock, Crushed Stone & Fill Delivery',
      titleEs: 'Entrega de Piedra Caliza y Relleno',
      locationEn: 'Wauchula & Frostproof, FL · Materials',
      locationEs: 'Wauchula y Frostproof, FL · Materiales',
      captionEn:
        'Direct dump-truck delivery of limerock, aggregate, and clean fill dirt staged right on site for driveways, pads, and low-spot leveling.',
      captionEs:
        'Entrega directa en camión de piedra caliza, grava y relleno limpio justo en el sitio de obra para accesos y plataformas.',
    },
  ],
  reviews: [
    {
      id: 'rev-travis-w',
      author: 'Travis W.',
      location: 'Frostproof, FL · Forestry Mulching',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Devon is a true pro. He cleared and mulched several thick wooded acres on our property in Frostproof and kept us updated at every step. The final result looked way better than we expected.',
      textEs:
        'Devon es un verdadero profesional. Limpió y trituró varios acres arbolados y espesos en nuestra propiedad en Frostproof manteniéndonos al tanto en cada paso. El resultado superó nuestras expectativas.',
    },
    {
      id: 'rev-rachel-m',
      author: 'Rachel M.',
      location: 'Lake Wales, FL · Lot Clearing & Root Rake',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Great communication from the first phone call to the final walkthrough. Mid Florida Land Services cleared our overgrown lot, pulled the stumps, and left the ground clean and ready for our builder.',
      textEs:
        'Excelente comunicación desde la primera llamada hasta la entrega final. Mid Florida Land Services limpió nuestro lote invadido, retiró los tocones y dejó el terreno listo para el constructor.',
    },
    {
      id: 'rev-jason-p',
      author: 'Jason P.',
      location: 'Avon Park, FL · Fence Line & Pasture',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'We hired Devon to clear overgrown palmettos and brush along our perimeter fence line and cut trails across our acreage. Fast, efficient, fair pricing, and zero mess left behind.',
      textEs:
        'Contratamos a Devon para despejar palma sierra y maleza en todo el lindero de la cerca y abrir senderos en nuestra finca. Rápido, eficiente, precio justo y cero desorden.',
    },
    {
      id: 'rev-melissa-d',
      author: 'Melissa D.',
      location: 'Sebring, FL · Grading & Culvert Drive',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Honest, dependable, and hard-working. They installed our driveway culvert, shaped the drainage swale, and laser-graded the house pad right on schedule. Would recommend them to anyone in Polk or Highlands.',
      textEs:
        'Honestos, confiables y muy trabajadores. Instalaron la alcantarilla de entrada, perfilaron el drenaje y nivelaron la plataforma de la casa justo a tiempo. Muy recomendables en Polk y Highlands.',
    },
    {
      id: 'rev-kevin-h',
      author: 'Kevin H.',
      location: 'Winter Haven, FL · Selective Mulching',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Devon walked the property with us first, listened carefully to which oaks and pines we wanted saved, and turned jungle-thick underbrush into a clean, park-like lot in a single day.',
      textEs:
        'Devon recorrió el terreno con nosotros primero, escuchó qué robles y pinos queríamos conservar y convirtió un matorral impenetrable en un terreno limpio tipo parque en un solo día.',
    },
    {
      id: 'rev-brandon-c',
      author: 'Brandon C.',
      location: 'Bartow, FL · Site Prep & Fill Delivery',
      rating: 5,
      dateEn: '',
      dateEs: '',
      textEn:
        'Top-notch equipment and even better service. Mid Florida Land Services brought in fill dirt, leveled our barn pad, and cleared the surrounding brush cleanly. Easy 5 stars.',
      textEs:
        'Equipo de primer nivel y un servicio aún mejor. Mid Florida Land Services trajo relleno, niveló la plataforma para nuestro galpón y despejó la maleza alrededor de forma impecable.',
    },
  ],
  faqs: [
    {
      id: 'faq-area',
      questionEn: 'What areas do you serve around Frostproof and Central Florida?',
      questionEs: '¿Qué ciudades y condados atienden desde Frostproof?',
      answerEn:
        'Based at 1430 Fort Meade Rd in Frostproof, FL 33843, we serve Polk, Highlands, and Hardee Counties—including Frostproof, Lake Wales, Babson Park, Fort Meade, Bartow, Avon Park, Sebring, Winter Haven, Lakeland, Haines City, and Wauchula.',
      answerEs:
        'Con base en 1430 Fort Meade Rd, Frostproof, FL 33843, atendemos los condados de Polk, Highlands y Hardee: Frostproof, Lake Wales, Babson Park, Fort Meade, Bartow, Avon Park, Sebring, Winter Haven, Lakeland, Haines City y Wauchula.',
    },
    {
      id: 'faq-experience',
      questionEn: 'Are you licensed and insured, and are quotes free?',
      questionEs: '¿Cuentan con licencia y seguro, y las cotizaciones son gratis?',
      answerEn:
        'Yes—Mid Florida Land Services, LLC is licensed and insured across Central Florida. Devon provides free on-site property evaluations and straightforward written estimates with clear communication from start to finish.',
      answerEs:
        'Sí. Mid Florida Land Services, LLC cuenta con licencia y seguro en Florida Central. Devon ofrece evaluaciones gratuitas en tu propiedad y presupuestos escritos claros de principio a fin.',
    },
    {
      id: 'faq-mulching',
      questionEn: 'What are the benefits of forestry mulching over traditional clearing?',
      questionEs: '¿Qué ventajas ofrece el triturado forestal frente al desmonte tradicional?',
      answerEn:
        'Forestry mulching clears thick saw palmetto, scrub brush, vines, and saplings in a single pass with zero haul-off fees and no burn piles. It leaves a protective layer of organic mulch that prevents erosion and slows regrowth while preserving mature oaks and pines.',
      answerEs:
        'El triturado forestal despeja palma sierra, matorral, enredaderas y brotes en una sola pasada sin costos de acarreo ni quemas. Deja una capa orgánica protectora que evita la erosión y frena el rebrote protegiendo los árboles maduros.',
    },
    {
      id: 'faq-drainage',
      questionEn: 'Do you handle root raking, laser grading, and culvert driveways?',
      questionEs: '¿Realizan rastrillado de raíces, nivelación láser y alcantarillas?',
      answerEn:
        'Yes! Beyond forestry mulching, we perform full stump extraction and root raking, build compacted house and barn pads, shape drainage swales, install galvanized culvert pipes, and spread limerock or crushed stone for durable driveways.',
      answerEs:
        '¡Sí! Además del triturado forestal, realizamos extracción de tocones y rastrillado de raíces, construimos plataformas compactadas para casas o galpones, perfilamos drenajes, instalamos alcantarillas galvanizadas y tendemos piedra caliza o grava.',
    },
    {
      id: 'faq-pasture',
      questionEn: 'Can you clear fence lines, pastures, and ranch or hunting trails?',
      questionEs: '¿Despejan linderos para cercas, potreros y senderos en fincas?',
      answerEn:
        'Absolutely. We regularly clear straight perimeter fence-line corridors, reclaim overgrown pastures and citrus/grove edges, open ATV and ranch access trails, and clear pond banks across Polk and Highlands Counties.',
      answerEs:
        'Por supuesto. Regularmente despejamos corredores rectos para cercas perimetrales, recuperamos potreros invadidos y orillas de cultivos, abrimos senderos para ranchos y limpiamos bordes de estanques en Polk y Highlands.',
    },
    {
      id: 'faq-quote',
      questionEn: 'How do I schedule a free walkthrough or request a quote?',
      questionEs: '¿Cómo agendo una visita gratuita o solicito una cotización?',
      answerEn:
        'Try our instant Lot Estimator above for a quick range, book a free walkthrough right on our calendar, chat with Ashley, or call Devon directly at (863) 991-1362.',
      answerEs:
        'Usa nuestra calculadora arriba para un rango rápido, agenda una visita gratis en el calendario, chatea con Ashley o llama directo a Devon al (863) 991-1362.',
    },
  ],
};

export function createStarterTemplateCms(): SiteCmsData {
  const clone = structuredClone(defaultSiteCms);
  clone.updatedAt = new Date().toISOString();
  return clone;
}

export function interpolateClearingRangeForAcres(
  pricing: CmsPricingConfig,
  density: CmsDensityOption,
  rawAcres: number
): [number, number] {
  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (safeAcres >= 5) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const anchors: Array<{ acres: number; range: [number, number] }> = [];
  for (const lot of pricing.lotSizes) {
    const fixed = density.fixedRates[lot.id];
    if (lot.pricingMode === 'fixed' && fixed && lot.acres > 0 && lot.acres < 5) {
      anchors.push({ acres: lot.acres, range: [fixed[0], fixed[1]] });
    }
  }
  anchors.sort((a, b) => a.acres - b.acres);

  const fiveAcreAnchor: [number, number] = [
    Math.round(density.perAcreRange[0] * 5),
    Math.round(density.perAcreRange[1] * 5),
  ];

  if (anchors.length === 0) {
    const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
    const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
    return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
  }

  const first = anchors[0];
  if (safeAcres <= first.acres) {
    if (Math.abs(safeAcres - first.acres) < 0.0001) {
      return [Math.max(minFee, first.range[0]), Math.max(minFee, first.range[1])];
    }
    const ratio = safeAcres / first.acres;
    const estMin = Math.max(minFee, Math.round(first.range[0] * ratio));
    const estMax = Math.max(estMin, Math.round(first.range[1] * ratio));
    return [estMin, estMax];
  }

  const allAnchors = [...anchors, { acres: 5, range: fiveAcreAnchor }];
  for (let i = 0; i < allAnchors.length - 1; i++) {
    const lo = allAnchors[i];
    const hi = allAnchors[i + 1];
    if (safeAcres <= hi.acres + 0.0001) {
      if (Math.abs(safeAcres - hi.acres) < 0.0001) {
        return [Math.max(minFee, hi.range[0]), Math.max(minFee, hi.range[1])];
      }
      const span = hi.acres - lo.acres;
      const t = span > 0 ? (safeAcres - lo.acres) / span : 0;
      const estMin = Math.max(minFee, Math.round(lo.range[0] + (hi.range[0] - lo.range[0]) * t));
      const estMax = Math.max(estMin, Math.round(lo.range[1] + (hi.range[1] - lo.range[1]) * t));
      return [estMin, estMax];
    }
  }

  const rawMin = Math.round(density.perAcreRange[0] * safeAcres);
  const rawMax = Math.round(density.perAcreRange[1] * safeAcres);
  return [Math.max(minFee, rawMin), Math.max(minFee, rawMax)];
}

export function calculateCustomAcreageEstimate(
  pricing: CmsPricingConfig,
  rawAcres: number,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];
  const minFee = pricing.minimumMobilizationFee || 1100;

  if (!density) {
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const safeAcres = Number.isFinite(rawAcres) && rawAcres > 0 ? rawAcres : 1;
  const [rawBaseMin, rawBaseMax] = interpolateClearingRangeForAcres(pricing, density, safeAcres);
  const baseMin = Math.max(minFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = safeAcres >= 5 && pricing.bulkDiscountRate > 0;
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(minFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: false,
    isPerAcreRate: safeAcres >= 5,
    perAcreRange: density.perAcreRange,
  };
}

export function getDensityPreviewForLot(
  density: CmsDensityOption,
  lot?: CmsLotSizeOption
): { min: number; max: number; isPerAcre: boolean } {
  if (!lot || lot.pricingMode === 'perAcre') {
    return {
      min: density.perAcreRange[0],
      max: density.perAcreRange[1],
      isPerAcre: true,
    };
  }

  const fixed = density.fixedRates[lot.id];
  if (fixed) {
    return {
      min: fixed[0],
      max: fixed[1],
      isPerAcre: false,
    };
  }

  return {
    min: Math.round(density.perAcreRange[0] * lot.acres),
    max: Math.round(density.perAcreRange[1] * lot.acres),
    isPerAcre: false,
  };
}

export function calculateDynamicLotEstimate(
  pricing: CmsPricingConfig,
  lotSizeId: string,
  densityId: string,
  selectedAddonIds: string[]
): DynamicLotEstimateResult {
  const lot =
    pricing.lotSizes.find((item) => item.id === lotSizeId) ?? pricing.lotSizes[0];
  const density =
    pricing.densities.find((item) => item.id === densityId) ?? pricing.densities[0];

  if (!lot || !density) {
    const minFee = pricing.minimumMobilizationFee || 1100;
    return {
      baseMin: minFee,
      baseMax: minFee,
      discountMin: 0,
      discountMax: 0,
      clearingMin: minFee,
      clearingMax: minFee,
      addonsTotal: 0,
      totalMin: minFee,
      totalMax: minFee,
      hasBulkDiscount: false,
      isFivePlus: false,
      isPerAcreRate: false,
      perAcreRange: [minFee, minFee],
    };
  }

  const isPerAcreRate = lot.pricingMode === 'perAcre';
  const fixed = density.fixedRates[lot.id];
  const rawBaseMin = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[0] * lot.acres)
    : fixed[0];
  const rawBaseMax = isPerAcreRate || !fixed
    ? Math.round(density.perAcreRange[1] * lot.acres)
    : fixed[1];

  const baseMin = Math.max(pricing.minimumMobilizationFee, rawBaseMin);
  const baseMax = Math.max(baseMin, rawBaseMax);

  const hasBulkDiscount = Boolean(lot.isBulkDiscountEligible && pricing.bulkDiscountRate > 0);
  const discountMin = hasBulkDiscount ? Math.round(baseMin * pricing.bulkDiscountRate) : 0;
  const discountMax = hasBulkDiscount ? Math.round(baseMax * pricing.bulkDiscountRate) : 0;

  const clearingMin = Math.max(pricing.minimumMobilizationFee, baseMin - discountMin);
  const clearingMax = Math.max(clearingMin, baseMax - discountMax);

  const addonsTotal = selectedAddonIds.reduce((sum, id) => {
    const addon = pricing.addons.find((item) => item.id === id);
    return sum + (addon ? addon.price : 0);
  }, 0);

  return {
    baseMin,
    baseMax,
    discountMin,
    discountMax,
    clearingMin,
    clearingMax,
    addonsTotal,
    totalMin: clearingMin + addonsTotal,
    totalMax: clearingMax + addonsTotal,
    hasBulkDiscount,
    isFivePlus: Boolean(lot.isFivePlus),
    isPerAcreRate,
    perAcreRange: density.perAcreRange,
  };
}
