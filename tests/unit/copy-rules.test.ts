import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Automated check of CONTENT.md section 4 (copy anti-slop rules) and "no prices".
// Scans the files that carry visitor-facing copy. Comments are ignored.
function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

const FILES = [
  ...walk('src/components'),
  ...walk('src/app'),
  'src/config/capabilities.ts',
  'src/config/cities.ts',
].filter((f) => {
  const p = f.split('\\').join('/');
  return /\.tsx?$/.test(p) && !p.endsWith('.dev.tsx') && !p.includes('/dev/');
});

const BANNED = new Set([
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
]);

const EM_DASH = String.fromCharCode(0x2014);

/** Whole words only: "real" is caught, "realm" and "real-time" are not. */
export function bannedWords(text: string): string[] {
  // "Real estate" is an industry name, not the banned filler word.
  const words =
    text
      .toLowerCase()
      .split('real estate')
      .join('realestate')
      .match(/[a-z0-9_-]+/g) ?? [];
  return [...new Set(words.filter((w) => BANNED.has(w)))];
}

export function hasNotButConstruction(text: string): boolean {
  return /\bnot\b[^.<>{}]{0,60}\bbut\b/i.test(text);
}

export function hasPrice(text: string): boolean {
  return /(₦|\$|USD|NGN)\s?\d/.test(text);
}

function visibleText(path: string) {
  return readFileSync(path, 'utf8')
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, '')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split('\n')
    .filter((l) => !/^\s*\/\//.test(l))
    .join('\n');
}

describe('the detectors themselves', () => {
  it('finds banned words as whole words, in any case', () => {
    expect(bannedWords('A Robust system. Seamless, and real.')).toEqual([
      'robust',
      'seamless',
      'real',
    ]);
    expect(bannedWords('Our solutions team is world-class')).toEqual(['solutions', 'world-class']);
  });
  it('does not flag look-alikes', () => {
    expect(bannedWords('realm, realistic, real-time, unlocked, quietly')).toEqual([]);
  });
  it('finds "not X, but Y"', () => {
    expect(hasNotButConstruction('It is not a website, but a system')).toBe(true);
    expect(hasNotButConstruction('We build systems. But we also run them.')).toBe(false);
  });
  it('finds prices', () => {
    expect(hasPrice('from $500')).toBe(true);
    expect(hasPrice('from ₦200,000')).toBe(true);
    expect(hasPrice('Plan in USD or NGN')).toBe(false);
  });
});

describe('copy rules', () => {
  for (const file of FILES) {
    const text = visibleText(file);
    it(`${file}: no em dashes`, () => expect(text.includes(EM_DASH)).toBe(false));
    it(`${file}: no banned words`, () => expect(bannedWords(text)).toEqual([]));
    it(`${file}: no "not X, but Y" constructions`, () => {
      expect(hasNotButConstruction(text)).toBe(false);
    });
    it(`${file}: no prices`, () => expect(hasPrice(text)).toBe(false));
  }
  it('scans at least the home sections', () => expect(FILES.length).toBeGreaterThan(8));
});
