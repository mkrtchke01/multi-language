import 'server-only';

import en from '../../content/en.json';
import ru from '../../content/ru.json';
import { DEFAULT_LOCALE, LOCALES, type Locale, type SiteContent } from './types';

const DOCUMENTS: Record<Locale, SiteContent> = {
  ru: ru as SiteContent,
  en: en as SiteContent,
};

/**
 * Единственная точка чтения контента. Админ-панель, которую добавим позже,
 * будет писать в тот же источник — компонентам менять ничего не придётся.
 */
export function getContent(locale: Locale): SiteContent {
  return DOCUMENTS[locale] ?? DOCUMENTS[DEFAULT_LOCALE];
}

export function isLocale(value: string): value is Locale {
  return (LOCALES as readonly string[]).includes(value);
}

/** Путь к странице локали: русская версия живёт в корне, английская — в /en. */
export function localePath(locale: Locale): string {
  return locale === DEFAULT_LOCALE ? '/' : `/${locale}`;
}

/** Канонический домен из окружения; в разработке — localhost. */
export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return 'http://localhost:3000';
  return raw.replace(/\/+$/, '');
}

export function absoluteUrl(path: string): string {
  const base = getSiteUrl();
  return path === '/' ? base : `${base}${path}`;
}
