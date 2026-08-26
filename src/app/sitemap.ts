import type { MetadataRoute } from 'next';

import { absoluteUrl, localePath } from '@/lib/content';
import { LOCALES } from '@/lib/types';

/** Карта сайта: две языковые версии с перекрёстными hreflang-ссылками. */
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(
    LOCALES.map((locale) => [locale, absoluteUrl(localePath(locale))]),
  );

  return LOCALES.map((locale) => ({
    url: absoluteUrl(localePath(locale)),
    changeFrequency: 'monthly' as const,
    priority: locale === 'ru' ? 1 : 0.8,
    alternates: { languages },
  }));
}
