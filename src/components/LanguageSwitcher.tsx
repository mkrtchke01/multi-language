import Link from 'next/link';

import { localePath } from '@/lib/content';
import { LOCALES, type LanguageSwitcherContent, type Locale } from '@/lib/types';

/**
 * Лаконичный переключатель Рус/Eng. Это обычные ссылки на канонические адреса
 * языковых версий — переключение видно поисковикам и работает без JavaScript.
 */
export function LanguageSwitcher({
  locale,
  content,
}: {
  locale: Locale;
  content: LanguageSwitcherContent;
}) {
  return (
    <nav aria-label={content.ariaLabel} className="shrink-0">
      <ul className="flex items-center rounded-xs border border-navy-line/80 text-[0.6875rem] font-semibold tracking-[0.14em] uppercase">
        {LOCALES.map((item, index) => {
          const isActive = item === locale;
          return (
            <li key={item} className={index > 0 ? 'border-l border-navy-line/80' : undefined}>
              <Link
                href={localePath(item)}
                hrefLang={item}
                aria-current={isActive ? 'true' : undefined}
                className={
                  isActive
                    ? 'block bg-white/95 px-2.5 py-1.5 text-navy-deep'
                    : 'block px-2.5 py-1.5 text-white/55 transition-colors hover:text-white'
                }
              >
                {content[item]}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
