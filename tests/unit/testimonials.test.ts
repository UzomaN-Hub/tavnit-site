import { describe, expect, it } from 'vitest';
import { testimonials } from '../../src/config/testimonials';

describe('testimonials', () => {
  it('each highlight is a sentence taken word for word from its quote', () => {
    for (const t of testimonials) expect(t.text.includes(t.highlight)).toBe(true);
  });
  it('has a company name and a quote for every entry', () => {
    for (const t of testimonials) {
      expect(t.company.length).toBeGreaterThan(1);
      expect(t.text.length).toBeGreaterThan(50);
    }
  });
});
