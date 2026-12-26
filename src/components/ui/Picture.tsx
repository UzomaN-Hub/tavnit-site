type Props = {
  /** File stem in public/images, for example "circuit" (made by `pnpm images`). */
  name: string;
  width: number;
  height: number;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
};

const WIDTHS = [640, 1024, 1600];

/** AVIF with WebP fallback, responsive srcset, explicit size (no layout shift). */
export function Picture({ name, width, height, alt, sizes = '100vw', priority = false, className = '' }: Props) {
  const set = (ext: string) => WIDTHS.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/images/${name}-1024.webp`}
        alt={alt}
        width={width}
        height={height}
        sizes={sizes}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : undefined}
        className={className}
      />
    </picture>
  );
}
