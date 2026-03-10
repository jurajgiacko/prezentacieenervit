'use client';

import { Locale } from '@/types/slide';
import { ts, t, ta } from '@/lib/i18n';
import SlideWrapper from './SlideWrapper';

interface Props {
  locale: Locale;
  partnerLogo: string | null;
  partnerName: string;
}

export default function AmbassadorSlide({ locale }: Props) {
  const title = ts(locale, 'slide_ambassadors.title');
  const subtitle = ts(locale, 'slide_ambassadors.subtitle');
  const ambassadors = t(locale, 'slide_ambassadors.ambassadors') as Array<{ name: string; sport: string; achievement: string }>;
  const teamsTitle = ts(locale, 'slide_ambassadors.teams_title');
  const teams = ta(locale, 'slide_ambassadors.teams');

  return (
    <SlideWrapper gradient="from-orange-50 to-yellow-50">
      <div className="max-w-5xl w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">{title}</h2>
        <p className="text-lg md:text-xl text-gray-600 mb-10">{subtitle}</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {Array.isArray(ambassadors) && ambassadors.map((a, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg p-5 text-center">
              <div className="w-16 h-16 bg-orange-100 rounded-full mx-auto mb-3 flex items-center justify-center">
                <span className="text-2xl font-bold text-orange-600">{a.name.charAt(0)}</span>
              </div>
              <h3 className="font-bold text-gray-900">{a.name}</h3>
              <p className="text-sm text-orange-600 font-medium">{a.sport}</p>
              <p className="text-sm text-gray-500 mt-1">{a.achievement}</p>
            </div>
          ))}
        </div>

        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-4">{teamsTitle}</h3>
          <div className="flex flex-wrap gap-3">
            {teams.map((team, i) => (
              <span key={i} className="bg-white shadow-sm text-gray-800 font-medium px-5 py-2 rounded-full">
                {team}
              </span>
            ))}
          </div>
        </div>
      </div>
    </SlideWrapper>
  );
}
