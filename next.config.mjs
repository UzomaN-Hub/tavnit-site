import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @param {string} phase */
export default function nextConfig(phase) {
  const withDevPages = phase === PHASE_DEVELOPMENT_SERVER || process.env.DEV_PAGES === '1';
  /** @type {import('next').NextConfig} */
  return {
    output: 'export',
    trailingSlash: true,
    images: { unoptimized: true },
    poweredByHeader: false,
    reactStrictMode: true,
    pageExtensions: withDevPages ? ['tsx', 'ts', 'dev.tsx'] : ['tsx', 'ts'],
  };
}
