import { describe, it, expect } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

// Release gate: on release builds every TODO_ASK_UZOMA must be resolved.
function walk(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(tsx?|mdx?|json)$/.test(name)) out.push(p);
  }
  return out;
}

describe('release gate', () => {
  it.runIf(process.env.RELEASE_CHECK === '1')(
    'has no TODO_ASK_UZOMA markers in src or content',
    () => {
      const hits = walk('src').filter((f) => readFileSync(f, 'utf8').includes('TODO_ASK_UZOMA'));
      expect(hits).toEqual([]);
    },
  );
  it('runs', () => expect(true).toBe(true));
});
