'use client';

import { Locale } from '@/types/slide';
import { ts, t } from '@/lib/i18n';
import SlideWrapper from './SlideWrapper';

interface Props {
  locale: Locale;
  partnerLogo: string | null;
  partnerName: string;
}

export default function RoyalBaySlide({ locale }: Props) {
  const title = ts(locale, 'slide_royal_bay.title');
  const subtitle = ts(locale, 'slide_royal_bay.subtitle');
  const lines = t(locale, 'slide_royal_bay.lines') as Array<{ name: string; desc: string; color: string }>;

  return (
    <SlideWrapper gradient="from-gray-900 to-gray-800">
      <div className="max-w-5xl w-full text-white">
        <h2 className="text-3xl md:text-5xl font-bold mb-3">{title}</h2>
        <p className="text-lg md:text-xl text-white/70 mb-10">{subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.isArray(lines) && lines.map((line, i) => (
            <div key={i} className="bg-white/10 backdrop-blur rounded-2xl p-6 border-t-4" style={{ borderColor: line.color }}>
              <h3 className="text-xl font-bold mb-3">{line.name}</h3>
              <p className="text-white/70 leading-relaxed">{line.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}
