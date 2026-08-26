import Image from 'next/image';

import type { Locale, PublicationsContent } from '@/lib/types';
import { SectionHeading } from './SectionHeading';

const DATE_LOCALE: Record<Locale, string> = {
  ru: 'ru-RU',
  en: 'en-GB',
};

function formatDate(iso: string, locale: Locale): string {
  const parsed = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return new Intl.DateTimeFormat(DATE_LOCALE[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed);
}

/**
 * Блок 3 — витрина экспертности. Полные тексты статей на сайт не выкладываются
 * (иначе неуникальный контент), поэтому карточка даёт обложку, кликабельный
 * заголовок, уникальный лид-абзац и прямую ссылку на первоисточник.
 */
export function Publications({
  content,
  locale,
}: {
  content: PublicationsContent;
  locale: Locale;
}) {
  return (
    <section
      id="publications"
      className="scroll-mt-24 bg-paper-tinted py-20 lg:py-section"
    >
      <div className="container-page">
        <SectionHeading eyebrow={content.eyebrow} heading={content.heading} intro={content.intro} />

        <ul className="mt-14 grid gap-px border border-paper-line bg-paper-line sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item) => (
            <li key={item.id} className="flex flex-col bg-paper">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={-1}
                aria-hidden="true"
                className="block overflow-hidden border-b border-paper-line"
              >
                <Image
                  src={item.cover.src}
                  alt=""
                  width={item.cover.width}
                  height={item.cover.height}
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                  className="aspect-16/10 w-full object-cover"
                />
              </a>

              <div className="flex flex-1 flex-col p-6 lg:p-7">
                <p className="flex items-center gap-3 text-[0.6875rem] font-semibold tracking-[0.14em] text-ink-muted uppercase">
                  <span className="text-navy">{item.source}</span>
                  <span aria-hidden="true" className="h-px w-4 bg-paper-line" />
                  <time dateTime={item.date} className="font-medium tracking-normal normal-case">
                    {formatDate(item.date, locale)}
                  </time>
                </p>

                <h3 className="mt-4 font-serif text-xl leading-snug text-ink">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-navy hover:underline hover:decoration-brass hover:decoration-1 hover:underline-offset-4"
                  >
                    {item.title}
                  </a>
                </h3>

                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">{item.lead}</p>

                <p className="mt-6">
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[0.8125rem] font-semibold text-navy transition-colors hover:text-brass"
                  >
                    {item.ctaLabel}
                    <span
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5"
                    >
                      &#8599;
                    </span>
                  </a>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
