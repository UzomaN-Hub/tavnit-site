type Props = {
  /** File stem in public/images, for example "circuit" (made by `pnpm images`). */
  name: string;
  width: number;
  height: number;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  /** Widths made by `pnpm images` for this file (see scripts/optimize-images.mjs). */
  widths?: readonly number[];
};

/** AVIF with WebP fallback, responsive srcset, explicit size (no layout shift). */
export function Picture({
  name,
  width,
  height,
  alt,
  sizes = '100vw',
  priority = false,
  className = '',
  widths = [640, 1024],
}: Props) {
  const set = (ext: string) => widths.map((w) => `/images/${name}-${w}.${ext} ${w}w`).join(', ');
  return (
    <picture>
      <source type="image/avif" srcSet={set('avif')} sizes={sizes} />
      <source type="image/webp" srcSet={set('webp')} sizes={sizes} />
      <img
        src={`/images/${name}-${widths[Math.floor((widths.length - 1) / 2)]}.webp`}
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
