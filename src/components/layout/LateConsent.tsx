'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { OPEN_SETTINGS_EVENT } from '@/lib/consent';

// The banner code is a separate chunk. It loads on the visitor's first interaction, or after nine
// seconds, so it never competes with the first paint and never becomes the page's largest paint.
// Nothing optional runs before a choice, so showing the banner a little later breaks no rule.
const ConsentManager = dynamic(() => import('./ConsentManager').then((m) => m.ConsentManager), {
  ssr: false,
});

const FIRST_INTERACTION = [
  'pointermove',
  'pointerdown',
  'scroll',
  'keydown',
  'touchstart',
] as const;

export function LateConsent() {
  const [go, setGo] = useState(false);
  const [openNow, setOpenNow] = useState(false);

  useEffect(() => {
    const start = () => setGo(true);
    const timer = window.setTimeout(start, 9000);
    for (const e of FIRST_INTERACTION)
      window.addEventListener(e, start, { once: true, passive: true });
    // A click on "Cookie settings" before the code has loaded loads it and opens the dialog.
    const early = () => {
      setOpenNow(true);
      setGo(true);
    };
    window.addEventListener(OPEN_SETTINGS_EVENT, early);
    return () => {
      window.clearTimeout(timer);
      for (const e of FIRST_INTERACTION) window.removeEventListener(e, start);
      window.removeEventListener(OPEN_SETTINGS_EVENT, early);
    };
  }, []);

  return go ? <ConsentManager openOnMount={openNow} /> : null;
}
