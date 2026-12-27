'use client';

import { useEffect } from 'react';
import { track } from '@/lib/analytics';
import { readConsent } from '@/lib/consent';

/** Fires the lead conversion once per real submission. A reload finds no flag and sends nothing. */
export function LeadEvent() {
  useEffect(() => {
    let id: string | null = null;
    try {
      id = sessionStorage.getItem('tavnit.lead');
      if (id) sessionStorage.removeItem('tavnit.lead');
    } catch {
      /* storage unavailable */
    }
    if (id) track('generate_lead', readConsent(), { eventId: id });
  }, []);
  return null;
}
