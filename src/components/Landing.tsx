import { getContent } from '@/lib/content';
import { buildStructuredData } from '@/lib/seo';
import type { Locale } from '@/lib/types';
import { About } from './About';
import { Contacts } from './Contacts';
import { Hero } from './Hero';
import { Publications } from './Publications';
import { SiteHeader } from './SiteHeader';

/**
 * Одностраничный лендинг целиком. Обе языковые версии рендерят один и тот же
 * компонент — различается только документ контента.
 */
export function Landing({ locale }: { locale: Locale }) {
  const content = getContent(locale);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildStructuredData(content)) }}
      />

      <SiteHeader content={content} />

      <main>
        <Hero content={content.hero} />
        <About content={content.about} />
        <Publications content={content.publications} locale={locale} />
      </main>

      <Contacts content={content.contacts} />
    </>
  );
}
