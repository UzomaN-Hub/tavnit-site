'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { OPEN_SETTINGS_EVENT } from '@/lib/consent';

// The banner code is a separate chunk, fetched only once the page has loaded and gone idle,
// so it never competes with the first paint or the hero.
const ConsentManager = dynamic(() => import('./ConsentManager').then((m) => m.ConsentManager), {
  ssr: false,
});

export function LateConsent() {
  const [go, setGo] = useState(false);
  const [openNow, setOpenNow] = useState(false);
  useEffect(() => {
    const start = () => setGo(true);
    const ric = (
      window as Window & { requestIdleCallback?: (cb: () => void, o?: object) => number }
    ).requestIdleCallback;
    const run = () => (ric ? ric(start, { timeout: 2500 }) : window.setTimeout(start, 1500));
    if (document.readyState === 'complete') run();
    else window.addEventListener('load', run, { once: true });
    // A click on "Cookie settings" before the code has loaded loads it and opens the dialog.
    const early = () => {
      setOpenNow(true);
      setGo(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, early);
    return () => {
      window.removeEventListener('load', run);
      window.removeEventListener(OPEN_SETTINGS_EVENT, early);
    };
  }, []);
  return go ? <ConsentManager openOnMount={openNow} /> : null;
}
