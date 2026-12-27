'use client';

import { useEffect } from 'react';
import { captureAttribution } from '@/lib/attribution';

/** Runs once per visit on whichever page the visitor lands on. Renders nothing. */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution();
  }, []);
  return null;
}
