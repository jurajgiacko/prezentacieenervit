export interface Slide {
  id: string;
  order: number;
  titleKey: string;
  category: 'brand' | 'product' | 'partnership' | 'event' | 'contact';
  component: string;
  required: boolean;
  defaultEnabled: boolean;
}

export interface Presentation {
  id: string;
  slug: string;
  partnerName: string;
  partnerLogoUrl: string | null;
  locale: 'cs' | 'sk' | 'en';
  selectedSlideIds: string[];
  salesPerson: string;
  createdAt: string;
  viewCount: number;
}

export type Locale = 'cs' | 'sk' | 'en';
