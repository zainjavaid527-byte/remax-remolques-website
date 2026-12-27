export type Language = 'es' | 'en';

export interface SocialLink {
  name: 'Facebook' | 'Instagram' | 'TikTok' | 'YouTube';
  url: string;
}

export interface PartnerLogo {
  id: string;
  name: string;
  subtitle?: string;
  image: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
}

export interface TrailerCategory {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  bannerImage: string;
  showcaseImage: string;
  applications: string[];
  featuredSpecs: { label: string; value: string }[];
  gallery: GalleryPhoto[];
}

export interface TrailerProduct {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  summary: string;
  description: string;
  image: string;
  gallery: GalleryPhoto[];
  specs: { label: string; value: string }[];
  highlights: string[];
}

export interface SparePartGroup {
  id: string;
  title: string;
  subtitle: string;
  items: string[];
  iconName: 'axle' | 'suspension' | 'wrench' | 'shield' | 'circle' | 'layers';
}
