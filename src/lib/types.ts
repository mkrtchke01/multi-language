/**
 * Единая схема контента сайта.
 *
 * Все тексты лендинга описаны здесь и хранятся в `content/ru.json` и
 * `content/en.json`. Будущая админ-панель редактирует именно эти документы —
 * рендеринг обращается к контенту только через `src/lib/content.ts`, поэтому
 * источник данных (файл, БД, headless CMS) можно заменить, не трогая вёрстку.
 */

export const LOCALES = ['ru', 'en'] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'ru';

export interface SeoContent {
  /** <title> страницы. */
  title: string;
  /** meta description, 150–160 символов. */
  description: string;
  /** Ключевые фразы через запятую (для Яндекса всё ещё имеет вес). */
  keywords: string;
  /** Подпись под ссылкой в соцсетях, если отличается от description. */
  ogTitle?: string;
  ogDescription?: string;
}

export interface NavItem {
  /** Идентификатор секции без «#». */
  target: string;
  label: string;
}

export interface HeroContent {
  /** Единственный H1 страницы. ФИО полностью — основной SEO-запрос. */
  heading: string;
  /** Строка-позиционирование под именем. */
  role: string;
  /** Краткое позиционирование, 1–2 предложения. */
  summary: string;
  /** Портретное фото. */
  portrait: ImageContent;
  /** Маркеры под подзаголовком (по 2–4 слова). */
  tags: string[];
  primaryAction: LinkContent;
  secondaryAction: LinkContent;
}

export interface ImageContent {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface LinkContent {
  label: string;
  href: string;
}

export interface FactContent {
  /** Цифра или короткий показатель. */
  value: string;
  /** Расшифровка показателя. */
  label: string;
}

export interface AboutContent {
  eyebrow: string;
  heading: string;
  /** Абзацы «сухой выжимки» опыта. */
  paragraphs: string[];
  /** 3–4 буллита с ключевыми цифрами. */
  facts: FactContent[];
  expertise: {
    heading: string;
    items: { title: string; description: string }[];
  };
}

export interface PublicationContent {
  /** Стабильный ключ записи — нужен админ-панели для сортировки и правок. */
  id: string;
  title: string;
  /** Уникальный лид-абзац на 3–4 предложения, написанный для сайта. */
  lead: string;
  /** Название издания. */
  source: string;
  /** Дата публикации в формате YYYY-MM-DD. */
  date: string;
  /** Прямая ссылка на первоисточник. */
  url: string;
  /** Подпись кнопки-ссылки, например «Читать на VC.ru». */
  ctaLabel: string;
  cover: ImageContent;
}

export interface PublicationsContent {
  eyebrow: string;
  heading: string;
  intro: string;
  items: PublicationContent[];
}

export interface ContactItem {
  /** Тип контакта — определяет иконку. */
  kind: 'phone' | 'email' | 'telegram';
  label: string;
  /** Отображаемое значение. */
  value: string;
  /** tel:, mailto: или https://t.me/… */
  href: string;
}

export interface ContactsContent {
  eyebrow: string;
  heading: string;
  intro: string;
  items: ContactItem[];
  profiles: {
    heading: string;
    items: LinkContent[];
  };
  copyright: string;
}

export interface LanguageSwitcherContent {
  /** Подпись переключателя для скринридеров. */
  ariaLabel: string;
  ru: string;
  en: string;
}

export interface SiteContent {
  locale: Locale;
  seo: SeoContent;
  nav: {
    /** Короткая подпись бренда в шапке. */
    brand: string;
    items: NavItem[];
  };
  languageSwitcher: LanguageSwitcherContent;
  hero: HeroContent;
  about: AboutContent;
  publications: PublicationsContent;
  contacts: ContactsContent;
  /** Данные для микроразметки Person (schema.org). */
  structuredData: {
    name: string;
    jobTitle: string;
    description: string;
    sameAs: string[];
  };
}
