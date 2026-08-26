import type { Metadata } from 'next';

import { absoluteUrl, getContent, getSiteUrl, localePath } from './content';
import { LOCALES, type Locale, type SiteContent } from './types';

/** Полные локали для og:locale и hreflang. */
const OG_LOCALE: Record<Locale, string> = {
  ru: 'ru_RU',
  en: 'en_US',
};

const HREFLANG: Record<Locale, string> = {
  ru: 'ru',
  en: 'en',
};

/**
 * Собирает метаданные страницы локали: canonical, hreflang для обеих версий
 * (плюс x-default на русскую) и Open Graph.
 */
export function buildMetadata(locale: Locale): Metadata {
  const content = getContent(locale);
  const { seo } = content;
  const path = localePath(locale);

  const languages: Record<string, string> = {};
  for (const item of LOCALES) {
    languages[HREFLANG[item]] = absoluteUrl(localePath(item));
  }
  languages['x-default'] = absoluteUrl(localePath('ru'));

  return {
    metadataBase: new URL(getSiteUrl()),
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: content.structuredData.name }],
    creator: content.structuredData.name,
    alternates: {
      canonical: absoluteUrl(path),
      languages,
    },
    openGraph: {
      type: 'profile',
      siteName: content.structuredData.name,
      title: seo.ogTitle ?? seo.title,
      description: seo.ogDescription ?? seo.description,
      url: absoluteUrl(path),
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((item) => item !== locale).map((item) => OG_LOCALE[item]),
      images: [
        {
          url: '/images/og-cover.svg',
          width: 1200,
          height: 630,
          alt: content.hero.portrait.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.ogTitle ?? seo.title,
      description: seo.ogDescription ?? seo.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    verification: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION
      ? { yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION }
      : undefined,
  };
}

/**
 * Микроразметка Person + ItemList публикаций. Публикации отдаём как ссылки на
 * первоисточник: полных текстов на сайте нет, дублировать контент нельзя.
 */
export function buildStructuredData(content: SiteContent) {
  const path = localePath(content.locale);
  const pageUrl = absoluteUrl(path);

  const person = {
    '@type': 'Person',
    '@id': `${getSiteUrl()}/#person`,
    name: content.structuredData.name,
    jobTitle: content.structuredData.jobTitle,
    description: content.structuredData.description,
    url: pageUrl,
    image: absoluteUrl(content.hero.portrait.src),
    knowsAbout: content.about.expertise.items.map((item) => item.title),
    sameAs: content.structuredData.sameAs,
    contactPoint: content.contacts.items
      .filter((item) => item.kind === 'phone' || item.kind === 'email')
      .map((item) => ({
        '@type': 'ContactPoint',
        contactType: item.label,
        ...(item.kind === 'phone'
          ? { telephone: item.href.replace('tel:', '') }
          : { email: item.href.replace('mailto:', '') }),
      })),
  };

  const publications = {
    '@type': 'ItemList',
    name: content.publications.heading,
    itemListElement: content.publications.items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Article',
        headline: item.title,
        abstract: item.lead,
        datePublished: item.date,
        url: item.url,
        image: absoluteUrl(item.cover.src),
        author: { '@id': `${getSiteUrl()}/#person` },
        publisher: { '@type': 'Organization', name: item.source },
      },
    })),
  };

  const webPage = {
    '@type': 'WebPage',
    '@id': `${pageUrl}#webpage`,
    url: pageUrl,
    name: content.seo.title,
    description: content.seo.description,
    inLanguage: HREFLANG[content.locale],
    about: { '@id': `${getSiteUrl()}/#person` },
  };

  return {
    '@context': 'https://schema.org',
    '@graph': [person, webPage, publications],
  };
}
