import { describe, it, expect } from 'vitest';
import {
  pricing,
  getPricing,
  DEFAULT_COUNTRY,
  DEFAULT_PRICING
} from '../src/pricing-data.js';

describe('pricing data', () => {
  it('defaults to India', () => {
    expect(DEFAULT_COUNTRY).toBe('IN');
    expect(DEFAULT_PRICING).toBe(pricing.IN);
  });

  it('exposes a symbol and every plan key for each country', () => {
    Object.entries(pricing).forEach(([code, p]) => {
      expect(p.symbol, code).toBeTruthy();
      ['p1', 'p2', 'p3', 'w1', 'w2', 'w3'].forEach(key => {
        expect(p[key], `${code}.${key}`).toMatch(/^[\d,]+$/);
      });
    });
  });

  it('prices tiers in ascending order within each country', () => {
    const toNumber = v => Number(v.replace(/,/g, ''));
    Object.entries(pricing).forEach(([code, p]) => {
      expect(toNumber(p.p1), code).toBeLessThan(toNumber(p.p2));
      expect(toNumber(p.p2), code).toBeLessThan(toNumber(p.p3));
      expect(toNumber(p.w1), code).toBeLessThan(toNumber(p.w2));
      expect(toNumber(p.w2), code).toBeLessThan(toNumber(p.w3));
    });
  });

  describe('getPricing', () => {
    it('returns the country table when known', () => {
      expect(getPricing('GB')).toBe(pricing.GB);
    });

    it('falls back to India for unknown or missing codes', () => {
      expect(getPricing('FR')).toBe(pricing.IN);
      expect(getPricing(undefined)).toBe(pricing.IN);
      expect(getPricing('')).toBe(pricing.IN);
    });
  });
});
