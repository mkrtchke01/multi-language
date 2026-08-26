import type { ContactItem, ContactsContent } from '@/lib/types';
import { SectionHeading } from './SectionHeading';

/** Иконки контактов — инлайн-SVG, чтобы не тянуть внешние зависимости. */
function ContactIcon({ kind }: { kind: ContactItem['kind'] }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    'aria-hidden': true,
  };

  if (kind === 'phone') {
    return (
      <svg {...common}>
        <path d="M6.5 3h3l1.5 4-2 1.5a11 11 0 0 0 6.5 6.5L17 13l4 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3 5.2A2 2 0 0 1 5 3Z" />
      </svg>
    );
  }

  if (kind === 'email') {
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="1.5" />
        <path d="m3.5 6.5 8.5 6 8.5-6" />
      </svg>
    );
  }

  return (
    <svg {...common}>
      <path d="M21 4.5 3.6 11.2c-.8.3-.8 1.4 0 1.7l3.9 1.3 1.5 4.6c.2.8 1.3.9 1.8.3l2.1-2.6 4 3c.7.5 1.7.1 1.9-.7L21.9 5.6c.2-.9-.6-1.5-1.4-1.1Z" />
      <path d="m8 14.2 9.5-6.7-6.2 7.6" />
    </svg>
  );
}

/**
 * Блок 4 — подвал. Только прямые контакты: форм обратной связи нет, поэтому
 * политика обработки персональных данных сайту не требуется.
 */
export function Contacts({ content }: { content: ContactsContent }) {
  return (
    /*
      Подвал — последний блок страницы, поэтому его высота решает, сможет ли
      браузер довести анкорь «#contacts» до конца. Если блок ниже экрана,
      скролл упирается в низ документа и над подвалом остаётся полоса
      предыдущей секции. min-height ровно на «экран минус шапка» делает нужную
      позицию достижимой, и полоса исчезает.
    */
    <footer
      id="contacts"
      className="flex min-h-[calc(100svh-4rem-1px)] flex-col bg-navy text-white"
    >
      <div className="container-page flex flex-1 flex-col py-20 lg:py-section">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading
            eyebrow={content.eyebrow}
            heading={content.heading}
            intro={content.intro}
            tone="dark"
          />

          <div>
            <ul className="grid gap-px border border-navy-line bg-navy-line sm:grid-cols-3">
              {content.items.map((item) => (
                <li key={item.kind} className="bg-navy px-6 py-7">
                  <p className="flex items-center gap-2.5 text-[0.6875rem] font-semibold tracking-[0.14em] text-brass-light uppercase">
                    <ContactIcon kind={item.kind} />
                    {item.label}
                  </p>
                  <p className="mt-3">
                    <a
                      href={item.href}
                      {...(item.kind === 'telegram'
                        ? { target: '_blank', rel: 'noopener noreferrer' }
                        : {})}
                      className="font-serif text-lg break-words text-white transition-colors hover:text-brass-light"
                    >
                      {item.value}
                    </a>
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-10">
              <h3 className="eyebrow text-white/60">
                <span aria-hidden="true" className="h-px w-8 bg-brass" />
                {content.profiles.heading}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                {content.profiles.items.map((profile) => (
                  <li key={profile.label}>
                    <a
                      href={profile.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-white/80 underline decoration-navy-line decoration-1 underline-offset-4 transition-colors hover:text-white hover:decoration-brass"
                    >
                      {profile.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/*
          mt-auto прижимает копирайт к низу растянутого подвала, pt-16 держит
          минимальный отступ от контактов, когда растягивать нечего.
        */}
        <div className="mt-auto pt-16">
          <p className="border-t border-navy-line pt-8 text-xs tracking-wide text-white/55">
            {content.copyright}
          </p>
        </div>
      </div>
    </footer>
  );
}
