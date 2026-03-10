'use client';

import { Locale } from '@/types/slide';
import BrandIntroSlide from './slides/BrandIntroSlide';
import ProductCategorySlide from './slides/ProductCategorySlide';
import RoyalBaySlide from './slides/RoyalBaySlide';
import PartnerProgramSlide from './slides/PartnerProgramSlide';
import EventPortfolioSlide from './slides/EventPortfolioSlide';
import AmbassadorSlide from './slides/AmbassadorSlide';
import CaseStudySlide from './slides/CaseStudySlide';
import ContactSlide from './slides/ContactSlide';

interface Props {
  slideId: string;
  locale: Locale;
  partnerLogo: string | null;
  partnerName: string;
  salesPerson?: string;
}

export default function SlideRenderer({ slideId, locale, partnerLogo, partnerName, salesPerson }: Props) {
  const commonProps = { locale, partnerLogo, partnerName };

  switch (slideId) {
    case 'brand-intro':
      return <BrandIntroSlide {...commonProps} />;
    case 'product-pre-race':
    case 'product-during':
    case 'product-recovery':
    case 'product-daily':
      return <ProductCategorySlide {...commonProps} slideId={slideId} />;
    case 'royal-bay':
      return <RoyalBaySlide {...commonProps} />;
    case 'partner-program':
      return <PartnerProgramSlide {...commonProps} />;
    case 'event-portfolio':
      return <EventPortfolioSlide {...commonProps} />;
    case 'ambassadors':
      return <AmbassadorSlide {...commonProps} />;
    case 'case-studies':
      return <CaseStudySlide {...commonProps} />;
    case 'contact':
      return <ContactSlide {...commonProps} salesPerson={salesPerson} />;
    default:
      return null;
  }
}
