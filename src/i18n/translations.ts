import { Language } from '../types';

export interface UiTranslation {
  modal: {
    badge: string;
    title: string;
    subtitle: string;
    spanishTitle: string;
    spanishDesc: string;
    englishTitle: string;
    englishDesc: string;
    note: string;
  };
  nav: {
    followUs: string;
    officeLabel: string;
    brandSubtitle: string;
    home: string;
    about: string;
    trailers: string;
    parts: string;
    contact: string;
    manufacturingLines: string;
    manufacturingSub: string;
    viewCatalog: string;
    photosAvailable: string;
    fullCatalog: string;
    trailerCategories: string;
    partsAndSupplies: string;
    quoteWhatsApp: string;
    openMenu: string;
    closeMenu: string;
    languageLabel: string;
  };
  home: {
    pageTitle: string;
    exploreTrailers: string;
    requestQuote: string;
    prevSlide: string;
    nextSlide: string;
    viewSlide: string;
    pillars: {
      standardTitle: string;
      standardDesc: string;
      customTitle: string;
      customDesc: string;
      partsTitle: string;
      partsDesc: string;
      exportTitle: string;
      exportDesc: string;
    };
    aboutEyebrow: string;
    aboutBullets: string[];
    learnMore: string;
    viewParts: string;
    linesEyebrow: string;
    categoriesTitle: string;
    viewAllModels: string;
    plantUnitsEyebrow: string;
    featuredTitle: string;
    goToFullCatalog: string;
    partsEyebrow: string;
    partsTitle: string;
    partsDesc: string;
    viewPartsCatalog: string;
    checkStock: string;
    industryEyebrow: string;
    factoryAttentionEyebrow: string;
    ctaSubtextPrefix: string;
    ctaSubtextSuffix: string;
    requestYourQuote: string;
  };
  cards: {
    photosSuffix: string;
    exploreCategory: string;
    viewSpecsGallery: string;
  };
  about: {
    pageTitle: string;
    eyebrow: string;
    title: string;
    capability1Title: string;
    capability1Desc: string;
    capability2Title: string;
    capability2Desc: string;
    capability3Title: string;
    capability3Desc: string;
    capability4Title: string;
    capability4Desc: string;
    plantTitle: string;
    officeLabel: string;
    salesLabel: string;
    contactNow: string;
  };
  catalog: {
    pageTitle: string;
    pageDesc: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    allFilter: string;
    searchPlaceholder: string;
    searchAria: string;
    emptyTitle: string;
    emptySubtitle: string;
    resetFilters: string;
    quoteCustom: string;
    exploreByCategory: string;
  };
  categoryPage: {
    notFoundTitle: string;
    notFoundDesc: string;
    backToCatalog: string;
    eyebrow: string;
    descAndApps: string;
    frequentApps: string;
    quoteBtnPrefix: string;
    contactFormBtn: string;
    referenceSpecs: string;
    modelsInCategory: string;
    plantGalleryEyebrow: string;
    photosOfPrefix: string;
    clickToExpand: string;
    otherCategories: string;
    whatsappPrefillPrefix: string;
  };
  productDetail: {
    notFoundTitle: string;
    notFoundDesc: string;
    goToCatalog: string;
    expandGallery: string;
    techSpecsTitle: string;
    quoteWhatsApp: string;
    requestQuote: string;
    preferPhone: string;
    otherModelsIn: string;
    whatsappPrefillPrefix: string;
  };
  spareParts: {
    pageTitle: string;
    pageDesc: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    quoteLineBtn: string;
    whatsappPrefillPrefix: string;
    showroomEyebrow: string;
    showroomTitle: string;
    showroomDescPrefix: string;
    showroomDescSuffix: string;
    contactFormBtn: string;
  };
  contact: {
    pageTitle: string;
    eyebrow: string;
    title: string;
    subtitle: string;
    officeCard: string;
    salesCard: string;
    whatsappCard: string;
    emailCard: string;
    formTitle: string;
    formSubtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    errorMissing: string;
    errorInvalidEmail: string;
    successTitle: string;
    successBodyPrefix: string;
    successBodySuffix: string;
    sendWhatsApp: string;
    sendEmail: string;
    editMessage: string;
    locationTitle: string;
    openMaps: string;
    mapIframeTitle: string;
    prefillSubjectPrefix: string;
    prefillMessagePrefix: string;
    whatsappDefaultName: string;
    whatsappSubjectFallback: string;
    emailSubjectFallback: string;
  };
  footer: {
    descriptionSuffix: string;
    navigationTitle: string;
    categoriesTitle: string;
    directContactTitle: string;
    viewOnMaps: string;
    officeLabel: string;
    salesLabel: string;
    copyrightPrefix: string;
    emblemAlt: string;
  };
  lightbox: {
    closeLabel: string;
    prevLabel: string;
    nextLabel: string;
  };
  floating: {
    backToTop: string;
    whatsappAria: string;
  };
  notFound: {
    pageTitle: string;
    title: string;
    description: string;
    goHome: string;
    viewCatalog: string;
  };
}

