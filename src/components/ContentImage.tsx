import Image, { type ImageProps } from 'next/image';

import type { ImageContent } from '@/lib/types';

type ContentImageProps = Omit<ImageProps, 'src' | 'alt' | 'width' | 'height'> & {
  image: ImageContent;
  /** Пустая строка — если картинка декоративная и дублирует соседний текст. */
  alt?: string;
};

/**
 * Картинка из контента.
 *
 * SVG сознательно не пропускаем через оптимизатор Next.js: вектору оптимизация
 * не нужна, а включённый ради него `dangerouslyAllowSVG` — лишняя поверхность
 * атаки (см. GHSA-q8wf-6r8g-63ch). Как только заглушки заменят на .jpg/.webp,
 * оптимизация включится сама — по расширению файла.
 */
export function ContentImage({ image, alt, ...rest }: ContentImageProps) {
  const isVector = image.src.toLowerCase().endsWith('.svg');

  return (
    <Image
      src={image.src}
      alt={alt ?? image.alt}
      width={image.width}
      height={image.height}
      unoptimized={isVector}
      {...rest}
    />
  );
}
