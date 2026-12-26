import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Automated check of CONTENT.md section 4 (copy anti-slop rules) and "no prices".
// Scans the files that carry visitor-facing copy. Comments are ignored.
const FILES = [
  'src/app/page.tsx',
  'src/app/not-found.tsx',
  'src/config/capabilities.ts',
  'src/components/layout/Footer.tsx',
  'src/components/layout/MobileMenu.tsx',
  ...readdirSync('src/components/home').map((f) => join('src/components/home', f)),
].filter((f) => statSync(f).isFile());

const BANNED = [
  'real',
  'quiet',
  'seamless',
  'leverage',
  'unlock',
  'elevate',
  'empower',
  'robust',
  'cutting-edge',
  'innovative',
  'journey',
  'crafted',
  'game-changer',
  'next-level',
  'delve',
  'supercharge',
  'effortless',
  'world-class',
  'revolutionize',
  'synergy',
  'solutions',
  'passionate',
];

function visibleText(path: string) {
  return readFileSync(path, 'utf8')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .filter((l) => !/^\s*\/\//.test(l))
    .join('\n');
}

describe('copy rules', () => {
  for (const file of FILES) {
    const text = visibleText(file);
    it(`${file}: no em dashes`, () => expect(text).not.toContain('—'));
    it(`${file}: no banned words`, () => {
      const hits = BANNED.filter((w) => new RegExp(`(^|[^\w-])${w}([^\w-]|$)`, 'i').test(text));
      expect(hits).toEqual([]);
    });
    it(`${file}: no "not X, but Y" constructions`, () => {
      expect(/\bnot\b[^.<>{}]{0,60}\bbut\b/i.test(text)).toBe(false);
    });
    it(`${file}: no prices`, () => {
      expect(/(₦|\$|USD|NGN)\s?\d/.test(text)).toBe(false);
    });
  }
  it('scans at least the home sections', () => expect(FILES.length).toBeGreaterThan(8));
});
