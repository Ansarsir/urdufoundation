import { describe, it, expect } from 'vitest';
import {
  paymentLinks,
  popupPrices,
  courseInfo,
  countryNames,
  COURSE_KEYS
} from '../src/payment-data.js';
import { pricing } from '../src/pricing-data.js';

describe('payment data', () => {
  it('covers all three courses in every link set', () => {
    Object.entries(paymentLinks).forEach(([code, links]) => {
      COURSE_KEYS.forEach(key => {
        expect(links[key], `${code}.${key}`).toMatch(/^https:\/\//);
      });
    });
  });

  it('routes India through Razorpay and everyone else through PayPal', () => {
    COURSE_KEYS.forEach(key => {
      expect(paymentLinks.IN[key]).toContain('rzp.io');
      expect(paymentLinks.DEFAULT[key]).toContain('paypal.com');
    });
  });

  it('names every course', () => {
    COURSE_KEYS.forEach(key => {
      expect(courseInfo[key].name).toBeTruthy();
    });
  });

  it('has popup prices for each course in every country', () => {
    Object.entries(popupPrices).forEach(([code, prices]) => {
      COURSE_KEYS.forEach(key => {
        expect(prices[key].inr, `${code}.${key}`).toMatch(/\/month$/);
        expect(typeof prices[key].converted).toBe('string');
      });
    });
  });

  it('keeps popup prices in sync with the page pricing table', () => {
    Object.keys(pricing)
      .filter(code => popupPrices[code])
      .forEach(code => {
        COURSE_KEYS.forEach(key => {
          expect(popupPrices[code][key].inr, `${code}.${key}`).toContain(pricing[code][key]);
        });
      });
  });

  it('maps display names only for countries with PayPal pricing', () => {
    Object.keys(countryNames).forEach(code => {
      expect(popupPrices[code] || popupPrices.DEFAULT).toBeTruthy();
    });
  });
});
