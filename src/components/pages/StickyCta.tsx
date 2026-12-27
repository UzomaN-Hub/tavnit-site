'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { whatsappUrl } from '@/config/site';

/**
 * Mobile-only bar that appears once the visitor scrolls past the page hero (UX-FLOW.md).
 * Primary action plus a labelled WhatsApp button.
 */
export function StickyCta({ capability }: { capability?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.7);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-30 flex items-center gap-2 border-t border-line bg-bg/95 px-4 py-3 backdrop-blur-sm transition-transform duration-300 md:hidden ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
      aria-hidden={!show}
      {...(!show ? { inert: true } : {})}
    >
      <Button href={capability ? `/start/?capability=${capability}` : '/start/'} className="flex-1">
        Start a project
      </Button>
      <Button href={whatsappUrl()} variant="whatsapp">
        WhatsApp
      </Button>
    </div>
  );
}
