import type { ReactNode } from 'react';
import { Footer } from './Footer';
import { Header } from './Header';

/** Header, main landmark and footer for every page. Dark header tone is for pages with a dark hero. */
export function SiteShell({
  children,
  headerTone = 'light',
}: {
  children: ReactNode;
  headerTone?: 'light' | 'dark';
}) {
  return (
    <>
      <Header tone={headerTone} />
      <main id="main" className={headerTone === 'light' ? 'pt-16' : undefined}>
        {children}
      </main>
      <Footer />
    </>
  );
}
