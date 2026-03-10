'use client';

import { Locale } from '@/types/slide';
import { ts, t } from '@/lib/i18n';
import SlideWrapper from './SlideWrapper';

interface Props {
  locale: Locale;
  partnerLogo: string | null;
  partnerName: string;
}

export default function EventPortfolioSlide({ locale }: Props) {
  const title = ts(locale, 'slide_event_portfolio.title');
  const subtitle = ts(locale, 'slide_event_portfolio.subtitle');
  const events = t(locale, 'slide_event_portfolio.events') as Array<{ name: string; desc: string; type: string }>;

  return (
    <SlideWrapper gradient="from-purple-50 to-indigo-50">
      <div className="max-w-5xl w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">{title}</h2>
        <p className="text-lg md:text-xl text-gray-600 mb-10">{subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {Array.isArray(events) && events.map((event, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-bold text-gray-900">{event.name}</h3>
                <span className="text-sm font-medium text-purple-600 bg-purple-100 px-3 py-1 rounded-full">{event.type}</span>
              </div>
              <p className="text-gray-600">{event.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}
