import Image from 'next/image';

import type { HeroContent } from '@/lib/types';

/**
 * Блок 1 — главный экран. Единственный H1 страницы содержит ФИО полностью:
 * это и есть основной поисковый запрос, под который выводится сайт.
 */
export function Hero({ content }: { content: HeroContent }) {
  return (
    <section id="top" className="relative overflow-hidden bg-navy text-white">
      <div className="container-page relative grid items-center gap-12 py-16 md:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-28">
        <div>
          <p className="eyebrow text-brass-light">
            <span aria-hidden="true" className="h-px w-8 bg-brass" />
            {content.role}
          </p>

          <h1 className="mt-6 font-serif text-[2.125rem] leading-[1.1] font-normal tracking-[-0.01em] text-balance sm:text-5xl lg:text-[3.5rem]">
            {content.heading}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            {content.summary}
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[0.75rem] font-medium tracking-[0.08em] text-white/55 uppercase">
            {content.tags.map((tag) => (
              <li key={tag} className="flex items-center gap-2">
                <span aria-hidden="true" className="size-1 bg-brass" />
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={content.primaryAction.href}
              className="inline-flex h-12 items-center justify-center bg-white px-7 text-[0.8125rem] font-semibold tracking-[0.08em] text-navy-deep uppercase transition-colors hover:bg-brass-light"
            >
              {content.primaryAction.label}
            </a>
            <a
              href={content.secondaryAction.href}
              className="inline-flex h-12 items-center justify-center border border-white/25 px-7 text-[0.8125rem] font-semibold tracking-[0.08em] text-white/85 uppercase transition-colors hover:border-white/60 hover:text-white"
            >
              {content.secondaryAction.label}
            </a>
          </div>
        </div>

        <div>
          <figure className="relative mx-auto w-full max-w-sm lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute -top-3 -right-3 bottom-3 left-3 border border-brass/45"
            />
            <Image
              src={content.portrait.src}
              alt={content.portrait.alt}
              width={content.portrait.width}
              height={content.portrait.height}
              priority
              sizes="(min-width: 1024px) 40vw, (min-width: 640px) 24rem, 100vw"
              className="relative aspect-4/5 w-full object-cover grayscale-[15%]"
            />
          </figure>
        </div>
      </div>
    </section>
  );
}
