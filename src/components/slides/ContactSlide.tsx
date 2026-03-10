'use client';

import { Locale } from '@/types/slide';
import { ts } from '@/lib/i18n';
import SlideWrapper from './SlideWrapper';

interface Props {
  locale: Locale;
  partnerLogo: string | null;
  partnerName: string;
  salesPerson?: string;
}

export default function ContactSlide({ locale, partnerLogo, partnerName, salesPerson }: Props) {
  const title = ts(locale, 'slide_contact.title');
  const subtitle = ts(locale, 'slide_contact.subtitle');
  const company = ts(locale, 'slide_contact.company');
  const division = ts(locale, 'slide_contact.division');
  const address = ts(locale, 'slide_contact.address');
  const web = ts(locale, 'slide_contact.web');
  const email = ts(locale, 'slide_contact.email');
  const phone = ts(locale, 'slide_contact.phone');

  return (
    <SlideWrapper gradient="from-[#003DA5] to-[#001f5c]">
      <div className="max-w-4xl w-full text-center text-white">
        <h2 className="text-3xl md:text-5xl font-bold mb-3">{title}</h2>
        <p className="text-lg md:text-xl text-white/70 mb-10">{subtitle}</p>

        <div className="bg-white/10 backdrop-blur rounded-2xl p-8 md:p-10 mb-8">
          {salesPerson && (
            <p className="text-xl font-semibold mb-6 text-yellow-300">{salesPerson}</p>
          )}

          <div className="space-y-2 text-lg">
            <p className="font-bold text-xl">{company}</p>
            <p className="text-white/80">{division}</p>
            <p className="text-white/70">{address}</p>
            <div className="pt-4 space-y-1">
              <p><span className="text-white/50">Web:</span> {web}</p>
              <p><span className="text-white/50">Email:</span> {email}</p>
              <p><span className="text-white/50">Tel:</span> {phone}</p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center gap-6">
          <span className="text-2xl font-bold">ENERVIT</span>
          {partnerLogo && (
            <>
              <span className="text-white/40">×</span>
              <img src={partnerLogo} alt={partnerName} className="h-8 md:h-12 object-contain brightness-0 invert" />
            </>
          )}
          {!partnerLogo && partnerName && (
            <>
              <span className="text-white/40">×</span>
              <span className="text-xl font-semibold">{partnerName}</span>
            </>
          )}
        </div>
      </div>
    </SlideWrapper>
  );
}
