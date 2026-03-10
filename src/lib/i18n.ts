import type { Locale } from '@/types/slide';
import cs from '@/data/translations/cs.json';
import sk from '@/data/translations/sk.json';
import en from '@/data/translations/en.json';

const translations: Record<Locale, Record<string, unknown>> = { cs, sk, en };

export function t(locale: Locale, key: string): unknown {
  const parts = key.split('.');
  let current: unknown = translations[locale];
  for (const part of parts) {
    if (current && typeof current === 'object' && part in current) {
      current = (current as Record<string, unknown>)[part];
    } else {
      // Fallback to CS
      current = translations['cs'];
      for (const p of parts) {
        if (current && typeof current === 'object' && p in current) {
          current = (current as Record<string, unknown>)[p];
        } else {
          return key;
        }
      }
      return current;
    }
  }
  return current;
}

export function ts(locale: Locale, key: string): string {
  const val = t(locale, key);
  return typeof val === 'string' ? val : key;
}

export function ta(locale: Locale, key: string): string[] {
  const val = t(locale, key);
  return Array.isArray(val) ? val : [];
}

export function to(locale: Locale, key: string): Record<string, unknown> {
  const val = t(locale, key);
  return typeof val === 'object' && val !== null ? val as Record<string, unknown> : {};
}
