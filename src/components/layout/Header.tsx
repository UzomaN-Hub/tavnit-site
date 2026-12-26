'use client';

import { NavLink } from './NavLink';
import { usePathname } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { navLinks } from '@/config/nav';
import { Button } from '@/components/ui/Button';
import { Container } from './Container';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

/**
 * Sticky header, always visible. Transparent over the dark hero, solid once the page scrolls.
 * `tone="dark"` is for pages that start with a dark hero.
 */
export function Header({ tone = 'light' }: { tone?: 'light' | 'dark' }) {
  const pathname = usePathname() ?? '/';
  const [scrolled, setScrolled] = useState(false);
  const [menuOpenFor, setMenuOpenFor] = useState<string | null>(null);

  // The menu is open only for the route it was opened on, so a route change closes it.
  const menuOpen = menuOpenFor === pathname;
  const closeMenu = useCallback(() => setMenuOpenFor(null), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const solid = scrolled || tone === 'light';
  const overDark = !solid && tone === 'dark';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow,height] duration-300 ${
        solid
          ? 'bg-bg/95 text-ink shadow-[0_1px_0_var(--line)] backdrop-blur-sm'
          : 'bg-transparent text-d-text'
      } ${overDark ? 'on-dark' : ''}`}
    >
      <Container
        className={`flex items-center justify-between transition-[height] duration-300 ${scrolled ? 'h-14' : 'h-[4.25rem]'}`}
      >
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-9 md:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.href}
              href={l.href}
              aria-current={pathname.startsWith(l.href) ? 'page' : undefined}
              className="nav-link"
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center justify-end gap-2">
          <span className="hidden md:inline-flex">
            <Button href="/start/" variant="nav" tone={overDark ? 'dark' : 'light'}>
              Talk to us
            </Button>
          </span>
          <button
            type="button"
            onClick={() => setMenuOpenFor(pathname)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="min-h-11 px-2 text-sm font-medium md:hidden"
          >
            Menu
          </button>
        </div>
      </Container>
      <MobileMenu open={menuOpen} onClose={closeMenu} currentPath={pathname} />
    </header>
  );
}
