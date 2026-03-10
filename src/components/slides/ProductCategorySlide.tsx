'use client';

import { Locale } from '@/types/slide';
import { ts, t } from '@/lib/i18n';
import SlideWrapper from './SlideWrapper';

interface Props {
  locale: Locale;
  partnerLogo: string | null;
  partnerName: string;
  slideId: string;
}

const gradients: Record<string, string> = {
  'product-pre-race': 'from-amber-50 to-orange-50',
  'product-during': 'from-red-50 to-rose-50',
  'product-recovery': 'from-blue-50 to-cyan-50',
  'product-daily': 'from-green-50 to-emerald-50',
};

const accents: Record<string, string> = {
  'product-pre-race': 'bg-amber-500',
  'product-during': 'bg-red-500',
  'product-recovery': 'bg-blue-500',
  'product-daily': 'bg-green-500',
};

const titleKeyMap: Record<string, string> = {
  'product-pre-race': 'slide_product_pre_race',
  'product-during': 'slide_product_during',
  'product-recovery': 'slide_product_recovery',
  'product-daily': 'slide_product_daily',
};

export default function ProductCategorySlide({ locale, slideId }: Props) {
  const key = titleKeyMap[slideId] || 'slide_product_pre_race';
  const title = ts(locale, `${key}.title`);
  const subtitle = ts(locale, `${key}.subtitle`);
  const products = t(locale, `${key}.products`) as Array<{ name: string; desc: string }>;
  const gradient = gradients[slideId] || 'from-gray-50 to-white';
  const accent = accents[slideId] || 'bg-gray-500';

  return (
    <SlideWrapper gradient={gradient}>
      <div className="max-w-5xl w-full">
        <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-3">{title}</h2>
        <p className="text-lg md:text-xl text-gray-600 mb-10">{subtitle}</p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.isArray(products) && products.map((product, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
              <div className={`w-12 h-12 ${accent} rounded-xl mb-4 flex items-center justify-center`}>
                <span className="text-white text-xl font-bold">{i + 1}</span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h3>
              <p className="text-gray-600">{product.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </SlideWrapper>
  );
}
