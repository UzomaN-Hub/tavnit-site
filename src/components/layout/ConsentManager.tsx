'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { applyConsent, track } from '@/lib/analytics';
import type { EventName } from '@/lib/analytics';
import { OPEN_SETTINGS_EVENT, readConsent, saveConsent } from '@/lib/consent';
import type { Consent } from '@/lib/consent';

const bannerButton =
  'h-8 rounded-[6px] border border-d-text/50 px-3 text-[0.8125rem] font-medium text-d-text transition-colors duration-200 hover:bg-d-text hover:text-ink';

/**
 * Cookie banner, settings dialog, tag loading and link-click events.
 * Nothing third party loads until the visitor chooses (Consent Mode v2 starts denied).
 */
export function ConsentManager({ openOnMount = false }: { openOnMount?: boolean }) {
  const [ready, setReady] = useState(false);
  const [choice, setChoice] = useState<Consent | null>(null);
  const [panel, setPanel] = useState({ analytics: false, marketing: false });
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const saved = readConsent();
    // Reading sessionStorage is only possible after mount, so state is set here.
    /* eslint-disable react-hooks/set-state-in-effect */
    setChoice(saved);
    if (saved) setPanel(saved);
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
    applyConsent(saved);
    if (openOnMount) dialog.current?.showModal();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const decide = useCallback((c: Consent) => {
    saveConsent(c);
    setChoice(c);
    setPanel(c);
    applyConsent(c);
    dialog.current?.close();
  }, []);

  useEffect(() => {
    const open = () => dialog.current?.showModal();
    window.addEventListener(OPEN_SETTINGS_EVENT, open);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open);
  }, []);

  // WhatsApp, phone and email link clicks
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href]');
      if (!a) return;
      const href = a.getAttribute('href') ?? '';
      let name: EventName | null = null;
      if (/^https:\/\/wa\.me\//.test(href)) name = 'whatsapp_click';
      else if (href.startsWith('tel:')) name = 'phone_click';
      else if (href.startsWith('mailto:')) name = 'email_click';
      if (name) track(name, readConsent());
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <>
      {ready && !choice ? (
        <section
          aria-label="Cookie choice"
          className="hero-bg on-dark fixed inset-x-3 bottom-3 z-50 overflow-hidden rounded-[8px] border border-d-text/15 px-4 py-3 text-d-text shadow-lg sm:right-auto sm:max-w-sm md:bottom-5 md:left-5"
        >
          <p className="text-[0.8125rem] leading-snug text-d-text/90">
            We use a few cookies to see how the site is used and to measure our ads. Nothing
            optional runs until you choose.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <button
              type="button"
              className={bannerButton}
              onClick={() => decide({ analytics: true, marketing: true })}
            >
              Accept all
            </button>
            <button
              type="button"
              className={bannerButton}
              onClick={() => decide({ analytics: false, marketing: false })}
            >
              Reject all
            </button>
            <button
              type="button"
              className="px-1 py-1 text-[0.8125rem] text-d-text/80 underline underline-offset-4 hover:text-d-text hover:no-underline"
              onClick={() => dialog.current?.showModal()}
            >
              Manage cookie settings
            </button>
          </div>
        </section>
      ) : null}

      <dialog
        ref={dialog}
        aria-labelledby="cookie-title"
        className="m-auto w-[min(92vw,34rem)] rounded-[8px] border border-line-strong bg-surface p-6 text-ink backdrop:bg-black/50"
      >
        <h2 id="cookie-title" className="h3">
          Cookie settings
        </h2>
        <p className="mt-2 text-sm text-muted">
          Choose which cookies we may use. You can change this at any time from the footer.
        </p>
        <div className="mt-5 flex flex-col gap-5">
          <Checkbox
            checked
            disabled
            readOnly
            label={
              <>
                <strong>Necessary.</strong> Remembers this choice and keeps the spam check working.
                Always on.
              </>
            }
          />
          <Checkbox
            checked={panel.analytics}
            onChange={(e) => setPanel((p) => ({ ...p, analytics: e.target.checked }))}
            label={
              <>
                <strong>Analytics.</strong> Google Analytics, to see which pages are useful.
              </>
            }
          />
          <Checkbox
            checked={panel.marketing}
            onChange={(e) => setPanel((p) => ({ ...p, marketing: e.target.checked }))}
            label={
              <>
                <strong>Marketing.</strong> Google Ads and Meta, to measure our advertising.
              </>
            }
          />
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button onClick={() => decide(panel)}>Save choice</Button>
          <Button variant="outline" onClick={() => dialog.current?.close()}>
            Cancel
          </Button>
        </div>
      </dialog>
    </>
  );
}
