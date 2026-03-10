'use client';

import { Locale } from '@/types/slide';
import { ts, t } from '@/lib/i18n';
import SlideWrapper from './SlideWrapper';

interface Props {
  locale: Locale;
  partnerLogo: string | null;
  partnerName: string;
}

export default function CaseStudySlide({ locale }: Props) {
  const title = ts(locale, 'slide_case_studies.title');
  const subtitle = ts(locale, 'slide_case_studies.subtitle');
  const cases = t(locale, 'slide_case_studies.cases') as Array<{ partner: string; quote: string; result: string; person: string }>;

  return (
    <SlideWrapper gradient="from-sky-50 to-blue-50">
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">{title}</h2>
        <p className="text-lg md:text-xl text-gray-600 mb-10">{subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.isArray(cases) && cases.map((c, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-gray-900">{c.partner}</h3>
                <span className="text-sm font-bold text-sky-600 bg-sky-100 px-3 py-1 rounded-full">{c.result}</span>
              </div>
              <blockquote className="text-gray-600 italic mb-4 leading-relaxed">&ldquo;{c.quote}&rdquo;</blockquote>
              <p className="text-sm text-gray-500">{c.person}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}
