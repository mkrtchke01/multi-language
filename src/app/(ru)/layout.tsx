import type { Metadata, Viewport } from 'next';

import '../globals.css';
import { Document } from '@/components/Document';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata('ru');

export const viewport: Viewport = {
  themeColor: '#101d2e',
  width: 'device-width',
  initialScale: 1,
};

/** Корневая раскладка русской версии — живёт по адресу «/». */
export default function RussianRootLayout({ children }: { children: React.ReactNode }) {
  return <Document locale="ru">{children}</Document>;
}