export const UI_TRANSLATIONS: Record<Language, UiTranslation> = {
  es: {
    modal: {
      badge: 'Remax Remolques & Trailers',
      title: 'Selecciona tu idioma',
      subtitle: 'Elige el idioma en el que deseas navegar todo el sitio web.',
      spanishTitle: 'Español',
      spanishDesc: 'Ver todo el catálogo, especificaciones y contacto en español.',
      englishTitle: 'English',
      englishDesc: 'View the entire catalog, specifications, and contact in English.',
      note: 'Puedes cambiar de idioma en cualquier momento desde la barra superior.',
    },
    nav: {
      followUs: 'Síguenos',
      officeLabel: 'Oficina',
      brandSubtitle: 'Monterrey, N.L. · Calidad de Exportación',
      home: 'Inicio',
      about: 'Nosotros',
      trailers: 'Remolques',
      parts: 'Refacciones',
      contact: 'Contacto',
      manufacturingLines: 'Líneas de Fabricación',
      manufacturingSub: '8 categorías de remolques de línea y diseños especiales',
      viewCatalog: 'Ver catálogo',
      photosAvailable: 'fotos disponibles',
      fullCatalog: 'Catálogo Completo',
      trailerCategories: 'Categorías de Remolques',
      partsAndSupplies: 'Refacciones y Suministros',
      quoteWhatsApp: 'Cotizar por WhatsApp',
      openMenu: 'Abrir menú',
      closeMenu: 'Cerrar menú',
      languageLabel: 'Idioma',
    },
    home: {
      pageTitle: 'Remax Remolques | Fabricación y Reparación de Remolques en Monterrey',
      exploreTrailers: 'Explorar Remolques',
      requestQuote: 'Solicitar Cotización',
      prevSlide: 'Diapositiva anterior',
      nextSlide: 'Diapositiva siguiente',
      viewSlide: 'Ver diapositiva',
      pillars: {
        standardTitle: 'Modelos de Línea',
        standardDesc: '8 líneas de remolques para carga, maquinaria, aventura, ganado y comercio.',
        customTitle: 'Diseños Especiales',
        customDesc: 'Fabricación personalizada de remolques y carrocerías conforme a tus medidas.',
        partsTitle: 'Reparación y Refacciones',
        partsDesc: 'Fabricación de ejes a la medida, suspensiones, rines, llantas y herrajes.',
        exportTitle: 'Calidad de Exportación',
        exportDesc: 'Miembro NATDA y compatibilidad con equipos líderes industriales y ATV.',
      },
      aboutEyebrow: 'Nosotros · Monterrey, N.L.',
      aboutBullets: [
        'Fabricación y venta de remolques y carrocerías',
        'Modelos propios y diseños especiales a la medida',
        'Servicio de reparaciones, modificaciones y refacciones',
      ],
      learnMore: 'Conocer más de Remax',
      viewParts: 'Ver Refacciones y Suministros',
      linesEyebrow: 'Líneas de Fabricación',
      categoriesTitle: 'Categorías de Remolques',
      viewAllModels: 'Ver todos los modelos',
      plantUnitsEyebrow: 'Unidades Fabricadas en Planta',
      featuredTitle: 'Modelos Destacados',
      goToFullCatalog: 'Ir al catálogo completo',
      partsEyebrow: 'Supply & Parts · Monterrey',
      partsTitle: 'Refacciones y Suministros',
      partsDesc:
        'Además de fabricar remolques completos, surtimos componentes para mantenimiento, reparación y armado: fabricación de ejes a la medida (4, 5, 6 y 8 birlos, con o sin freno), suspensiones sencillas y tándem, enganches heavy duty, rines de 8" a 16" y llantas especiales de carga.',
      viewPartsCatalog: 'Ver catálogo de refacciones',
      checkStock: 'Consultar existencia',
      industryEyebrow: 'Respaldo e Industria',
      factoryAttentionEyebrow: 'Atención directa en fábrica',
      ctaSubtextPrefix: 'Visítanos en',
      ctaSubtextSuffix:
        'o contáctanos por WhatsApp y teléfono para cotizar tu remolque de línea o proyecto especial.',
      requestYourQuote: 'Solicita tu cotización',
    },
    cards: {
      photosSuffix: 'fotos',
      exploreCategory: 'Explorar categoría',
      viewSpecsGallery: 'Ver ficha y galería',
    },
    about: {
      pageTitle: 'Nosotros | Remax Remolques',
      eyebrow: 'Empresa Regiomontana',
      title: 'Nosotros',
      capability1Title: 'Modelos de Línea',
      capability1Desc:
        'Cama baja, recreativos ATV/RZR, car-hauler, generador nodriza, ganaderos, caja seca, food trucks y remolques especiales.',
      capability2Title: 'Diseños Personalizados',
      capability2Desc:
        'Fabricamos conforme a las dimensiones, capacidad de ejes y equipamiento que requiere tu operación.',
      capability3Title: 'Reparación y Refacciones',
      capability3Desc:
        'Servicio de reparaciones, modificaciones estructurales y venta directa de ejes, suspensiones, rines y accesorios.',
      capability4Title: 'Calidad de Exportación',
      capability4Desc:
        'Miembro NATDA (North American Trailer Dealers Association) con estándares de manufactura para trabajo exigente.',
      plantTitle: 'Planta y Atención al Cliente',
      officeLabel: 'Oficina',
      salesLabel: 'Ventas',
      contactNow: 'Contactar ahora',
    },
    catalog: {
      pageTitle: 'Catálogo de Remolques | Remax Remolques',
      pageDesc:
        'Explora todas las líneas de fabricación de Remax Remolques: cama baja, recreativo ATV, car-hauler, generador nodriza, ganadero, caja seca, food truck y especiales.',
      eyebrow: 'Modelos de Línea y Diseños Especiales',
      title: 'Catálogo de Remolques',
      subtitle:
        'Selecciona una categoría o busca el tipo de remolque que necesitas. Todos nuestros modelos pueden fabricarse con especificaciones personalizadas.',
      allFilter: 'Todos',
      searchPlaceholder: 'Buscar modelo o aplicación...',
      searchAria: 'Buscar remolques',
      emptyTitle: 'No encontramos modelos con ese filtro',
      emptySubtitle:
        'Prueba limpiar la búsqueda o contáctanos si buscas un diseño especial a la medida.',
      resetFilters: 'Restablecer filtros',
      quoteCustom: 'Cotizar diseño especial',
      exploreByCategory: 'Explorar por Categoría y Galería',
    },
    categoryPage: {
      notFoundTitle: 'Categoría no encontrada',
      notFoundDesc:
        'La categoría solicitada no existe. Explora nuestras 8 líneas de remolques disponibles.',
      backToCatalog: 'Volver al catálogo',
      eyebrow: 'Línea de Producto',
      descAndApps: 'Descripción y Aplicaciones',
      frequentApps: 'Aplicaciones frecuentes',
      quoteBtnPrefix: 'Cotizar',
      contactFormBtn: 'Formulario de contacto',
      referenceSpecs: 'Especificaciones de Referencia',
      modelsInCategory: 'Modelos en esta categoría',
      plantGalleryEyebrow: 'Galería Real de Planta',
      photosOfPrefix: 'Fotografías de',
      clickToExpand: 'Haz clic en cualquier imagen para ampliar',
      otherCategories: 'Otras Categorías',
      whatsappPrefillPrefix: 'Hola Remax Remolques, me gustaría cotizar un',
    },
    productDetail: {
      notFoundTitle: 'Modelo no encontrado',
      notFoundDesc:
        'El remolque solicitado no se encuentra en esta ruta. Consulta todo nuestro catálogo.',
      goToCatalog: 'Ir al catálogo',
      expandGallery: 'Ampliar galería',
      techSpecsTitle: 'Especificaciones Técnicas',
      quoteWhatsApp: 'Cotizar por WhatsApp',
      requestQuote: 'Solicitar cotización',
      preferPhone: '¿Prefieres atención telefónica?',
      otherModelsIn: 'Otros modelos en',
      whatsappPrefillPrefix: 'Hola Remax Remolques, solicito cotización del modelo:',
    },
    spareParts: {
      pageTitle: 'Refacciones y Suministros | Remax Remolques',
      pageDesc:
        'Fabricación de ejes a la medida, suspensiones, rines, llantas de carga, enganches y accesorios para remolques en Monterrey.',
      eyebrow: 'Supply & Parts · Todo para su remolque',
      title: 'Refacciones y Suministros',
      subtitle:
        'Fabricación de ejes a la medida requerida, suspensiones sencillas y tándem, enganches, rines, llantas de carga y herrajes disponibles en Monterrey.',
      quoteLineBtn: 'Cotizar esta línea',
      whatsappPrefillPrefix: 'Hola Remax Remolques, necesito información sobre refacciones:',
      showroomEyebrow: 'Venta de Mostrador y Taller',
      showroomTitle: '¿Necesitas un eje fabricado a la medida o instalación?',
      showroomDescPrefix: 'Atendemos directamente en',
      showroomDescSuffix:
        'También puedes enviarnos las medidas de tu remolque o foto de la refacción por WhatsApp para asesorarte de inmediato.',
      contactFormBtn: 'Formulario de contacto',
    },
    contact: {
      pageTitle: 'Contacto | Remax Remolques',
      eyebrow: 'Atención en Monterrey, N.L.',
      title: 'Contacto',
      subtitle:
        'Solicita tu cotización para remolques de línea, diseños especiales, reparaciones o refacciones.',
      officeCard: 'Oficina',
      salesCard: 'Ventas',
      whatsappCard: 'WhatsApp Directo',
      emailCard: 'Correo Electrónico',
      formTitle: 'Formulario de contacto',
      formSubtitle:
        'Envíanos tu consulta o requerimientos de medida y capacidad. Puedes enviarla directamente por WhatsApp o correo electrónico.',
      nameLabel: 'Nombre *',
      namePlaceholder: 'Tu nombre completo',
      emailLabel: 'Email *',
      emailPlaceholder: 'correo@ejemplo.com',
      subjectLabel: 'Asunto *',
      subjectPlaceholder: 'Ej. Cotización remolque cama baja / refacciones',
      messageLabel: 'Mensaje *',
      messagePlaceholder: 'Describe el remolque, medidas o refacciones que necesitas...',
      submitBtn: 'Enviar Mensaje',
      errorMissing: 'Por favor completa todos los campos antes de enviar tu solicitud.',
      errorInvalidEmail: 'Ingresa un correo electrónico válido.',
      successTitle: 'Solicitud preparada correctamente',
      successBodyPrefix: 'Gracias,',
      successBodySuffix:
        'Elige el canal de envío directo para comunicarte con nuestro equipo de ventas con tu mensaje prellenado:',
      sendWhatsApp: 'Enviar por WhatsApp',
      sendEmail: 'Enviar por Correo',
      editMessage: 'Editar mensaje',
      locationTitle: 'Ubicación',
      openMaps: 'Abrir ruta en Google Maps',
      mapIframeTitle: 'Ubicación de Remax Remolques en Monterrey',
      prefillSubjectPrefix: 'Cotización:',
      prefillMessagePrefix: 'Hola, me gustaría solicitar información y cotización sobre el modelo',
      whatsappDefaultName: 'cliente',
      whatsappSubjectFallback: 'Cotización',
      emailSubjectFallback: 'Solicitud de cotización - Remax Remolques',
    },
    footer: {
      descriptionSuffix: 'Modelos de línea y diseños personalizados en Monterrey, Nuevo León, México.',
      navigationTitle: 'Navegación',
      categoriesTitle: 'Categorías',
      directContactTitle: 'Contacto Directo',
      viewOnMaps: 'Ver ubicación en Google Maps',
      officeLabel: 'Oficina',
      salesLabel: 'Ventas',
      copyrightPrefix: '© Derechos Reservados',
      emblemAlt: 'Emblema Remax Remolques',
    },
    lightbox: {
      closeLabel: 'Cerrar galería',
      prevLabel: 'Imagen anterior',
      nextLabel: 'Imagen siguiente',
    },
    floating: {
      backToTop: 'Volver arriba',
      whatsappAria: 'Enviar mensaje por WhatsApp a Remax Remolques',
    },
    notFound: {
      pageTitle: 'Página no encontrada | Remax Remolques',
      title: 'Página no encontrada',
      description:
        'La ruta que intentas visitar no existe. Regresa al inicio o consulta nuestro catálogo de remolques.',
      goHome: 'Ir al inicio',
      viewCatalog: 'Ver catálogo',
    },
  },
  en: {
    modal: {
      badge: 'Remax Remolques & Trailers',
      title: 'Choose your language',
      subtitle: 'Select the language you want to use across the entire website.',
      spanishTitle: 'Español',
      spanishDesc: 'Ver todo el catálogo, especificaciones y contacto en español.',
      englishTitle: 'English',
      englishDesc: 'View the entire catalog, specifications, and contact in English.',
      note: 'You can switch languages at any time from the top navigation bar.',
    },
    nav: {
      followUs: 'Follow us',
      officeLabel: 'Office',
      brandSubtitle: 'Monterrey, N.L. · Export-Grade Quality',
      home: 'Home',
      about: 'About Us',
      trailers: 'Trailers',
      parts: 'Spare Parts',
      contact: 'Contact',
      manufacturingLines: 'Manufacturing Lines',
      manufacturingSub: '8 trailer categories: standard models & custom builds',
      viewCatalog: 'View catalog',
      photosAvailable: 'photos available',
      fullCatalog: 'Full Catalog',
      trailerCategories: 'Trailer Categories',
      partsAndSupplies: 'Spare Parts & Supplies',
      quoteWhatsApp: 'Quote via WhatsApp',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      languageLabel: 'Language',
    },
    home: {
      pageTitle: 'Remax Remolques | Trailer Manufacturing & Repair in Monterrey',
      exploreTrailers: 'Explore Trailers',
      requestQuote: 'Request a Quote',
      prevSlide: 'Previous slide',
      nextSlide: 'Next slide',
      viewSlide: 'View slide',
      pillars: {
        standardTitle: 'Standard Models',
        standardDesc: '8 trailer lines built for cargo, machinery, powersports, livestock, and commerce.',
        customTitle: 'Custom Designs',
        customDesc: 'Custom manufacturing of trailers and truck bodies built to your exact dimensions.',
        partsTitle: 'Repairs & Spare Parts',
        partsDesc: 'Custom-built axles, suspensions, wheels, tires, hitches, and hardware.',
        exportTitle: 'Export Quality',
        exportDesc: 'NATDA member with compatibility across leading industrial and ATV brands.',
      },
      aboutEyebrow: 'About Us · Monterrey, N.L.',
      aboutBullets: [
        'Manufacturing and sales of trailers and truck bodies',
        'In-house standard models and custom-built designs',
        'Repair services, structural modifications, and spare parts',
      ],
      learnMore: 'Learn more about Remax',
      viewParts: 'View Spare Parts & Supplies',
      linesEyebrow: 'Manufacturing Lines',
      categoriesTitle: 'Trailer Categories',
      viewAllModels: 'View all models',
      plantUnitsEyebrow: 'Built in Our Monterrey Plant',
      featuredTitle: 'Featured Models',
      goToFullCatalog: 'Go to full catalog',
      partsEyebrow: 'Supply & Parts · Monterrey',
      partsTitle: 'Spare Parts & Supplies',
      partsDesc:
        'In addition to complete trailers, we supply components for maintenance, repair, and fabrication: custom-built axles (4, 5, 6, and 8 lug, with or without brakes), single and tandem suspensions, heavy-duty couplers, 8" to 16" rims, and heavy-duty trailer tires.',
      viewPartsCatalog: 'View spare parts catalog',
      checkStock: 'Check availability',
      industryEyebrow: 'Industry & Compatibility',
      factoryAttentionEyebrow: 'Direct Factory Support',
      ctaSubtextPrefix: 'Visit us at',
      ctaSubtextSuffix:
        'or reach out by WhatsApp or phone to quote a standard trailer or custom build.',
      requestYourQuote: 'Request your quote',
    },
    cards: {
      photosSuffix: 'photos',
      exploreCategory: 'Explore category',
      viewSpecsGallery: 'View specs & gallery',
    },
    about: {
      pageTitle: 'About Us | Remax Remolques',
      eyebrow: 'Monterrey Manufacturer',
      title: 'About Us',
      capability1Title: 'Standard Models',
      capability1Desc:
        'Lowboy flatbed, ATV/RZR powersports, car-hauler, generator & nurse tank, livestock, enclosed dry van, food trucks, and specialty builds.',
      capability2Title: 'Custom Designs',
      capability2Desc:
        'We build to the exact dimensions, axle ratings, and equipment your operation requires.',
      capability3Title: 'Repairs & Spare Parts',
      capability3Desc:
        'Repair services, structural modifications, and direct sales of axles, suspensions, wheels, and accessories.',
      capability4Title: 'Export-Grade Quality',
      capability4Desc:
        'NATDA (North American Trailer Dealers Association) member building to demanding work standards.',
      plantTitle: 'Plant & Customer Service',
      officeLabel: 'Office',
      salesLabel: 'Sales',
      contactNow: 'Contact us now',
    },
    catalog: {
      pageTitle: 'Trailer Catalog | Remax Remolques',
      pageDesc:
        'Browse all Remax Remolques manufacturing lines: lowboy, ATV/RZR, car-hauler, generator nurse tank, livestock, dry van, food truck, and specialty trailers.',
      eyebrow: 'Standard Models & Custom Designs',
      title: 'Trailer Catalog',
      subtitle:
        'Select a category or search for the trailer you need. Every model can be built to custom specifications.',
      allFilter: 'All',
      searchPlaceholder: 'Search model or application...',
      searchAria: 'Search trailers',
      emptyTitle: 'No models matched your filter',
      emptySubtitle:
        'Try clearing your search or contact us if you need a custom-engineered trailer.',
      resetFilters: 'Reset filters',
      quoteCustom: 'Quote custom design',
      exploreByCategory: 'Browse by Category & Gallery',
    },
    categoryPage: {
      notFoundTitle: 'Category not found',
      notFoundDesc:
        'The requested category does not exist. Explore our 8 available trailer lines.',
      backToCatalog: 'Back to catalog',
      eyebrow: 'Product Line',
      descAndApps: 'Overview & Applications',
      frequentApps: 'Common applications',
      quoteBtnPrefix: 'Quote',
      contactFormBtn: 'Contact form',
      referenceSpecs: 'Reference Specifications',
      modelsInCategory: 'Models in this category',
      plantGalleryEyebrow: 'Real Factory Gallery',
      photosOfPrefix: 'Photos of',
      clickToExpand: 'Click any image to enlarge',
      otherCategories: 'Other Categories',
      whatsappPrefillPrefix: 'Hello Remax Remolques, I would like a quote for a',
    },
    productDetail: {
      notFoundTitle: 'Model not found',
      notFoundDesc:
        'The requested trailer model could not be found. Browse our full catalog.',
      goToCatalog: 'Go to catalog',
      expandGallery: 'Expand gallery',
      techSpecsTitle: 'Technical Specifications',
      quoteWhatsApp: 'Quote on WhatsApp',
      requestQuote: 'Request a quote',
      preferPhone: 'Prefer to speak by phone?',
      otherModelsIn: 'Other models in',
      whatsappPrefillPrefix: 'Hello Remax Remolques, I am requesting a quote for the model:',
    },
    spareParts: {
      pageTitle: 'Spare Parts & Supplies | Remax Remolques',
      pageDesc:
        'Custom-built axles, suspensions, wheels, load tires, hitches, and trailer accessories in Monterrey.',
      eyebrow: 'Supply & Parts · Everything for your trailer',
      title: 'Spare Parts & Supplies',
      subtitle:
        'Custom-manufactured axles to your required dimensions, single and tandem suspensions, couplers, rims, load tires, and hardware available in Monterrey.',
      quoteLineBtn: 'Quote this line',
      whatsappPrefillPrefix: 'Hello Remax Remolques, I need information about spare parts:',
      showroomEyebrow: 'Counter Sales & Workshop',
      showroomTitle: 'Need a custom-built axle or installation service?',
      showroomDescPrefix: 'We serve you directly at',
      showroomDescSuffix:
        'You can also send us your trailer measurements or a photo of the part via WhatsApp for immediate assistance.',
      contactFormBtn: 'Contact form',
    },
    contact: {
      pageTitle: 'Contact | Remax Remolques',
      eyebrow: 'Service in Monterrey, N.L.',
      title: 'Contact Us',
      subtitle:
        'Request a quote for standard trailers, custom builds, repairs, or spare parts.',
      officeCard: 'Office',
      salesCard: 'Sales',
      whatsappCard: 'Direct WhatsApp',
      emailCard: 'Email Address',
      formTitle: 'Contact form',
      formSubtitle:
        'Send us your inquiry or required dimensions and load capacity. You can dispatch it directly via WhatsApp or email.',
      nameLabel: 'Name *',
      namePlaceholder: 'Your full name',
      emailLabel: 'Email *',
      emailPlaceholder: 'you@example.com',
      subjectLabel: 'Subject *',
      subjectPlaceholder: 'E.g. Lowboy trailer quote / spare parts',
      messageLabel: 'Message *',
      messagePlaceholder: 'Describe the trailer, dimensions, or spare parts you need...',
      submitBtn: 'Send Message',
      errorMissing: 'Please complete all fields before submitting your request.',
      errorInvalidEmail: 'Please enter a valid email address.',
      successTitle: 'Inquiry ready to send',
      successBodyPrefix: 'Thank you,',
      successBodySuffix:
        'Choose your preferred direct channel to send your pre-filled message to our sales team:',
      sendWhatsApp: 'Send via WhatsApp',
      sendEmail: 'Send via Email',
      editMessage: 'Edit message',
      locationTitle: 'Location',
      openMaps: 'Open route in Google Maps',
      mapIframeTitle: 'Remax Remolques Location in Monterrey',
      prefillSubjectPrefix: 'Quote:',
      prefillMessagePrefix: 'Hello, I would like information and a quote for the model',
      whatsappDefaultName: 'customer',
      whatsappSubjectFallback: 'Quote',
      emailSubjectFallback: 'Quote Request - Remax Remolques',
    },
    footer: {
      descriptionSuffix:
        'Standard models and custom-built designs in Monterrey, Nuevo León, Mexico.',
      navigationTitle: 'Navigation',
      categoriesTitle: 'Categories',
      directContactTitle: 'Direct Contact',
      viewOnMaps: 'View location on Google Maps',
      officeLabel: 'Office',
      salesLabel: 'Sales',
      copyrightPrefix: '© All Rights Reserved',
      emblemAlt: 'Remax Remolques Emblem',
    },
    lightbox: {
      closeLabel: 'Close gallery',
      prevLabel: 'Previous image',
      nextLabel: 'Next image',
    },
    floating: {
      backToTop: 'Back to top',
      whatsappAria: 'Send a WhatsApp message to Remax Remolques',
    },
    notFound: {
      pageTitle: 'Page not found | Remax Remolques',
      title: 'Page not found',
      description:
        'The page you are trying to visit does not exist. Return home or browse our trailer catalog.',
      goHome: 'Go home',
      viewCatalog: 'View catalog',
    },
  },
};
