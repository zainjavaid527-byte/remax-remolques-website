import { GalleryPhoto, Language, TrailerCategory } from '../types';

function makeGallery(
  prefix: string,
  count: number,
  label: string,
  lang: Language
): GalleryPhoto[] {
  const photoWord = lang === 'es' ? 'Fotografía' : 'Photo';
  return Array.from({ length: count }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return {
      id: `${prefix}-${num}`,
      src: `/assets/gallery/${prefix}-${num}.jpg`,
      alt: `${label} - ${photoWord} ${idx + 1}`,
      caption: `${label} (${idx + 1}/${count})`,
    };
  });
}

export function getTrailerCategories(lang: Language): TrailerCategory[] {
  const es = lang === 'es';
  return [
    {
      slug: 'cama-baja',
      name: es ? 'Remolque Cama Baja' : 'Lowboy Flatbed Trailer',
      shortName: es ? 'Cama Baja' : 'Lowboy',
      tagline: es
        ? 'Plataformas utilitarias, doble eje y equipo para maquinaria pesada'
        : 'Utility platforms, tandem-axle units, and heavy-equipment haulers',
      description: es
        ? 'Diseñados para carga general, equipo de construcción y maquinaria ligera o pesada. Disponibles en versiones de un eje y doble eje con piso antiderrapante y rampas reforzadas.'
        : 'Built for general cargo, construction equipment, and light or heavy machinery. Available in single-axle and tandem-axle configurations with diamond-plate decking and reinforced ramps.',
      bannerImage: '/assets/banners/banner-doble-eje.jpg',
      showcaseImage: '/assets/products/categoria-cama-baja.png',
      applications: es
        ? [
            'Traslado de maquinaria y minicargadores',
            'Carga utilitaria industrial y comercial',
            'Configuraciones de 1 o 2 ejes con rampas abatibles',
          ]
        : [
            'Machinery and skid-steer loader transport',
            'Industrial and commercial utility hauling',
            'Single or tandem axle configurations with fold-down ramps',
          ],
      featuredSpecs: es
        ? [
            { label: 'Configuración de ejes', value: 'Sencillo o Doble Eje (Tándem)' },
            { label: 'Capacidad de referencia', value: 'Hasta 6,000 kg en línea maquinaria' },
            { label: 'Sistema de carga', value: 'Rampas traseras reforzadas / Rampa de malla' },
            { label: 'Fabricación', value: 'Modelos de línea y a la medida' },
          ]
        : [
            { label: 'Axle configuration', value: 'Single or Tandem Axle' },
            { label: 'Reference capacity', value: 'Up to 6,000 kg in machinery line' },
            { label: 'Loading system', value: 'Reinforced rear ramps / Mesh gate ramp' },
            { label: 'Manufacturing', value: 'Standard and custom-built models' },
          ],
      gallery: [
        {
          id: 'cb-maq',
          src: '/assets/products/remolque-destacado-03.jpg',
          alt: es
            ? 'Remolque para maquinaria capacidad 6,000 kg'
            : 'Machinery trailer 6,000 kg capacity',
          caption: es
            ? 'Remolque para Maquinaria — Capacidad 6,000 kg'
            : 'Machinery Trailer — 6,000 kg Capacity',
        },
        {
          id: 'cb-prod-maq',
          src: '/assets/products/producto-maquinaria.jpg',
          alt: es
            ? 'Remolque cama baja para maquinaria pesada'
            : 'Lowboy flatbed trailer for heavy machinery',
          caption: es
            ? 'Línea Cama Baja para maquinaria'
            : 'Lowboy Line for heavy machinery',
        },
        ...makeGallery('doble-eje', 12, es ? 'Remolque Doble Eje' : 'Tandem-Axle Trailer', lang),
      ],
    },
    {
      slug: 'recreativo-atv',
      name: es ? 'Remolque Recreativo ATV' : 'ATV / Powersports Trailer',
      shortName: es ? 'Recreativo ATV / RZR' : 'ATV / RZR',
      tagline: es
        ? 'Para RZR, UTV, cuatrimotos y motocicletas todo terreno'
        : 'Built for RZR, UTVs, ATVs, and off-road motorcycles',
      description: es
        ? 'Remolques especializados para aventura y deportes motorizados: plataformas abiertas, redilas de malla, doble eje para RZR 4 plazas + cuatrimoto y unidades para motocross.'
        : 'Specialized trailers for powersports and off-road adventures: open decks, mesh rails, tandem-axle units for 4-seat RZR + ATV, and motocross haulers.',
      bannerImage: '/assets/banners/banner-cuatrimoto.jpg',
      showcaseImage: '/assets/products/categoria-recreativo-atv.png',
      applications: es
        ? [
            'Side-by-side RZR (2 y 4 plazas), Can-Am y Polaris',
            'Cuatrimotos ATV individuales o múltiples',
            'Motocicletas de ruta y motocross',
          ]
        : [
            '2-seat & 4-seat RZR side-by-sides, Can-Am, and Polaris',
            'Single or multi-unit ATV transport',
            'Street and motocross motorcycles',
          ],
      featuredSpecs: es
        ? [
            { label: 'Compatibilidad', value: 'RZR, Can-Am, Polaris, CFMOTO, Honda' },
            { label: 'Opciones de eje', value: '1 o 2 ejes según número de vehículos' },
            { label: 'Equipamiento', value: 'Rampas integradas y soporte para refacción' },
            { label: 'Uso', value: 'Recreativo, off-road y expedición' },
          ]
        : [
            { label: 'Compatibility', value: 'RZR, Can-Am, Polaris, CFMOTO, Honda' },
            { label: 'Axle options', value: '1 or 2 axles depending on vehicle count' },
            { label: 'Equipment', value: 'Integrated ramps and spare tire mount' },
            { label: 'Use', value: 'Recreational, off-road, and expedition' },
          ],
      gallery: [
        {
          id: 'atv-rzr4p',
          src: '/assets/products/remolque-destacado-09.jpg',
          alt: es ? 'Remolque RZR 4P + Cuatrimoto' : '4-Seat RZR + ATV Trailer',
          caption: es ? 'Remolque RZR 4P + Cuatrimoto' : '4-Seat RZR + ATV Trailer',
        },
        {
          id: 'atv-cuatri02',
          src: '/assets/products/producto-cuatrimoto-02.jpg',
          alt: es ? 'Remolque para cuatrimoto y ATV' : 'ATV & Quad Trailer',
          caption: es ? 'Remolque Recreativo para Cuatrimoto' : 'Recreational ATV Trailer',
        },
        ...makeGallery('rzr', 7, es ? 'Remolque RZR' : 'RZR Trailer', lang),
        ...makeGallery(
          'cuatrimoto',
          16,
          es ? 'Remolque para Cuatrimoto' : 'ATV Quad Trailer',
          lang
        ),
        ...makeGallery('motocross', 4, es ? 'Remolque Motocross' : 'Motocross Trailer', lang),
      ],
    },
    {
      slug: 'car-hauler',
      name: es ? 'Remolque Car-Hauler' : 'Car-Hauler Trailer',
      shortName: 'Car-Hauler',
      tagline: es
        ? 'Plataformas automotrices y Tow Dolly para traslado vehicular'
        : 'Automotive flatbed decks and Tow Dollies for vehicle transport',
      description: es
        ? 'Plataformas diseñadas para transporte seguro de automóviles deportivos, sedanes y camionetas, incluyendo modelos de plataforma completa con rampas y arrastre tipo Tow Dolly.'
        : 'Platforms engineered for safe transport of sports cars, sedans, and pickups, including full-deck car haulers with loading ramps and compact Tow Dollies.',
      bannerImage: '/assets/banners/hero-workshop-trailer.jpg',
      showcaseImage: '/assets/products/categoria-car-hauler.png',
      applications: es
        ? [
            'Traslado de vehículos compactos, deportivos y pickups',
            'Auxilio vial y flotillas automotrices',
            'Plataforma completa o Tow Dolly de un eje',
          ]
        : [
            'Compact, sports car, and pickup transport',
            'Roadside assistance and automotive fleets',
            'Full flatbed deck or single-axle Tow Dolly',
          ],
      featuredSpecs: es
        ? [
            { label: 'Superficie', value: 'Lámina antiderrapante de acero' },
            { label: 'Modalidades', value: 'Car-Hauler Doble Eje / Tow Dolly' },
            { label: 'Frenado y seguridad', value: 'Cadenas de seguridad, gato mecánico y rampas' },
            { label: 'Configuración', value: 'Rampas traseras o corredizas' },
          ]
        : [
            { label: 'Deck surface', value: 'Steel diamond-plate decking' },
            { label: 'Configurations', value: 'Tandem Car-Hauler / Tow Dolly' },
            { label: 'Safety hardware', value: 'Safety chains, jack stand, and ramps' },
            { label: 'Loading', value: 'Rear or slide-in loading ramps' },
          ],
      gallery: [
        {
          id: 'ch-1',
          src: '/assets/products/producto-car-hauler.jpg',
          alt: es
            ? 'Remolque Car-Hauler rojo con rampas traseras'
            : 'Red Car-Hauler trailer with rear ramps',
          caption: es
            ? 'Car-Hauler Doble Eje con piso antiderrapante'
            : 'Tandem Car-Hauler with diamond-plate floor',
        },
        {
          id: 'ch-2',
          src: '/assets/products/producto-autos.jpg',
          alt: es ? 'Remolque plataforma para autos' : 'Automotive flatbed trailer',
          caption: es
            ? 'Plataforma automotriz con caja de herramientas frontal'
            : 'Automotive deck with front tool storage box',
        },
        {
          id: 'ch-3',
          src: '/assets/products/remolque-destacado-08.jpg',
          alt: es
            ? 'Remolque Tow Dolly para arrastre de autos'
            : 'Tow Dolly for front-wheel vehicle towing',
          caption: es
            ? 'Tow Dolly para arrastre frontal de vehículos'
            : 'Compact Tow Dolly for front-wheel vehicle towing',
        },
      ],
    },
    {
      slug: 'generador-nodrisa',
      name: es ? 'Remolque Generador Nodriza' : 'Generator & Nurse Tank Trailer',
      shortName: es ? 'Generador y Nodriza' : 'Generator & Tank',
      tagline: es
        ? 'Chasis para plantas de luz y remolques con tanque nodriza'
        : 'Chassis for power generators and nurse tank trailers',
      description: es
        ? 'Estructuras fabricadas a la medida para montaje de generadores eléctricos industriales, compresores, torres de iluminación y tanques nodriza de hasta 2,850 litros.'
        : 'Custom-built chassis structures engineered for industrial electric generators, air compressors, light towers, and nurse tanks up to 2,850 liters.',
      bannerImage: '/assets/banners/banner-refacciones.jpg',
      showcaseImage: '/assets/products/categoria-generador-nodrisa.png',
      applications: es
        ? [
            'Montaje de plantas de emergencia y generadores eléctricos',
            'Remolques nodriza para agua o líquidos (2,850 Lts)',
            'Equipos industriales móviles en obra y campo',
          ]
        : [
            'Mounting backup power plants and electric generators',
            'Nurse tank trailers for water or liquids (2,850 L)',
            'Mobile industrial machinery on job sites and farms',
          ],
      featuredSpecs: es
        ? [
            { label: 'Capacidad nodriza', value: 'Ejemplo de línea: 2,850 litros' },
            { label: 'Chasis', value: 'Estructura reforzada con gato estabilizador' },
            { label: 'Tren de rodaje', value: 'Ejes sencillos o tándem según peso del equipo' },
            { label: 'Personalización', value: 'Barrenación y soportes a medida del generador' },
          ]
        : [
            { label: 'Tank capacity', value: 'Line example: 2,850 liters' },
            { label: 'Chassis', value: 'Reinforced frame with stabilizer jack' },
            { label: 'Running gear', value: 'Single or tandem axles based on equipment weight' },
            { label: 'Customization', value: 'Custom mounting holes and brackets for generator' },
          ],
      gallery: [
        {
          id: 'gn-1',
          src: '/assets/products/remolque-destacado-04.jpg',
          alt: es ? 'Remolque con tanque nodriza 2,850 litros' : '2,850-liter nurse tank trailer',
          caption: es
            ? 'Remolque con Tanque Nodriza 2,850 Lts'
            : 'Trailer with 2,850 L Nurse Tank',
        },
        {
          id: 'gn-2',
          src: '/assets/products/producto-plantas-generadores.jpg',
          alt: es ? 'Remolque chasis para planta generadora' : 'Generator chassis trailer',
          caption: es
            ? 'Chasis doble eje para plantas de luz y generadores'
            : 'Tandem-axle chassis for power plants and generators',
        },
      ],
    },
    {
      slug: 'ganadero',
      name: es ? 'Remolque Ganadero' : 'Livestock Trailer',
      shortName: es ? 'Ganadero' : 'Livestock',
      tagline: es
        ? 'Remolques para traslado de caballos y ganado en ruta o rancho'
        : 'Trailers built for hauling horses and cattle on highway or ranch',
      description: es
        ? 'Carrocerías ventiladas de acero estructural con frente aerodinámico redondeado, refuerzos perimetrales y puertas traseras seguras para ganado bovino, equino y caprino.'
        : 'Ventilated structural-steel stock bodies featuring an aerodynamic rounded nose, perimeter bracing, and secure rear gates for cattle, horses, and livestock.',
      bannerImage: '/assets/banners/banner-ganadero.jpg',
      showcaseImage: '/assets/products/categoria-ganadero.png',
      applications: es
        ? [
            'Transporte de caballos y ganado mayor',
            'Uso agropecuario en rancho y carretera',
            'Configuraciones de 1 o 2 ejes con divisiones opcionales',
          ]
        : [
            'Horse and cattle transportation',
            'Agricultural ranch and highway hauling',
            '1 or 2 axle setups with optional center gates',
          ],
      featuredSpecs: es
        ? [
            { label: 'Estructura', value: 'Tubular y redila metálica ventilada' },
            { label: 'Frente', value: 'Diseño redondeado o recto con lámina calibre pesado' },
            { label: 'Rodado', value: 'Doble eje con cadenas de seguridad y señalización' },
            { label: 'Acabado', value: 'Pintura automotriz industrial en color a elegir' },
          ]
        : [
            { label: 'Structure', value: 'Tubular frame with ventilated steel slats' },
            { label: 'Front nose', value: 'Rounded or straight heavy-gauge sheet nose' },
            { label: 'Running gear', value: 'Tandem axles with safety chains and reflectors' },
            { label: 'Finish', value: 'Industrial automotive paint in custom colors' },
          ],
      gallery: [
        {
          id: 'gan-main',
          src: '/assets/products/remolque-destacado-10.jpg',
          alt: es ? 'Remolque ganadero azul doble eje' : 'Blue tandem-axle livestock trailer',
          caption: es
            ? 'Remolque Ganadero doble eje con frente redondeado'
            : 'Tandem-axle Livestock Trailer with rounded nose',
        },
        ...makeGallery(
          'caballo-ganado',
          8,
          es ? 'Remolque para Caballo y Ganado' : 'Horse & Livestock Trailer',
          lang
        ),
      ],
    },
    {
      slug: 'caja-seca',
      name: es ? 'Remolque Caja Seca' : 'Enclosed Dry Van Trailer',
      shortName: es ? 'Caja Seca' : 'Enclosed Cargo',
      tagline: es
        ? 'Remolques cerrados para carga protegida, logística y exhibición'
        : 'Enclosed trailers for weatherproof cargo, logistics, and display',
      description: es
        ? 'Unidades cerradas fabricadas con paneles exteriores lisos, esquineros de aluminio antiderrapante, llanta de refacción y puertas traseras o laterales abatibles según tu operación.'
        : 'Enclosed cargo units built with smooth exterior panels, diamond-plate aluminum corners, spare tire mount, and rear or fold-up side doors tailored to your workflow.',
      bannerImage: '/assets/banners/hero-custom-designs.jpg',
      showcaseImage: '/assets/products/categoria-caja-seca.png',
      applications: es
        ? [
            'Transporte de mercancía protegida contra intemperie',
            'Logística comercial y talleres móviles',
            'Exhibidores con compuertas laterales abatibles',
          ]
        : [
            'Weather-protected merchandise and equipment transport',
            'Commercial logistics and mobile workshops',
            'Display trailers with fold-up side doors',
          ],
      featuredSpecs: es
        ? [
            { label: 'Exterior', value: 'Lámina lisa blanca o negra con moldura antiderrapante' },
            { label: 'Accesos', value: 'Puerta trasera / compuertas laterales abatibles' },
            { label: 'Equipamiento', value: 'Soporte frontal para llanta de refacción y gato' },
            { label: 'Ejes', value: 'Sencillo o doble eje según volumen y carga' },
          ]
        : [
            { label: 'Exterior', value: 'White or black smooth skin with diamond-plate trim' },
            { label: 'Access', value: 'Rear doors / fold-up side hatches' },
            { label: 'Equipment', value: 'Front spare tire carrier and mechanical jack' },
            { label: 'Axles', value: 'Single or tandem axle based on cargo volume' },
          ],
      gallery: [
        {
          id: 'cs-1',
          src: '/assets/products/producto-caja-seca.jpg',
          alt: es
            ? 'Remolque caja seca blanco con llanta de refacción'
            : 'White enclosed trailer with spare tire',
          caption: es
            ? 'Caja Seca cerrada con molduras en aluminio antiderrapante'
            : 'Enclosed Dry Van with diamond-plate aluminum trim',
        },
        {
          id: 'cs-2',
          src: '/assets/products/remolque-destacado-12.jpg',
          alt: es
            ? 'Remolque caja seca negro con compuertas laterales'
            : 'Black enclosed trailer with fold-up side doors',
          caption: es
            ? 'Caja Seca negra con triple compuerta lateral abatible'
            : 'Black Enclosed Trailer with triple fold-up side doors',
        },
      ],
    },
    {
      slug: 'food-truck',
      name: es ? 'Remolque Food Truck' : 'Food Truck Trailer',
      shortName: 'Food Truck',
      tagline: es
        ? 'Unidades gastronómicas móviles con ventanilla abatible y acabados sanitarios'
        : 'Mobile food concession trailers with awning window and commercial finish',
      description: es
        ? 'Remolques comerciales diseñados para emprender negocios de alimentos y bebidas, equipados con ventanilla de despacho abatible, doble eje y acabado exterior de alto impacto.'
        : 'Commercial concession trailers designed for food and beverage businesses, equipped with a fold-up serving window, tandem axles, and high-visibility exterior finishing.',
      bannerImage: '/assets/banners/hero-custom-designs.jpg',
      showcaseImage: '/assets/products/categoria-food-truck.png',
      applications: es
        ? [
            'Cocinas móviles, cafeterías y food trucks',
            'Puntos de venta itinerantes para eventos y ferias',
            'Unidades comerciales con ventanilla de atención',
          ]
        : [
            'Mobile kitchens, coffee bars, and food trucks',
            'Pop-up sales units for events and fairs',
            'Commercial units with service awning window',
          ],
      featuredSpecs: es
        ? [
            { label: 'Atención al cliente', value: 'Ventana lateral abatible con pistones/soportes' },
            { label: 'Acabado exterior', value: 'Panel liso y esquinero de aluminio antiderrapante' },
            { label: 'Rodado', value: 'Doble eje de carga con señalización vial' },
            { label: 'Diseño', value: 'Medidas y distribución interna personalizadas' },
          ]
        : [
            { label: 'Service window', value: 'Fold-up awning side window with sliding glass' },
            { label: 'Exterior finish', value: 'Smooth skin and diamond-plate aluminum corners' },
            { label: 'Running gear', value: 'Tandem load axles with road lighting' },
            { label: 'Design', value: 'Custom dimensions and interior layout' },
          ],
      gallery: [
        {
          id: 'ft-1',
          src: '/assets/products/remolque-destacado-11.jpg',
          alt: es
            ? 'Remolque Food Truck rojo con ventana abatible'
            : 'Red Food Truck trailer with awning window',
          caption: es
            ? 'Food Truck doble eje con ventana de despacho abatible'
            : 'Tandem-axle Food Truck with fold-up serving window',
        },
        {
          id: 'ft-2',
          src: '/assets/products/categoria-food-truck.png',
          alt: es ? 'Modelos de Remolque Food Truck Remax' : 'Remax Food Truck Trailer Models',
          caption: es
            ? 'Línea Food Truck en acabado blanco y rojo'
            : 'Food Truck Line in white and red finishes',
        },
      ],
    },
    {
      slug: 'especiales',
      name: es ? 'Remolques Especiales' : 'Specialty & Custom Trailers',
      shortName: es ? 'Especiales' : 'Specialty',
      tagline: es
        ? 'Ahumadores, reciclados, jaulas y carrocerías diseñadas a la medida'
        : 'BBQ smokers, recycling mesh cages, utility cages, and custom builds',
      description: es
        ? 'Fabricación especial sobre proyecto: remolques ahumadores para parrilla y catering, unidades de malla expandida para reciclados, jaulitas utilitarias y proyectos industriales únicos.'
        : 'Project-based custom manufacturing: BBQ smoker trailers for catering, expanded-metal recycling trailers, enclosed utility cages, and one-off industrial builds.',
      bannerImage: '/assets/banners/banner-ahumador.jpg',
      showcaseImage: '/assets/products/categoria-especiales.png',
      applications: es
        ? [
            'Remolques ahumadores y asadores móviles',
            'Remolques tipo jaula y recolección de reciclados',
            'Proyectos especiales y carrocerías sobre diseño',
          ]
        : [
            'Mobile BBQ smokers and grill trailers',
            'Mesh cage and recycling collection trailers',
            'Specialty projects and custom truck bodies',
          ],
      featuredSpecs: es
        ? [
            { label: 'Ingeniería', value: 'Diseños propios y fabricación personalizada' },
            { label: 'Líneas destacadas', value: 'Ahumador, Reciclados, Tipo Jaulita' },
            { label: 'Materiales', value: 'Malla expandida, acero estructural y placa' },
            { label: 'Servicio adicional', value: 'Modificaciones y reparaciones de carrocería' },
          ]
        : [
            { label: 'Engineering', value: 'In-house designs and custom manufacturing' },
            { label: 'Featured lines', value: 'BBQ Smoker, Recycling, Mini Mesh Cage' },
            { label: 'Materials', value: 'Expanded metal, structural steel, and plate' },
            { label: 'Additional service', value: 'Body modifications and structural repairs' },
          ],
      gallery: [
        {
          id: 'esp-rec',
          src: '/assets/products/remolque-destacado-01.jpg',
          alt: es
            ? 'Remolque para reciclados en malla expandida doble eje'
            : 'Tandem-axle expanded-metal recycling trailer',
          caption: es
            ? 'Remolque Reciclados — Malla expandida doble eje'
            : 'Recycling Trailer — Tandem-axle expanded mesh',
        },
        {
          id: 'esp-jau',
          src: '/assets/products/remolque-destacado-02.jpg',
          alt: es ? 'Remolque tipo jaulita rojo' : 'Red mini mesh cage trailer',
          caption: es
            ? 'Remolque Tipo Jaulita — Estructura cerrada en malla'
            : 'Mini Cage Trailer — Enclosed steel mesh frame',
        },
        ...makeGallery('ahumador', 8, es ? 'Remolque Ahumador' : 'BBQ Smoker Trailer', lang),
      ],
    },
  ];
}

export function getCategoryBySlug(slug: string, lang: Language): TrailerCategory | undefined {
  return getTrailerCategories(lang).find((cat) => cat.slug === slug);
}
