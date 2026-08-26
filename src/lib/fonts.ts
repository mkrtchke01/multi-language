import { Inter, Source_Serif_4 } from 'next/font/google';

/** Основной текстовый гротеск. Латиница + кириллица. */
export const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  variable: '--font-inter',
});

/** Антиква для заголовков — даёт деловой, «печатный» тон. */
export const serifDisplay = Source_Serif_4({
  subsets: ['latin', 'cyrillic'],
  display: 'swap',
  weight: ['400', '600'],
  variable: '--font-serif-display',
});

export const fontClassName = `${inter.variable} ${serifDisplay.variable}`;
