'use client';

import { Locale } from '@/types/slide';
import { ts, ta } from '@/lib/i18n';
import SlideWrapper from './SlideWrapper';

interface Props {
  locale: Locale;
  partnerLogo: string | null;
  partnerName: string;
}

export default function BrandIntroSlide({ locale, partnerLogo, partnerName }: Props) {
  const title = ts(locale, 'slide_brand_intro.title');
  const subtitle = ts(locale, 'slide_brand_intro.subtitle');
  const stats = ta(locale, 'slide_brand_intro.stats');
  const description = ts(locale, 'slide_brand_intro.description');

  return (
    <SlideWrapper gradient="from-[#003DA5] to-[#001f5c]">
      <div className="max-w-5xl w-full text-center text-white">
        {/* Partner + Enervit logos */}
        <div className="flex items-center justify-center gap-6 mb-10">
          <div className="text-3xl md:text-4xl font-bold tracking-tight">ENERVIT</div>
          {partnerLogo && (
            <>
              <div className="text-2xl text-white/40">×</div>
              <img src={partnerLogo} alt={partnerName} className="h-10 md:h-14 object-contain brightness-0 invert" />
            </>
          )}
          {!partnerLogo && partnerName && (
            <>
              <div className="text-2xl text-white/40">×</div>
              <div className="text-2xl md:text-3xl font-semibold">{partnerName}</div>
            </>
          )}
        </div>

        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">{title}</h1>
        <p className="text-lg md:text-xl text-white/80 mb-10">{subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white/10 backdrop-blur rounded-xl px-6 py-4">
              <div className="text-lg md:text-xl font-semibold">{stat}</div>
            </div>
          ))}
        </div>

        <p className="text-base md:text-lg text-white/70 max-w-3xl mx-auto leading-relaxed">{description}</p>
      </div>
    </SlideWrapper>
  );
}
