/** Заголовок секции: надзаголовок с брассовой линией + H2. */
export function SectionHeading({
  eyebrow,
  heading,
  intro,
  tone = 'light',
}: {
  eyebrow: string;
  heading: string;
  intro?: string;
  tone?: 'light' | 'dark';
}) {
  const isDark = tone === 'dark';

  return (
    <div>
      <p className={isDark ? 'eyebrow text-brass-light' : 'eyebrow text-ink-muted'}>
        <span aria-hidden="true" className="h-px w-8 bg-brass" />
        {eyebrow}
      </p>
      <h2
        className={
          isDark
            ? 'mt-5 font-serif text-3xl leading-tight text-balance text-white sm:text-4xl'
            : 'mt-5 font-serif text-3xl leading-tight text-balance text-ink sm:text-4xl'
        }
      >
        {heading}
      </h2>
      {intro ? (
        <p
          className={
            isDark
              ? 'mt-5 max-w-2xl text-base leading-relaxed text-white/70'
              : 'mt-5 max-w-2xl text-base leading-relaxed text-ink-muted'
          }
        >
          {intro}
        </p>
      ) : null}
    </div>
  );
}
