import type { ReactNode } from 'react';

import { fontClassName } from '@/lib/fonts';
import type { Locale } from '@/lib/types';
import { YandexMetrika } from './YandexMetrika';

const HTML_LANG: Record<Locale, string> = {
  ru: 'ru-RU',
  en: 'en',
};

/**
 * Общая оболочка документа. Каждая локаль живёт в своей корневой раскладке
 * (route group), чтобы атрибут lang у <html> был статичным и корректным для
 * поисковых систем — иначе Яндекс индексирует английскую версию как русскую.
 */
export function Document({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={HTML_LANG[locale]} className={fontClassName}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        {children}
        <YandexMetrika />
      </body>
    </html>
  );
}
