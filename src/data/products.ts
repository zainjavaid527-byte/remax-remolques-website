import { GalleryPhoto, Language, TrailerProduct } from '../types';

function photosFromGallery(
  prefix: string,
  count: number,
  label: string,
  lang: Language
): GalleryPhoto[] {
  const viewWord = lang === 'es' ? 'Vista' : 'View';
  return Array.from({ length: count }, (_, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    return {
      id: `${prefix}-${num}`,
      src: `/assets/gallery/${prefix}-${num}.jpg`,
      alt: `${label} - ${viewWord} ${idx + 1}`,
      caption: `${label} (${idx + 1}/${count})`,
    };
  });
}

export function getTrailerProducts(lang: Language): TrailerProduct[] {
  const es = lang === 'es';
  return [
    {
      slug: 'remolque-maquinaria-6000kg',
      name: es ? 'Remolque para Maquinaria 6,000 kg' : 'Machinery Trailer 6,000 kg',
      categorySlug: 'cama-baja',
      categoryName: es ? 'Remolque Cama Baja' : 'Lowboy Flatbed Trailer',
      summary: es
        ? 'Plataforma reforzada doble eje con rampas traseras de carga pesada.'
        : 'Heavy-duty tandem-axle flatbed with reinforced rear loading ramps.',
      description: es
        ? 'Fabricado para el traslado de maquinaria de construcción y equipo industrial con capacidad de hasta 6,000 kg. Incluye piso en placa antiderrapante, barandales laterales de amarre y doble rampa trasera reforzada.'
        : 'Engineered for transporting construction machinery and industrial equipment with up to 6,000 kg load capacity. Features diamond-plate steel flooring, tie-down side rails, and dual heavy-duty rear ramps.',
      image: '/assets/products/remolque-destacado-03.jpg',
      gallery: [
        {
          id: 'maq-main',
          src: '/assets/products/remolque-destacado-03.jpg',
          alt: es ? 'Remolque para Maquinaria 6,000 kg' : 'Machinery Trailer 6,000 kg',
          caption: es
            ? 'Vista trasera con rampas reforzadas y piso antiderrapante'
            : 'Rear view with heavy-duty ramps and diamond-plate deck',
        },
        {
          id: 'maq-poster',
          src: '/assets/products/producto-maquinaria.jpg',
          alt: es ? 'Remolque cama baja para maquinaria' : 'Lowboy machinery trailer',
          caption: es ? 'Modelo cama baja para maquinaria pesada' : 'Lowboy model for heavy equipment',
        },
        ...photosFromGallery('doble-eje', 6, es ? 'Remolque Doble Eje' : 'Tandem-Axle Trailer', lang),
      ],
      specs: es
        ? [
            { label: 'Capacidad de carga', value: '6,000 kg' },
            { label: 'Configuración', value: 'Doble eje (Tándem)' },
            { label: 'Plataforma', value: 'Lámina antiderrapante con barandal lateral' },
            { label: 'Acceso', value: 'Dobles rampas traseras reforzadas' },
          ]
        : [
            { label: 'Load capacity', value: '6,000 kg' },
            { label: 'Configuration', value: 'Tandem Axle (Dual Axle)' },
            { label: 'Deck', value: 'Diamond-plate steel with side tie-down rail' },
            { label: 'Access', value: 'Dual reinforced rear loading ramps' },
          ],
      highlights: es
        ? [
            'Ideal para minicargadores, excavadoras compactas y maquinaria',
            'Reflejantes de seguridad y luces traseras integradas',
            'Fabricación con opciones de freno y suspensión a la medida',
          ]
        : [
            'Ideal for skid steers, mini excavators, and heavy equipment',
            'Integrated safety reflectors and rear DOT-style lighting',
            'Built with custom brake and suspension options',
          ],
    },
    {
      slug: 'remolque-doble-eje',
      name: es ? 'Remolque Doble Eje Utilitario' : 'Tandem-Axle Utility Trailer',
      categorySlug: 'cama-baja',
      categoryName: es ? 'Remolque Cama Baja' : 'Lowboy Flatbed Trailer',
      summary: es
        ? 'Unidad multipropósito tándem para carga pesada, materiales y equipo.'
        : 'Multi-purpose tandem-axle unit for heavy cargo, materials, and equipment.',
      description: es
        ? 'Remolque utilitario de doble eje diseñado para ofrecer estabilidad en carretera y capacidad superior de carga. Disponible en distintas longitudes, anchos y alturas de barandal.'
        : 'Tandem-axle utility trailer designed for highway stability and higher payload capacity. Available in multiple lengths, widths, and side-rail heights.',
      image: '/assets/banners/banner-doble-eje.jpg',
      gallery: photosFromGallery(
        'doble-eje',
        12,
        es ? 'Remolque Doble Eje' : 'Tandem-Axle Trailer',
        lang
      ),
      specs: es
        ? [
            { label: 'Ejes', value: 'Doble eje tándem (con o sin freno)' },
            { label: 'Suspensión', value: 'Muelles con perchas y balancín' },
            { label: 'Seguridad', value: 'Cadenas de seguridad y gato mecánico' },
            { label: 'Personalización', value: 'Medidas y rampa trasera a requerimiento' },
          ]
        : [
            { label: 'Axles', value: 'Tandem axles (with or without brakes)' },
            { label: 'Suspension', value: 'Leaf springs with hangers and equalizer' },
            { label: 'Safety', value: 'Safety chains and mechanical jack stand' },
            { label: 'Customization', value: 'Custom dimensions and rear ramp on request' },
          ],
      highlights: es
        ? [
            'Chasis fabricado con acero estructural de alta resistencia',
            'Compatible con refacciones estándar Remax de 4, 5, 6 u 8 birlos',
            'Pintura automotriz y acabados industriales',
          ]
        : [
            'High-strength structural steel frame construction',
            'Compatible with Remax standard 4, 5, 6, or 8-lug spare parts',
            'Automotive-grade paint and industrial finish',
          ],
    },
    {
      slug: 'remolque-rzr-4p-cuatrimoto',
      name: es ? 'Remolque RZR 4P + Cuatrimoto' : '4-Seat RZR + ATV Trailer',
      categorySlug: 'recreativo-atv',
      categoryName: es ? 'Remolque Recreativo ATV' : 'ATV / Powersports Trailer',
      summary: es
        ? 'Plataforma doble eje con capacidad combinada para RZR 4 plazas y ATV.'
        : 'Tandem-axle platform sized for a 4-seat RZR plus an ATV.',
      description: es
        ? 'Diseñado para entusiastas del off-road que requieren transportar un RZR de 4 plazas junto con una cuatrimoto. Incluye soporte lateral para llanta de refacción, rampa trasera y barandal tubular.'
        : 'Built for off-road enthusiasts hauling a 4-seat RZR alongside an ATV. Includes a side-mounted spare tire carrier, rear mesh ramp, and tubular side rails.',
      image: '/assets/products/remolque-destacado-09.jpg',
      gallery: [
        {
          id: 'rzr4p-main',
          src: '/assets/products/remolque-destacado-09.jpg',
          alt: es ? 'Remolque RZR 4P + Cuatrimoto' : '4-Seat RZR + ATV Trailer',
          caption: es
            ? 'Plataforma doble eje RZR 4P + Cuatrimoto'
            : 'Tandem-axle 4-Seat RZR + ATV platform',
        },
        ...photosFromGallery('rzr', 7, es ? 'Remolque RZR' : 'RZR Trailer', lang),
      ],
      specs: es
        ? [
            { label: 'Capacidad combinada', value: 'RZR 4 plazas + Cuatrimoto' },
            { label: 'Ejes', value: 'Doble eje con salpicaderas reforzadas' },
            { label: 'Equipamiento', value: 'Soporte lateral para llanta de refacción y rampa' },
            { label: 'Marcas compatibles', value: 'Polaris RZR, Can-Am Maverick, CFMOTO, Honda' },
          ]
        : [
            { label: 'Combined capacity', value: '4-Seat RZR + ATV' },
            { label: 'Axles', value: 'Tandem axle with heavy-duty fenders' },
            { label: 'Equipment', value: 'Side spare tire mount and rear loading ramp' },
            { label: 'Compatible brands', value: 'Polaris RZR, Can-Am Maverick, CFMOTO, Honda' },
          ],
      highlights: es
        ? [
            'Distribución balanceada de peso sobre ambos ejes',
            'Rampa trasera de malla para carga y descarga cómoda',
            'Tirón con gato mecánico y cadenas de seguridad',
          ]
        : [
            'Balanced weight distribution across both axles',
            'Rear expanded-metal ramp for smooth loading and unloading',
            'Hitch coupler with mechanical jack and safety chains',
          ],
    },
    {
      slug: 'remolque-para-cuatrimoto',
      name: es ? 'Remolque para Cuatrimoto ATV' : 'ATV Quad Trailer',
      categorySlug: 'recreativo-atv',
      categoryName: es ? 'Remolque Recreativo ATV' : 'ATV / Powersports Trailer',
      summary: es
        ? 'Remolques ligeros y resistentes para 1, 2 o más cuatrimotos.'
        : 'Lightweight, rugged trailers for 1, 2, or multiple ATVs.',
      description: es
        ? 'Plataformas compactas y medianas pensadas para trasladar cuatrimotos ATV de forma segura por carretera o terracería, con rampas integradas y puntos de sujeción.'
        : 'Compact and mid-size decks engineered to haul ATVs safely across highways or dirt trails, featuring integrated ramps and tie-down points.',
      image: '/assets/banners/banner-cuatrimoto.jpg',
      gallery: [
        {
          id: 'cuatri-extra',
          src: '/assets/products/producto-cuatrimoto-02.jpg',
          alt: es ? 'Remolque para cuatrimoto' : 'ATV trailer',
          caption: es ? 'Modelo recreativo ATV' : 'Recreational ATV model',
        },
        ...photosFromGallery(
          'cuatrimoto',
          16,
          es ? 'Remolque para Cuatrimoto' : 'ATV Quad Trailer',
          lang
        ),
      ],
      specs: es
        ? [
            { label: 'Configuración', value: '1 eje o doble eje según capacidad' },
            { label: 'Piso', value: 'Lámina antiderrapante o malla' },
            { label: 'Rampas', value: 'Rampa trasera abatible o corrediza' },
            { label: 'Personalización', value: 'Colores y medidas según tu vehículo' },
          ]
        : [
            { label: 'Configuration', value: 'Single or tandem axle depending on capacity' },
            { label: 'Flooring', value: 'Diamond-plate steel or expanded mesh' },
            { label: 'Ramps', value: 'Fold-down or slide-in rear ramp' },
            { label: 'Customization', value: 'Colors and deck size matched to your ATV' },
          ],
      highlights: es
        ? [
            'Fácil maniobrabilidad para vehículos todo terreno',
            'Construcción ligera sin sacrificar rigidez estructural',
            'Galería de 16 configuraciones fabricadas en planta',
          ]
        : [
            'Easy maneuverability for off-road vehicles',
            'Lightweight build without sacrificing structural rigidity',
            'Gallery of 16 custom units built in our Monterrey plant',
          ],
    },
    {
      slug: 'remolque-motocross',
      name: es ? 'Remolque Motocross' : 'Motocross Motorcycle Trailer',
      categorySlug: 'recreativo-atv',
      categoryName: es ? 'Remolque Recreativo ATV' : 'ATV / Powersports Trailer',
      summary: es
        ? 'Rieles y sujeción especializada para motocicletas de pista y enduro.'
        : 'Dedicated wheel rails and tie-downs for dirt, enduro, and track bikes.',
      description: es
        ? 'Remolque abierto con rieles canalizados y tope de rueda delantera para asegurar motocicletas durante el traslado sin dañar suspensiones ni carenados.'
        : 'Open motorcycle trailer with channeled rails and front wheel chocks to secure bikes during transport without stressing forks or fairings.',
      image: '/assets/banners/banner-motocross.jpg',
      gallery: photosFromGallery('motocross', 4, es ? 'Remolque Motocross' : 'Motocross Trailer', lang),
      specs: es
        ? [
            { label: 'Aplicación', value: 'Motocicletas motocross, enduro y pista' },
            { label: 'Sujeción', value: 'Rieles con tope frontal y argollas de amarre' },
            { label: 'Eje', value: 'Eje sencillo de rodaje estable' },
            { label: 'Carga', value: 'Rampa de acceso incluida' },
          ]
        : [
            { label: 'Application', value: 'Motocross, enduro, and track motorcycles' },
            { label: 'Tie-down', value: 'Channeled rails with front wheel stops and D-rings' },
            { label: 'Axle', value: 'Stable single-axle running gear' },
            { label: 'Loading', value: 'Loading ramp included' },
          ],
      highlights: es
        ? [
            'Estructura compacta y fácil de estacionar',
            'Múltiples puntos de anclaje para eslingas',
            'Fabricación directa en Monterrey',
          ]
        : [
            'Compact footprint that is easy to store and park',
            'Multiple anchor points for ratchet straps',
            'Built directly in our Monterrey facility',
          ],
    },
    {
      slug: 'remolque-car-hauler',
      name: es ? 'Remolque Car-Hauler Doble Eje' : 'Tandem-Axle Car-Hauler',
      categorySlug: 'car-hauler',
      categoryName: es ? 'Remolque Car-Hauler' : 'Car-Hauler Trailer',
      summary: es
        ? 'Plataforma automotriz con piso antiderrapante y rampas de bajo ángulo.'
        : 'Automotive flatbed with diamond-plate deck and low-angle ramps.',
      description: es
        ? 'Diseñado para el transporte de automóviles clásicos, deportivos y de uso diario. Cuenta con doble eje, plataforma diamantada y rampas traseras integradas.'
        : 'Built for hauling classic, sports, and everyday passenger vehicles. Equipped with tandem axles, diamond-plate decking, and integrated rear ramps.',
      image: '/assets/products/producto-car-hauler.jpg',
      gallery: [
        {
          id: 'car-1',
          src: '/assets/products/producto-car-hauler.jpg',
          alt: es ? 'Remolque Car-Hauler rojo' : 'Red Car-Hauler trailer',
          caption: es
            ? 'Car-Hauler rojo con cola inclinada y piso antiderrapante'
            : 'Red Car-Hauler with dovetail rear and diamond-plate deck',
        },
        {
          id: 'car-2',
          src: '/assets/products/producto-autos.jpg',
          alt: es ? 'Car-Hauler con caja frontal' : 'Car-Hauler with front tool box',
          caption: es
            ? 'Car-Hauler con caja frontal para herramientas y eslingas'
            : 'Car-Hauler with front toolbox for straps and tools',
        },
      ],
      specs: es
        ? [
            { label: 'Ejes', value: 'Doble eje para carga vehicular' },
            { label: 'Plataforma', value: 'Placa diamantada antiderrapante' },
            { label: 'Extras disponibles', value: 'Caja frontal de herramientas y cola tipo beaver-tail' },
            { label: 'Frenado / Seguridad', value: 'Cadenas, luces reglamentarias y reflejantes' },
          ]
        : [
            { label: 'Axles', value: 'Tandem axles rated for vehicle hauling' },
            { label: 'Deck', value: 'Anti-slip diamond-plate steel flooring' },
            { label: 'Available extras', value: 'Front toolbox and beaver-tail rear slope' },
            { label: 'Brakes & Safety', value: 'Safety chains, road lights, and reflectors' },
          ],
      highlights: es
        ? [
            'Ángulo de subida pensado para autos de perfil bajo',
            'Acabado en pintura automotriz de alta durabilidad',
            'Posibilidad de configurar frenos eléctricos o hidráulicos',
          ]
        : [
            'Approach angle suited for low-clearance sports cars',
            'Durable automotive-grade paint finish',
            'Optional electric or hydraulic braking systems',
          ],
    },
    {
      slug: 'remolque-tow-dolly',
      name: es ? 'Remolque Tow Dolly' : 'Car Tow Dolly',
      categorySlug: 'car-hauler',
      categoryName: es ? 'Remolque Car-Hauler' : 'Car-Hauler Trailer',
      summary: es
        ? 'Carro de arrastre frontal compacto para traslado ágil de vehículos.'
        : 'Compact front-wheel tow dolly for agile vehicle transport.',
      description: es
        ? 'Solución práctica y compacta para remolcar automóviles apoyando el eje delantero sobre plataforma con rampas integradas y salpicaderas envolventes.'
        : 'Practical, space-saving solution to tow cars by supporting the front axle on a steel cradle with integrated ramps and wrap-around fenders.',
      image: '/assets/products/remolque-destacado-08.jpg',
      gallery: [
        {
          id: 'td-1',
          src: '/assets/products/remolque-destacado-08.jpg',
          alt: es ? 'Remolque Tow Dolly' : 'Car Tow Dolly',
          caption: es
            ? 'Tow Dolly con rampas de carga y cadenas de seguridad'
            : 'Tow Dolly with loading ramps and safety chains',
        },
      ],
      specs: es
        ? [
            { label: 'Tipo', value: 'Arrastre frontal de un eje (Tow Dolly)' },
            { label: 'Rampas', value: 'Rampas de acero integradas en cada rueda' },
            { label: 'Tirón', value: 'Barra reforzada con cadenas de seguridad' },
            { label: 'Ventaja', value: 'Compacto para almacenar cuando no se utiliza' },
          ]
        : [
            { label: 'Type', value: 'Single-axle front-wheel Tow Dolly' },
            { label: 'Ramps', value: 'Steel loading ramps integrated on each wheel' },
            { label: 'Tongue', value: 'Reinforced drawbar with safety chains' },
            { label: 'Advantage', value: 'Compact footprint for easy storage' },
          ],
      highlights: es
        ? [
            'Ideal para auxilio vial, talleres y traslados detrás de RV',
            'Construcción robusta en acero negro acabado automotriz',
            'Rines y llantas de carga especiales para remolque',
          ]
        : [
            'Ideal for roadside recovery, auto shops, and RV towing',
            'Heavy-duty black steel construction with automotive finish',
            'Special trailer-rated load rims and tires',
          ],
    },
    {
      slug: 'remolque-tanque-nodriza-2850',
      name: es ? 'Remolque con Tanque Nodriza 2,850 Lts' : '2,850 L Nurse Tank Trailer',
      categorySlug: 'generador-nodrisa',
      categoryName: es ? 'Remolque Generador Nodriza' : 'Generator & Nurse Tank Trailer',
      summary: es
        ? 'Chasis doble eje equipado con tanque nodriza de 2,850 litros.'
        : 'Tandem-axle chassis outfitted with a 2,850-liter nurse tank.',
      description: es
        ? 'Unidad industrial diseñada para el traslado seguro de agua o líquidos en obra, agricultura y servicios. Montado sobre chasis doble eje con cuna reforzada y gato estabilizador.'
        : 'Industrial unit built for safe transport of water or liquids in construction, agriculture, and field service. Mounted on a tandem-axle frame with a reinforced cradle and stabilizer jack.',
      image: '/assets/products/remolque-destacado-04.jpg',
      gallery: [
        {
          id: 'nod-1',
          src: '/assets/products/remolque-destacado-04.jpg',
          alt: es ? 'Remolque con tanque nodriza 2,850 litros' : '2,850 L nurse tank trailer',
          caption: es
            ? 'Remolque con Tanque Nodriza 2,850 Lts'
            : 'Trailer with 2,850 L Nurse Tank',
        },
        {
          id: 'nod-2',
          src: '/assets/products/producto-plantas-generadores.jpg',
          alt: es
            ? 'Chasis para plantas generadoras y equipos'
            : 'Chassis for power generators and equipment',
          caption: es
            ? 'Chasis doble eje para generadores y plantas de luz'
            : 'Tandem-axle chassis for power generators',
        },
      ],
      specs: es
        ? [
            { label: 'Capacidad del tanque', value: '2,850 litros' },
            { label: 'Rodado', value: 'Doble eje con salpicaderas envolventes' },
            { label: 'Soporte', value: 'Gato mecánico frontal y cadenas de seguridad' },
            { label: 'Aplicaciones', value: 'Riego, obra civil, suministro móvil y generadores' },
          ]
        : [
            { label: 'Tank capacity', value: '2,850 liters' },
            { label: 'Running gear', value: 'Tandem axles with heavy-duty fenders' },
            { label: 'Support', value: 'Front mechanical jack and safety chains' },
            { label: 'Applications', value: 'Irrigation, civil works, mobile supply & generators' },
          ],
      highlights: es
        ? [
            'Bastidor diseñado específicamente para el centro de gravedad del tanque',
            'También fabricamos chasis dedicados para plantas de luz y generadores',
            'Ejes fabricados a la medida con opción de freno',
          ]
        : [
            'Frame engineered around the tank center of gravity',
            'We also build dedicated chassis for power plants and generators',
            'Custom-built axles available with or without brakes',
          ],
    },
    {
      slug: 'remolque-para-caballo-y-ganado',
      name: es ? 'Remolque para Caballo y Ganado' : 'Horse & Livestock Trailer',
      categorySlug: 'ganadero',
      categoryName: es ? 'Remolque Ganadero' : 'Livestock Trailer',
      summary: es
        ? 'Redila ganadera ventilada en doble eje para traslado pecuario seguro.'
        : 'Ventilated tandem-axle livestock trailer for safe horse and cattle transport.',
      description: es
        ? 'Remolque ganadero con frente redondeado, estructura tubular reforzada y ventilación lateral continua para transportar ganado y caballos en condiciones seguras.'
        : 'Livestock trailer with an aerodynamic rounded nose, reinforced tubular steel framing, and continuous side ventilation for safe transport of cattle and horses.',
      image: '/assets/products/remolque-destacado-10.jpg',
      gallery: [
        {
          id: 'gan-1',
          src: '/assets/products/remolque-destacado-10.jpg',
          alt: es ? 'Remolque ganadero azul doble eje' : 'Blue tandem-axle livestock trailer',
          caption: es ? 'Remolque Ganadero doble eje' : 'Tandem-axle Livestock Trailer',
        },
        ...photosFromGallery(
          'caballo-ganado',
          8,
          es ? 'Remolque para Caballo y Ganado' : 'Horse & Livestock Trailer',
          lang
        ),
      ],
      specs: es
        ? [
            { label: 'Uso', value: 'Caballos y ganado bovino/menor' },
            { label: 'Ejes', value: 'Doble eje tándem' },
            { label: 'Frente', value: 'Aerodinámico redondeado con lámina protectora' },
            { label: 'Ventilación', value: 'Barandales tubulares con arcos superiores' },
          ]
        : [
            { label: 'Use', value: 'Horses, cattle, and small livestock' },
            { label: 'Axles', value: 'Tandem axle' },
            { label: 'Front nose', value: 'Aerodynamic rounded steel sheet nose' },
            { label: 'Ventilation', value: 'Tubular side rails with overhead bows' },
          ],
      highlights: es
        ? [
            'Diseño estructural resistente a impactos y carga viva',
            'Cinta reflejante reglamentaria y cadenas de seguridad',
            'Fabricación en distintos largos y configuraciones',
          ]
        : [
            'Impact-resistant frame engineered for live animal cargo',
            'Reflective safety tape and heavy-duty safety chains',
            'Available in multiple lengths and internal configurations',
          ],
    },
    {
      slug: 'remolque-caja-seca',
      name: es ? 'Remolque Caja Seca Cerrado' : 'Enclosed Dry Van Trailer',
      categorySlug: 'caja-seca',
      categoryName: es ? 'Remolque Caja Seca' : 'Enclosed Dry Van Trailer',
      summary: es
        ? 'Carrocería cerrada en acabado blanco o negro con compuertas abatibles.'
        : 'Enclosed body in white or black finish with optional fold-up side doors.',
      description: es
        ? 'Protege mercancía, herramientas o equipo sensible frente a polvo y lluvia. Disponible en configuración tradicional de caja cerrada o con compuertas laterales abatibles para exhibición.'
        : 'Protects merchandise, tools, or sensitive gear from dust and rain. Available as a classic enclosed box or with fold-up side doors for mobile display.',
      image: '/assets/products/producto-caja-seca.jpg',
      gallery: [
        {
          id: 'cs-prod-1',
          src: '/assets/products/producto-caja-seca.jpg',
          alt: es ? 'Remolque caja seca blanco' : 'White enclosed dry van trailer',
          caption: es
            ? 'Caja seca cerrada con llanta de refacción frontal'
            : 'Enclosed dry van with front spare tire mount',
        },
        {
          id: 'cs-prod-2',
          src: '/assets/products/remolque-destacado-12.jpg',
          alt: es
            ? 'Remolque caja seca negro con compuertas'
            : 'Black enclosed trailer with side doors',
          caption: es
            ? 'Caja seca negra con compuertas laterales abatibles'
            : 'Black enclosed trailer with fold-up side doors',
        },
      ],
      specs: es
        ? [
            { label: 'Revestimiento', value: 'Lámina lisa con molduras de aluminio antiderrapante' },
            { label: 'Opciones de acceso', value: 'Puertas traseras o compuertas laterales abatibles' },
            { label: 'Equipamiento', value: 'Gato mecánico y soporte frontal de refacción' },
            { label: 'Ejes', value: '1 eje o doble eje según capacidad' },
          ]
        : [
            { label: 'Cladding', value: 'Smooth steel skin with diamond-plate aluminum trim' },
            { label: 'Access options', value: 'Rear doors or fold-up side hatches' },
            { label: 'Equipment', value: 'Mechanical jack and front spare tire bracket' },
            { label: 'Axles', value: 'Single or tandem axle depending on payload' },
          ],
      highlights: es
        ? [
            'Sellado perimetral para proteger carga comercial',
            'Opción de compuertas laterales con bisagras reforzadas',
            'Personalización de medidas interiores y altura',
          ]
        : [
            'Perimeter sealing to protect commercial cargo',
            'Optional fold-up side doors with heavy-duty hinges',
            'Custom interior dimensions and roof height',
          ],
    },
    {
      slug: 'remolque-food-truck',
      name: es ? 'Remolque Food Truck Comercial' : 'Commercial Food Truck Trailer',
      categorySlug: 'food-truck',
      categoryName: es ? 'Remolque Food Truck' : 'Food Truck Trailer',
      summary: es
        ? 'Unidad gastronómica doble eje con ventana abatible y moldura en aluminio.'
        : 'Tandem-axle concession trailer with awning window and aluminum trim.',
      description: es
        ? 'Remolque diseñado para proyectos de comida rápida, cafetería o punto de venta móvil. Integra amplia ventana abatible de atención, doble eje y acabado exterior profesional.'
        : 'Trailer designed for street food, coffee shops, or mobile retail concepts. Integrates a wide fold-up service window, tandem axles, and a clean commercial exterior.',
      image: '/assets/products/remolque-destacado-11.jpg',
      gallery: [
        {
          id: 'ft-prod-1',
          src: '/assets/products/remolque-destacado-11.jpg',
          alt: es ? 'Remolque Food Truck rojo' : 'Red Food Truck trailer',
          caption: es
            ? 'Food Truck rojo doble eje con ventana abatible'
            : 'Red tandem-axle Food Truck with awning window',
        },
        {
          id: 'ft-prod-2',
          src: '/assets/products/categoria-food-truck.png',
          alt: es ? 'Modelos Food Truck Remax' : 'Remax Food Truck models',
          caption: es ? 'Línea comercial Food Truck' : 'Commercial Food Truck Line',
        },
      ],
      specs: es
        ? [
            { label: 'Ventana de despacho', value: 'Abatible lateral con cristales corredizos' },
            { label: 'Rodado', value: 'Doble eje de carga' },
            { label: 'Protección exterior', value: 'Guardafangos y molduras de aluminio antiderrapante' },
            { label: 'Fabricación', value: 'Proyecto personalizado en medidas y distribución' },
          ]
        : [
            { label: 'Service window', value: 'Side awning hatch with sliding glass panels' },
            { label: 'Running gear', value: 'Tandem load axles' },
            { label: 'Exterior trim', value: 'Diamond-plate aluminum fenders and corner guards' },
            { label: 'Manufacturing', value: 'Custom-built dimensions and interior layout' },
          ],
      highlights: es
        ? [
            'Listo para rotulación e identidad comercial de tu marca',
            'Estructura sólida para equipamiento de cocina',
            'Asesoría directa en planta para medidas y accesos',
          ]
        : [
            'Ready for custom vinyl wraps and brand graphics',
            'Solid chassis built to support commercial kitchen equipment',
            'Direct plant consultation for sizing and service hatches',
          ],
    },
    {
      slug: 'remolque-ahumador',
      name: es ? 'Remolque Ahumador' : 'BBQ Smoker Trailer',
      categorySlug: 'especiales',
      categoryName: es ? 'Remolques Especiales' : 'Specialty & Custom Trailers',
      summary: es
        ? 'Diseño especial con ahumador montado sobre chasis carretero Remax.'
        : 'Custom BBQ smoker mounted on a highway-ready Remax chassis.',
      description: es
        ? 'Remolques fabricados a la medida para parrilleros, catering y eventos gastronómicos al aire libre, combinando cámaras de ahumado y parrilla sobre chasis remolcable seguro.'
        : 'Custom trailers built for pitmasters, catering teams, and outdoor culinary events, combining smoker chambers and grill surfaces on a road-ready trailer frame.',
      image: '/assets/banners/banner-ahumador.jpg',
      gallery: photosFromGallery(
        'ahumador',
        8,
        es ? 'Remolque Ahumador' : 'BBQ Smoker Trailer',
        lang
      ),
      specs: es
        ? [
            { label: 'Categoría', value: 'Diseño Especial Gastronómico' },
            { label: 'Chasis', value: 'Remolque reforzado con gato mecánico y llantas de carga' },
            { label: 'Aplicación', value: 'Catering, restaurantes, eventos y competencias BBQ' },
            { label: 'Fabricación', value: 'Sobre diseño y capacidad requerida' },
          ]
        : [
            { label: 'Category', value: 'Specialty Culinary Build' },
            { label: 'Chassis', value: 'Reinforced frame with jack stand and trailer tires' },
            { label: 'Application', value: 'Catering, restaurants, events, and BBQ competitions' },
            { label: 'Manufacturing', value: 'Built to custom size and smoker capacity' },
          ],
      highlights: es
        ? [
            'Estabilidad segura para traslado en carretera',
            'Galería de 8 unidades ahumadoras fabricadas',
            'Configuración adaptable a parrillas y compartimentos',
          ]
        : [
            'Balanced stability for safe highway towing',
            'Gallery featuring 8 custom smoker units built in plant',
            'Adaptable layout for grills, fireboxes, and storage',
          ],
    },
    {
      slug: 'remolque-reciclados-jaula',
      name: es ? 'Remolque Reciclados y Tipo Jaulita' : 'Recycling & Mini Mesh Cage Trailer',
      categorySlug: 'especiales',
      categoryName: es ? 'Remolques Especiales' : 'Specialty & Custom Trailers',
      summary: es
        ? 'Unidades en malla expandida de alto volumen para recolección y carga ligera.'
        : 'High-volume expanded-metal cage trailers for recycling and bulky light cargo.',
      description: es
        ? 'Remolques de redila alta cerrada con malla metálica expandida, ideales para recolección de cartón, PET, reciclados y carga voluminosa. Disponibles en versión doble eje (Reciclados) y un eje (Tipo Jaulita).'
        : 'High-walled trailers enclosed in expanded steel mesh, ideal for collecting cardboard, PET plastics, recyclables, and bulky light cargo. Offered in tandem-axle (Recycling) and single-axle (Mini Cage) builds.',
      image: '/assets/products/remolque-destacado-01.jpg',
      gallery: [
        {
          id: 'rec-1',
          src: '/assets/products/remolque-destacado-01.jpg',
          alt: es ? 'Remolque Reciclados doble eje' : 'Tandem-axle Recycling Trailer',
          caption: es
            ? 'Remolque Reciclados en malla expandida doble eje'
            : 'Tandem-axle expanded-mesh Recycling Trailer',
        },
        {
          id: 'rec-2',
          src: '/assets/products/remolque-destacado-02.jpg',
          alt: es ? 'Remolque Tipo Jaulita rojo' : 'Red Mini Mesh Cage Trailer',
          caption: es
            ? 'Remolque Tipo Jaulita rojo de un eje'
            : 'Single-axle red Mini Mesh Cage Trailer',
        },
      ],
      specs: es
        ? [
            { label: 'Versiones', value: 'Reciclados (doble eje) / Tipo Jaulita (1 eje)' },
            { label: 'Cerramiento', value: 'Malla expandida perimetral de alta visibilidad' },
            { label: 'Seguridad vial', value: 'Cinta reflejante, gato mecánico y cadenas' },
            { label: 'Uso', value: 'Reciclaje, paquetería voluminosa y utilidad general' },
          ]
        : [
            { label: 'Versions', value: 'Recycling (tandem axle) / Mini Cage (single axle)' },
            { label: 'Enclosure', value: 'High-visibility perimeter expanded metal mesh' },
            { label: 'Road safety', value: 'Reflective tape, jack stand, and safety chains' },
            { label: 'Use', value: 'Recycling collection, bulky parcels, and general utility' },
          ],
      highlights: es
        ? [
            'Gran volumen útil manteniendo bajo peso en vacío',
            'Estructura reticulada con refuerzos en esquinas',
            'Fabricación en color negro, rojo o acabado solicitado',
          ]
        : [
            'High cargo volume while keeping curb weight low',
            'Braced tubular frame with corner gussets',
            'Finished in black, red, or requested custom color',
          ],
    },
  ];
}

export function getProductBySlug(slug: string, lang: Language): TrailerProduct | undefined {
  return getTrailerProducts(lang).find((product) => product.slug === slug);
}

export function getProductsByCategory(categorySlug: string, lang: Language): TrailerProduct[] {
  return getTrailerProducts(lang).filter((product) => product.categorySlug === categorySlug);
}
