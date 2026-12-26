'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { navLinks } from '@/config/nav';
import { Container } from './Container';
import { MobileMenu } from './MobileMenu';

/**
 * Sticky header. Hides on scroll down, shows on scroll up, solid Paper once scrolled.
 * `tone="dark"` is for use over the dark hero (transparent until scrolled).
 */
export function Header({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const pathname = usePathname() ?? '/';
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenFor, setMenuOpenFor] = useState<string | null>(null);
  const lastY = useRef(0);

  // The menu is open only for the route it was opened on, so a route change closes it.
  const menuOpen = menuOpenFor === pathname;
  const closeMenu = useCallback(() => setMenuOpenFor(null), []);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (y > lastY.current && y > 120) setHidden(true);
      else if (y < lastY.current) setHidden(false);
      lastY.current = y;
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || tone === 'light';
  const dark = !solid && tone === 'dark';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-transform duration-300 ${
        hidden && !menuOpen ? '-translate-y-full' : 'translate-y-0'
      } ${solid ? 'bg-bg/95 text-ink backdrop-blur-0 shadow-[0_1px_0_var(--line)]' : 'bg-transparent text-d-text'} ${dark ? 'on-dark' : ''}`}
    >
      <Container className="flex h-16 items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label="Tavnit Technologies, home"
          className="font-display text-2xl font-bold tracking-tight"
        >
          Tavnit
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-10 md:flex">
          {navLinks.map((l) => {
            const active = pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? 'page' : undefined}
                className={`py-2 text-[0.9375rem] font-medium underline-offset-[10px] decoration-[1.5px] transition-colors ${
                  active
                    ? 'underline decoration-accent'
                    : 'hover:underline hover:decoration-line-strong'
                } ${dark && active ? 'decoration-d-accent' : ''}`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center justify-end">
          {/* The nav's single outlined control (DESIGN.md section 4). */}
          <Link
            href="/start/"
            className={`hidden min-h-11 items-center rounded-[6px] border px-5 text-[0.9375rem] font-medium transition-colors md:inline-flex ${
              dark
                ? 'border-d-text/60 hover:border-d-text hover:bg-d-text hover:text-ink'
                : 'border-ink hover:bg-ink hover:text-d-text'
            }`}
          >
            Talk to us
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpenFor(pathname)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="min-h-11 px-2 text-[0.9375rem] font-medium md:hidden"
          >
            Menu
          </button>
        </div>
      </Container>
      <MobileMenu open={menuOpen} onClose={closeMenu} currentPath={pathname} />
    </header>
  );
}
