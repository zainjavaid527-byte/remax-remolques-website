import { Language, PartnerLogo, SocialLink } from '../types';

export const COMPANY_STATIC = {
  name: 'Remax Remolques',
  legalBrand: 'Remax Remolques & Trailers MR',
  copyrightName: 'Remolques REMAX',
  logo: '/assets/logo/remax-remolques-logo.png',
  favicon: '/assets/logo/remax-remolques-favicon.png',
  mottoEmblem: '/assets/icons/christian-fish-emblem.png',
  address: {
    street: 'Bustamante 1834',
    neighborhood: 'Col. Topo Chico',
    postalCode: '64260',
    city: 'Monterrey',
    state: 'N.L.',
    country: 'México',
    full: 'Bustamante 1834, Col. Topo Chico, C.P. 64260 Monterrey, N.L., México',
    short: 'Bustamante 1834, Topo Chico, 64260 Monterrey, N.L.',
    mapsUrl: 'https://maps.app.goo.gl/pzbZxZ97JdQVqQL59',
    mapsEmbedQuery: 'Bustamante+1834,+Topo+Chico,+Monterrey,+N.L.,+Mexico',
  },
  contact: {
    officePhone: '81 1180 4106',
    officePhoneHref: 'tel:+528111804106',
    salesPhones: [
      { display: '81 2940 8721', href: 'tel:+528129408721' },
      { display: '81 3642 0752', href: 'tel:+528136420752' },
    ],
    whatsappDisplay: '81 2940 8721',
    whatsappUrl: 'https://api.whatsapp.com/send/?phone=5218129408721',
    email: 'remaxremolques@gmail.com',
    emailHref: 'mailto:remaxremolques@gmail.com',
  },
  socialLinks: [
    { name: 'Facebook', url: 'https://www.facebook.com/remaxremolques' },
    { name: 'Instagram', url: 'https://www.instagram.com/remax_remolques/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@remaxremolquesytrailers' },
    {
      name: 'YouTube',
      url: 'https://www.youtube.com/@remaxremolquestrailers?si=mLE40d4Pu2X9u1FN',
    },
  ] as SocialLink[],
  partnerLogos: [
    {
      id: 'natda',
      name: 'NATDA',
      subtitle: 'North American Trailer Dealers Association — Proud Member 2015',
      image: '/assets/company/marca-exportacion-01.png',
    },
    { id: 'can-am', name: 'Can-Am / BRP', image: '/assets/company/marca-exportacion-02.png' },
    { id: 'polaris', name: 'Polaris', image: '/assets/company/marca-exportacion-03.png' },
    { id: 'cfmoto', name: 'CFMOTO', image: '/assets/company/marca-exportacion-04.png' },
    { id: 'honda', name: 'Honda', image: '/assets/company/marca-exportacion-05.png' },
    { id: 'bobcat', name: 'Bobcat', image: '/assets/company/marca-exportacion-06.png' },
    { id: 'john-deere', name: 'John Deere', image: '/assets/company/marca-exportacion-07.png' },
    { id: 'cat', name: 'CAT', image: '/assets/company/marca-exportacion-08.png' },
  ] as PartnerLogo[],
};

const COMPANY_COPY = {
  es: {
    tagline: 'Fabricación y Reparación de todo tipo de remolques y carrocerías',
    secondaryTagline: 'Contamos con Modelos Propios y Diseños Especiales',
    aboutHeadline: 'Solo los mejores Remolques para las mejores Aventuras',
    aboutDescription:
      'Somos líderes en la fabricación y venta de remolques y carrocerías. Contamos con modelos de línea y diseños personalizados de acuerdo a sus necesidades. Asimismo, brindamos servicio de reparaciones, modificaciones y venta de refacciones para remolques y carrocerías.',
    slogan: 'Todo para su remolque',
    exportHeading: 'Somos calidad de exportación',
    ctaHeadline: '¿Listo para emprender el viaje?',
    motto: {
      text: 'Porque Jehová da la sabiduría, y de su boca viene el conocimiento y la inteligencia.',
      reference: 'Proverbios 2:6',
    },
    heroSlides: [
      {
        id: 'slide-1',
        image: '/assets/banners/hero-workshop-trailer.jpg',
        eyebrow: 'Monterrey, N.L. · Fabricación y Reparación',
        title: 'Remax Remolques',
        subtitle: 'Fabricación y reparación de todo tipo de remolques y carrocerías',
      },
      {
        id: 'slide-2',
        image: '/assets/banners/hero-custom-designs.jpg',
        eyebrow: 'Modelos de Línea y Proyectos a la Medida',
        title: 'Diseños Propios y Especiales',
        subtitle: 'Contamos con modelos propios y diseños especiales con calidad de exportación',
      },
    ],
  },
  en: {
    tagline: 'Manufacturing and Repair of all types of trailers and truck bodies',
    secondaryTagline: 'We offer In-House Standard Models and Custom Designs',
    aboutHeadline: 'Only the Best Trailers for the Greatest Adventures',
    aboutDescription:
      'We are leaders in the manufacturing and sale of trailers and truck bodies. We offer both standard production models and custom-built designs tailored to your needs. We also provide repair services, modifications, and spare parts for trailers and truck bodies.',
    slogan: 'Everything for your trailer',
    exportHeading: 'Export-Grade Quality',
    ctaHeadline: 'Ready to hit the road?',
    motto: {
      text: 'For the LORD gives wisdom; from his mouth come knowledge and understanding.',
      reference: 'Proverbs 2:6',
    },
    heroSlides: [
      {
        id: 'slide-1',
        image: '/assets/banners/hero-workshop-trailer.jpg',
        eyebrow: 'Monterrey, N.L. · Manufacturing & Repair',
        title: 'Remax Remolques',
        subtitle: 'Manufacturing and repair of all types of trailers and truck bodies',
      },
      {
        id: 'slide-2',
        image: '/assets/banners/hero-custom-designs.jpg',
        eyebrow: 'Standard Line & Custom-Built Projects',
        title: 'In-House & Custom Designs',
        subtitle: 'Proprietary models and specialty builds engineered to export-grade standards',
      },
    ],
  },
} as const;

export function getCompanyInfo(lang: Language) {
  return {
    ...COMPANY_STATIC,
    ...COMPANY_COPY[lang],
    motto: {
      ...COMPANY_COPY[lang].motto,
      emblem: COMPANY_STATIC.mottoEmblem,
    },
  };
}
