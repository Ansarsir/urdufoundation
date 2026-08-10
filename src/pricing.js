import { getPricing, DEFAULT_COUNTRY } from './pricing-data.js';

export const INDIA_BADGE = '🇮🇳 &nbsp;Prices shown for India (INR)';
export const INTERNATIONAL_BADGE =
  '🌍 &nbsp;International pricing shown — PayPal converts to your local currency';

export function applyPricing(p, doc = document) {
  doc.querySelectorAll('[data-price]').forEach(el => {
    const key = el.getAttribute('data-price');
    el.innerHTML = p.symbol + p[key];
  });
}

export function badgeText(countryCode) {
  return countryCode === DEFAULT_COUNTRY ? INDIA_BADGE : INTERNATIONAL_BADGE;
}

export function showCurrencyBadge(countryCode, doc = document) {
  const badge = doc.getElementById('currency-badge');
  if (!badge) return;
  badge.innerHTML = badgeText(countryCode);
  badge.style.display = 'inline-flex';
}

export function setPricingForCountry(countryCode, doc = document) {
  applyPricing(getPricing(countryCode), doc);
  showCurrencyBadge(countryCode, doc);
}
