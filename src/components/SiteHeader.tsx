import { LanguageSwitcher } from './LanguageSwitcher';
import type { SiteContent } from '@/lib/types';

/**
 * Шапка приклеена к верху и всегда тёмная — так она сливается с hero-блоком и
 * не требует ни клиентского JS, ни бургер-меню на одностраничнике.
 */
export function SiteHeader({ content }: { content: SiteContent }) {
  return (
    <header className="sticky top-0 z-50 border-b border-navy-line/70 bg-navy-deep/95 backdrop-blur-sm">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <a
          href="#top"
          className="font-serif text-base tracking-wide text-white transition-opacity hover:opacity-80"
        >
          {content.nav.brand}
        </a>

        <div className="flex items-center gap-6 md:gap-10">
          <nav aria-label={content.nav.brand} className="hidden sm:block">
            <ul className="flex items-center gap-6 text-[0.75rem] font-medium tracking-[0.1em] uppercase md:gap-8">
              {content.nav.items.map((item) => (
                <li key={item.target}>
                  <a
                    href={`#${item.target}`}
                    className="text-white/65 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageSwitcher locale={content.locale} content={content.languageSwitcher} />
        </div>
      </div>
    </header>
  );
}
