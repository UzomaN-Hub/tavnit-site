// First-touch attribution: remembers where a visitor came from for this browser session, so the
// enquiry can say which ad or page brought them. Stored in sessionStorage only (first party).
const KEY = 'tavnit.attribution';
const FIELDS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;

export type Attribution = Partial<Record<(typeof FIELDS)[number] | 'landing' | 'referrer', string>>;

export function captureAttribution(): void {
  try {
    if (sessionStorage.getItem(KEY)) return;
    const params = new URLSearchParams(window.location.search);
    const data: Attribution = { landing: window.location.pathname };
    for (const f of FIELDS) {
      const v = params.get(f);
      if (v) data[f] = v.slice(0, 120);
    }
    if (document.referrer) {
      try {
        const ref = new URL(document.referrer);
        if (ref.origin !== window.location.origin) data.referrer = ref.origin;
      } catch {
        /* ignore malformed referrer */
      }
    }
    sessionStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    /* storage unavailable: attribution is optional */
  }
}

export function readAttribution(): Attribution | undefined {
  try {
    const raw = sessionStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as Attribution) : undefined;
  } catch {
    return undefined;
  }
}
