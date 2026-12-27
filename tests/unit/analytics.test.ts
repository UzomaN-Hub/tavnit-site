import { describe, expect, it } from 'vitest';
import { googleConsentState, tagPlan } from '../../src/lib/analytics';
import { parseConsent, SIX_MONTHS_MS } from '../../src/lib/consent';

const ids = { ga4: 'G-1', ads: 'AW-1', meta: '99' };

describe('tag loading follows consent', () => {
  it('loads nothing before a choice', () => {
    expect(tagPlan(null, ids)).toEqual([]);
  });
  it('loads nothing after Reject all', () => {
    expect(tagPlan({ analytics: false, marketing: false }, ids)).toEqual([]);
  });
  it('analytics alone loads only Google Analytics, never Meta', () => {
    expect(tagPlan({ analytics: true, marketing: false }, ids)).toEqual(['google']);
  });
  it('marketing loads Google Ads and Meta', () => {
    expect(tagPlan({ analytics: false, marketing: true }, ids)).toEqual(['google', 'meta']);
  });
  it('loads nothing when no IDs are configured', () => {
    expect(tagPlan({ analytics: true, marketing: true }, {})).toEqual([]);
  });
  it('maps choices to Consent Mode v2 states', () => {
    expect(googleConsentState({ analytics: true, marketing: false })).toEqual({
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
    });
  });
});

describe('stored choice', () => {
  const now = 1_800_000_000_000;
  const stored = (savedAt: number) =>
    JSON.stringify({ analytics: true, marketing: false, savedAt });
  it('is remembered for six months', () => {
    expect(parseConsent(stored(now - 1000), now)).toEqual({ analytics: true, marketing: false });
  });
  it('expires after six months', () => {
    expect(parseConsent(stored(now - SIX_MONTHS_MS - 1), now)).toBeNull();
  });
  it('ignores damaged values', () => {
    expect(parseConsent('{nope', now)).toBeNull();
    expect(parseConsent(null, now)).toBeNull();
    expect(parseConsent(JSON.stringify({ analytics: 'yes' }), now)).toBeNull();
  });
});
