import type { Metadata } from 'next';
import { Showcase } from './Showcase';

export const metadata: Metadata = {
  title: 'Components (private)',
  robots: { index: false, follow: false },
};

// Private page. next.config.mjs only registers `*.dev.tsx` as routes during `next dev`
// or when a build sets DEV_PAGES=1 (used by the component tests). In a normal production
// build this route does not exist at all, so the server answers 404.
export default function Page() {
  return <Showcase />;
}
