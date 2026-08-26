import type { AboutContent } from '@/lib/types';
import { SectionHeading } from './SectionHeading';

/** Блок 2 — «Обо мне / Твёрдые факты»: выжимка опыта, цифры, направления. */
export function About({ content }: { content: AboutContent }) {
  return (
    <section id="about" className="scroll-mt-24 border-b border-paper-line py-20 lg:py-section">
      <div className="container-page">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <SectionHeading eyebrow={content.eyebrow} heading={content.heading} />

          <div>
            <div className="space-y-5 text-base leading-relaxed text-ink-soft sm:text-[1.0625rem]">
              {content.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-12 grid grid-cols-1 gap-px border border-paper-line bg-paper-line sm:grid-cols-2">
              {content.facts.map((fact) => (
                <div key={fact.label} className="bg-paper px-6 py-7">
                  <dt className="font-serif text-3xl leading-none text-navy sm:text-[2.25rem]">
                    {fact.value}
                  </dt>
                  <dd className="mt-3 text-sm leading-snug text-ink-muted">{fact.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-16 lg:mt-20">
          <h3 className="eyebrow text-ink-muted">
            <span aria-hidden="true" className="h-px w-8 bg-brass" />
            {content.expertise.heading}
          </h3>

          <ul className="mt-8 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {content.expertise.items.map((item) => (
              <li key={item.title} className="border-t border-navy/85 pt-5">
                <h4 className="font-serif text-lg text-ink">{item.title}</h4>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
