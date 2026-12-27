// Cookie choice, kept for this visit only (sessionStorage). A new visit asks again.
export type Consent = { analytics: boolean; marketing: boolean };
type Stored = Consent & { savedAt: number };

export const CONSENT_KEY = 'tavnit.consent';
export const CONSENT_EVENT = 'tavnit:consent';
export const OPEN_SETTINGS_EVENT = 'tavnit:open-cookie-settings';

export function parseConsent(raw: string | null): Consent | null {
  if (!raw) return null;
  try {
    const v = JSON.parse(raw) as Partial<Stored>;
    if (typeof v.analytics !== 'boolean' || typeof v.marketing !== 'boolean') return null;
    if (typeof v.savedAt !== 'number') return null;
    return { analytics: v.analytics, marketing: v.marketing };
  } catch {
    return null;
  }
}

export function readConsent(): Consent | null {
  try {
    return parseConsent(sessionStorage.getItem(CONSENT_KEY));
  } catch {
    return null;
  }
}

export function saveConsent(c: Consent): void {
  try {
    sessionStorage.setItem(CONSENT_KEY, JSON.stringify({ ...c, savedAt: Date.now() }));
  } catch {
    /* choice still applies for this page view */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: c }));
}

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}
