import type { Metadata, Viewport } from 'next';

import '../globals.css';
import { Document } from '@/components/Document';
import { buildMetadata } from '@/lib/seo';

export const metadata: Metadata = buildMetadata('en');

export const viewport: Viewport = {
  themeColor: '#101d2e',
  width: 'device-width',
  initialScale: 1,
};

/** Корневая раскладка английской версии — живёт по адресу «/en». */
export default function EnglishRootLayout({ children }: { children: React.ReactNode }) {
  return <Document locale="en">{children}</Document>;
}
