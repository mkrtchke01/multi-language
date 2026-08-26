import type { MetadataRoute } from 'next';

import { absoluteUrl } from '@/lib/content';

/**
 * Ничего не закрываем от индексации: сайт целиком должен попадать в выдачу.
 * Директиву Host не используем: Яндекс отказался от неё, склейку зеркал
 * решает 301-редирект и canonical.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: absoluteUrl('/sitemap.xml'),
  };
}
