// Tag loading and event sending. Nothing here runs a third-party script unless the visitor consented
// to that category AND the matching public ID is configured.
import type { Consent } from './consent';

export type TagIds = { ga4?: string; ads?: string; meta?: string };

export const tagIds: TagIds = {
  ga4: process.env.NEXT_PUBLIC_GA4_ID || undefined,
  ads: process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || undefined,
  meta: process.env.NEXT_PUBLIC_META_PIXEL_ID || undefined,
};

/** Which third-party scripts may load for this consent. Pure, so it can be unit tested. */
export function tagPlan(consent: Consent | null, ids: TagIds): ('google' | 'meta')[] {
  const plan: ('google' | 'meta')[] = [];
  if (!consent) return plan;
  if ((consent.analytics && ids.ga4) || (consent.marketing && ids.ads)) plan.push('google');
  if (consent.marketing && ids.meta) plan.push('meta');
  return plan;
}

/** Google Consent Mode v2 values for a choice. */
export function googleConsentState(consent: Consent) {
  const a = consent.analytics ? 'granted' : 'denied';
  const m = consent.marketing ? 'granted' : 'denied';
  return { analytics_storage: a, ad_storage: m, ad_user_data: m, ad_personalization: m };
}

export type EventName =
  'generate_lead' | 'begin_lead_form' | 'whatsapp_click' | 'phone_click' | 'email_click';

const META_EVENT: Record<EventName, { name: string; custom?: boolean } | null> = {
  generate_lead: { name: 'Lead' },
  begin_lead_form: { name: 'BeginLeadForm', custom: true },
  whatsapp_click: { name: 'Contact' },
  phone_click: { name: 'Contact' },
  email_click: null,
};

type W = Window & {
  dataLayer?: unknown[];
  gtag?: (...a: unknown[]) => void;
  fbq?: (...a: unknown[]) => void;
};

const loaded = new Set<string>();

function inject(src: string) {
  const s = document.createElement('script');
  s.async = true;
  s.src = src;
  document.head.appendChild(s);
}

/** Sets Consent Mode defaults (all denied) and loads whatever the consent allows. Safe to call repeatedly. */
export function applyConsent(consent: Consent | null, ids: TagIds = tagIds): void {
  const w = window as W;
  w.dataLayer = w.dataLayer || [];
  if (!w.gtag) {
    w.gtag = function () {
      // gtag requires the real `arguments` object
      // eslint-disable-next-line prefer-rest-params
      (w.dataLayer as unknown[]).push(arguments);
    };
    w.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      wait_for_update: 500,
    });
  }
  if (!consent) return;
  w.gtag('consent', 'update', googleConsentState(consent));

  const plan = tagPlan(consent, ids);
  if (plan.includes('google') && !loaded.has('google')) {
    loaded.add('google');
    const first = ids.ga4 ?? ids.ads;
    inject(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(first ?? '')}`);
    w.gtag('js', new Date());
  }
  if (plan.includes('google')) {
    if (consent.analytics && ids.ga4) w.gtag('config', ids.ga4, { anonymize_ip: true });
    if (consent.marketing && ids.ads) w.gtag('config', ids.ads);
  }
  if (plan.includes('meta') && !loaded.has('meta') && ids.meta) {
    loaded.add('meta');
    inject('https://connect.facebook.net/en_US/fbevents.js');
    // The standard Meta stub: queues calls until fbevents.js arrives.
    const queue: unknown[][] = [];
    const fbq = ((...a: unknown[]) => queue.push(a)) as unknown as NonNullable<W['fbq']> & {
      queue?: unknown[][];
    };
    fbq.queue = queue;
    if (!w.fbq) w.fbq = fbq;
    w.fbq('init', ids.meta);
    w.fbq('track', 'PageView');
  }
}

/** Sends one conversion event to whichever tags are loaded. Does nothing without consent. */
export function track(
  event: EventName,
  consent: Consent | null,
  opts: { eventId?: string } = {},
  ids: TagIds = tagIds,
): void {
  if (!consent) return;
  const w = window as W;
  if (consent.analytics && ids.ga4 && w.gtag) w.gtag('event', event, { send_to: ids.ga4 });
  if (consent.marketing && ids.ads && w.gtag) {
    const label = process.env.NEXT_PUBLIC_GOOGLE_ADS_LABEL_LEAD;
    if (event === 'generate_lead' && label)
      w.gtag('event', 'conversion', { send_to: `${ids.ads}/${label}` });
  }
  const meta = META_EVENT[event];
  if (consent.marketing && ids.meta && w.fbq && meta) {
    w.fbq(
      meta.custom ? 'trackCustom' : 'track',
      meta.name,
      {},
      opts.eventId ? { eventID: opts.eventId } : {},
    );
  }
}
