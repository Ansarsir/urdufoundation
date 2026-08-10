import { describe, it, expect, beforeEach } from 'vitest';
import {
  applyPricing,
  badgeText,
  showCurrencyBadge,
  setPricingForCountry,
  INDIA_BADGE,
  INTERNATIONAL_BADGE
} from '../src/pricing.js';
import { pricing } from '../src/pricing-data.js';

function setupDom() {
  document.body.innerHTML = `
    <span data-price="p1"></span>
    <span data-price="p2"></span>
    <span data-price="w3"></span>
    <div id="currency-badge" style="display:none"></div>
  `;
}

const priceTexts = () =>
  [...document.querySelectorAll('[data-price]')].map(el => el.innerHTML);

describe('applyPricing', () => {
  beforeEach(setupDom);

  it('writes symbol + amount into every [data-price] element', () => {
    applyPricing(pricing.US);
    expect(priceTexts()).toEqual(['$48', '$58', '$90']);
  });

  it('overwrites previously rendered prices', () => {
    applyPricing(pricing.IN);
    applyPricing(pricing.GB);
    expect(priceTexts()).toEqual(['£38', '£48', '£78']);
  });

  it('does nothing when the page has no priced elements', () => {
    document.body.innerHTML = '';
    expect(() => applyPricing(pricing.IN)).not.toThrow();
  });
});

describe('badgeText', () => {
  it('shows the India copy for Indian visitors', () => {
    expect(badgeText('IN')).toBe(INDIA_BADGE);
  });

  it('shows the international copy for everyone else', () => {
    expect(badgeText('GB')).toBe(INTERNATIONAL_BADGE);
    expect(badgeText(undefined)).toBe(INTERNATIONAL_BADGE);
  });
});

describe('showCurrencyBadge', () => {
  beforeEach(setupDom);

  it('reveals the badge with the matching copy', () => {
    showCurrencyBadge('CA');
    const badge = document.getElementById('currency-badge');
    expect(badge.innerHTML).toBe(INTERNATIONAL_BADGE);
    expect(badge.style.display).toBe('inline-flex');
  });

  it('is a no-op when the badge is absent', () => {
    document.body.innerHTML = '';
    expect(() => showCurrencyBadge('IN')).not.toThrow();
  });
});

describe('setPricingForCountry', () => {
  beforeEach(setupDom);

  it('renders prices and badge together', () => {
    setPricingForCountry('AE');
    expect(priceTexts()).toEqual(['AED176', 'AED213', 'AED330']);
    expect(document.getElementById('currency-badge').innerHTML).toBe(INTERNATIONAL_BADGE);
  });

  it('falls back to INR pricing for an unlisted country', () => {
    setPricingForCountry('FR');
    expect(priceTexts()).toEqual(['₹1,499', '₹1,999', '₹3,500']);
  });
});
