'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ComponentProps, MouseEvent } from 'react';

/**
 * Link that also handles same-page anchors such as "/#faq". Next.js does not scroll again when the
 * address already ends in the same hash, so on the home page we scroll to the section ourselves,
 * every time. Other links behave as normal.
 */
export function NavLink({
  href,
  onClick,
  ...rest
}: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || !href.startsWith('/#') || pathname !== '/') return;
    const el = document.getElementById(href.slice(2));
    if (!el) return;
    e.preventDefault();
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Wait a frame so a closing menu can release its scroll lock first.
    requestAnimationFrame(() => {
      history.replaceState(null, '', href);
      el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    });
  };
  return <Link href={href} onClick={handle} {...rest} />;
}
