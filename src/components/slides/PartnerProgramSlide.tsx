'use client';

import { Locale } from '@/types/slide';
import { ts, ta } from '@/lib/i18n';
import SlideWrapper from './SlideWrapper';

interface Props {
  locale: Locale;
  partnerLogo: string | null;
  partnerName: string;
}

export default function PartnerProgramSlide({ locale }: Props) {
  const title = ts(locale, 'slide_partner_program.title');
  const subtitle = ts(locale, 'slide_partner_program.subtitle');
  const benefits = ta(locale, 'slide_partner_program.benefits');
  const cta = ts(locale, 'slide_partner_program.cta');

  return (
    <SlideWrapper gradient="from-emerald-50 to-teal-50">
      <div className="max-w-4xl w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">{title}</h2>
        <p className="text-lg md:text-xl text-gray-600 mb-10">{subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
          {benefits.map((benefit, i) => (
            <div key={i} className="flex items-start gap-3 bg-white rounded-xl p-4 shadow-sm">
              <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-gray-800 font-medium">{benefit}</span>
            </div>
          ))}
        </div>

        <div className="text-center">
          <span className="inline-block bg-emerald-600 text-white text-lg font-semibold px-8 py-4 rounded-xl">
            {cta}
          </span>
        </div>
      </div>
    </SlideWrapper>
  );
}
