import type { StripCurve } from "./strip-curves";

export type Locale = "en" | "ta";

export interface MediaAsset {
  url: string;
  alt: string;
  width?: number;
  height?: number;
  credit?: string;
}

export interface CategoryItem {
  id: string;
  slug: string;
  name: string;
  order: number;
  count: number;
  previewImage?: string;
}

export interface AlbumItem {
  id: string;
  slug: string;
  title: string;
  categorySlug: string;
  categoryName: string;
  eventType: string;
  venue: string;
  city: string;
  date: string;
  coverImage: MediaAsset;
  summary: string;
  storyParagraphs: string[];
  gallery: Array<{
    image: MediaAsset;
    caption?: string;
  }>;
  featured: boolean;
}

export interface PhotoItem {
  id: string;
  title: string;
  location: string;
  categorySlug: string;
  secondaryCategorySlug?: string;
  albumSlug?: string;
  image: MediaAsset;
  order: number;
  showOnHomeGrid: boolean;
}

export interface ServiceItem {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  inclusions: string[];
  image: MediaAsset;
  eventTypeKey: string;
  order: number;
  tint: string;
}

export interface ReviewItem {
  id: string;
  coupleNames: string;
  weddingType: string;
  venue: string;
  quote: string;
  rating: number;
  /** Client photo at the top of the review card ("" when none uploaded). */
  photo: string;
  initial: string;
  tint: string;
  order: number;
}

export interface InstagramPostItem {
  id: string;
  image: MediaAsset;
  postUrl: string;
  caption: string;
  order: number;
}

export interface HeroSlide {
  image: MediaAsset;
  caption?: string;
}

export interface SiteSettingsData {
  ribbonText: string;
  heroSlides: HeroSlide[];
  /** Photo URLs for the About and Why sections (CMS, else placeholders). */
  sectionImages: {
    aboutCover: string;
    aboutPortrait: string;
    /** Empty shows the "IR" brand card instead of a photo. */
    aboutDetail: string;
    whyFeature: string;
    portfolioBand: string;
    bookingBackdrop: string;
  };
  stats: {
    weddingsCount: string;
    yearsCount: string;
    ratingScore: string;
    praisePercent: string;
  };
  /** How the About photo strip bends (admin: Scroll design). */
  stripCurve: StripCurve;
  whatsappNumber: string;
  phone: string;
  email: string;
  studioAddress: string;
  studioHours: string;
  instagramHandle: string;
  instagramUrl: string;
  youtubeUrl: string;
  facebookUrl: string;
}
