import type { ReactNode } from 'react';
import { AttributionCapture } from './AttributionCapture';
import { ConsentManager } from './ConsentManager';
import { CursorDot } from './CursorDot';
import { Footer } from './Footer';
import { Header } from './Header';
import { Motion } from './Motion';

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
      <Motion />
      <AttributionCapture />
      <CursorDot />
      <Header tone={headerTone} />
      <main id="main" className={headerTone === 'light' ? 'pt-[4.25rem]' : undefined}>
        {children}
      </main>
      <Footer />
      <ConsentManager />
    </>
  );
}
