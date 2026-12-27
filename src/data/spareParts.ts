import { GalleryPhoto, Language, SparePartGroup } from '../types';

export function getSparePartGroups(lang: Language): SparePartGroup[] {
  const es = lang === 'es';
  return [
    {
      id: 'ejes',
      title: es
        ? 'Fabricación de ejes a la medida requerida'
        : 'Custom-built axles to required specs',
      subtitle: es
        ? 'Manufactura directa según capacidad de carga y configuración de tu remolque.'
        : 'Direct manufacturing matched to your trailer load capacity and hub pattern.',
      iconName: 'axle',
      items: es
        ? [
            'Disponibles en 4, 5, 6 y 8 birlos',
            'Configuración con o sin freno',
            'Muelles de 2, 3, 4, 5 y 6 hojas',
          ]
        : [
            'Available in 4, 5, 6, and 8 lug patterns',
            'Available with or without brakes',
            'Leaf springs with 2, 3, 4, 5, and 6 leaves',
          ],
    },
    {
      id: 'suspensiones',
      title: es ? 'Suspensiones' : 'Suspensions',
      subtitle: es
        ? 'Sistemas completos de carga para uso ligero, comercial y trabajo pesado.'
        : 'Complete suspension assemblies for light-duty, commercial, and heavy-duty use.',
      iconName: 'suspension',
      items: es
        ? [
            'Suspensiones sencillas y tándem',
            'Perchas, balancines y tornillería',
          ]
        : [
            'Single and tandem suspension kits',
            'Hangers, equalizers, shackles, and hardware bolts',
          ],
    },
    {
      id: 'componentes',
      title: es ? 'Componentes y accesorios' : 'Components & Accessories',
      subtitle: es
        ? 'Fijación estructural, protección de rodado y herrajes de carrocería.'
        : 'Structural clamping, wheel protection, and trailer body hardware.',
      iconName: 'wrench',
      items: es
        ? [
            'Abrazaderas, grapas y bujes',
            'Polveras',
            'Fenders para rin 13", 14" y 15" (doble eje)',
          ]
        : [
            'U-bolts, tie plates, clamps, and bushings',
            'Dust caps & grease caps',
            'Fenders for 13", 14", and 15" wheels (tandem axle)',
          ],
    },
    {
      id: 'enganches',
      title: es ? 'Enganches y seguridad' : 'Hitches & Safety Hardware',
      subtitle: es
        ? 'Acoples confiables y nivelación segura para ruta y patio.'
        : 'Reliable hitch couplers and safe leveling gear for highway and yard use.',
      iconName: 'shield',
      items: es
        ? [
            'Tirón tipo caza bola, rectos tipo "A" y heavy duty',
            'Gatos mecánicos y cadenas de seguridad',
          ]
        : [
            'Ball couplers, A-frame straight tongues, and heavy-duty hitches',
            'Mechanical trailer jacks and safety chains',
          ],
    },
    {
      id: 'ruedas',
      title: es ? 'Sistema de ruedas' : 'Wheels, Hubs & Tires',
      subtitle: es
        ? 'Conjuntos de rodamiento, rines y llantas específicas para carga de remolque.'
        : 'Hub assemblies, rims, and load-rated tires specifically built for trailers.',
      iconName: 'circle',
      items: es
        ? [
            'Masas, espigas, baleros, retenes y tuercas',
            'Rines de 8", 12", 13", 14", 15" y 16", incluyendo doble rodado',
            'Llantas de carga especiales para remolques',
          ]
        : [
            'Hubs, spindles, bearings, oil seals, and lug nuts',
            '8", 12", 13", 14", 15", and 16" rims, including dual-wheel setups',
            'Heavy-duty specialty trailer load tires',
          ],
    },
    {
      id: 'otros',
      title: es ? 'Otros accesorios' : 'Additional Towing Accessories',
      subtitle: es
        ? 'Elementos de arrastre pesado y adaptación para vehículos utilitarios.'
        : 'Heavy-duty towing components and adapters for utility and commercial trucks.',
      iconName: 'layers',
      items: es
        ? [
            'Lengüetas y bolas de arrastre',
            'Pernos tipo ganso y quinta rueda',
          ]
        : [
            'Ball mounts and hitch balls',
            'Gooseneck pins and fifth-wheel kingpins',
          ],
    },
  ];
}

export function getSparePartsGallery(lang: Language): GalleryPhoto[] {
  const es = lang === 'es';
  return [
    {
      id: 'parts-catalog-1',
      src: '/assets/products/refacciones-catalogo-suministros.jpg',
      alt: es
        ? 'Remolque equipado con llanta de refacción, gato mecánico y cadenas de seguridad Remax Remolques'
        : 'Trailer equipped with spare tire, mechanical jack, and safety chains by Remax Remolques',
      caption: es
        ? 'Equipamiento de tirón, gato mecánico, cadenas de seguridad y llanta de carga'
        : 'Coupler hardware, mechanical jack, safety chains, and load tire setup',
    },
    {
      id: 'parts-catalog-2',
      src: '/assets/banners/banner-refacciones.jpg',
      alt: es
        ? 'Taller de corte y fabricación de refacciones para remolques en Monterrey'
        : 'Steel cutting and trailer spare-parts fabrication workshop in Monterrey',
      caption: es
        ? 'Taller de fabricación de ejes a la medida y reparación estructural'
        : 'Custom axle fabrication and structural repair workshop',
    },
  ];
}
