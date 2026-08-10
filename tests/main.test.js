import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { paymentLinks } from '../src/payment-data.js';
import { INTERNATIONAL_BADGE } from '../src/pricing.js';

function setupDom() {
  document.body.innerHTML = `
    <span data-price="p1"></span>
    <div id="currency-badge" style="display:none"></div>
    <a id="enroll-p1" href=""></a>
    <a id="enroll-p2" href=""></a>
    <a id="enroll-p3" href=""></a>
    <div id="pay-popup-overlay" class="show">
      <div id="pay-popup">
        <div id="popup-course-name"></div>
        <div id="popup-amount-inr"></div>
        <div id="popup-amount-converted"></div>
        <div id="popup-pay-note"></div>
        <button id="pay-popup-btn">Pay Securely →</button>
      </div>
    </div>
  `;
}

// main.js wires itself up on import, so each case needs a fresh module registry.
async function loadMain(countryCode) {
  vi.resetModules();
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ json: () => Promise.resolve({ country_code: countryCode }) })
  );
  await import('../src/main.js');
  await vi.waitFor(() => {
    expect(document.getElementById('currency-badge').style.display).toBe('inline-flex');
  });
}

describe('main', () => {
  beforeEach(setupDom);
  afterEach(() => {
    vi.unstubAllGlobals();
    delete window.submitToGoogleForm;
    delete window.closePayPopup;
    delete window.proceedToPayment;
  });

  it('exposes the handlers used by inline onclick attributes', async () => {
    await loadMain('IN');
    expect(typeof window.submitToGoogleForm).toBe('function');
    expect(typeof window.closePayPopup).toBe('function');
    expect(typeof window.proceedToPayment).toBe('function');
  });

  it('renders INR prices and Razorpay links for Indian visitors', async () => {
    await loadMain('IN');
    expect(document.querySelector('[data-price]').textContent).toBe('₹1,499');
    expect(document.getElementById('enroll-p1').getAttribute('href')).toBe(paymentLinks.IN.p1);
  });

  it('switches pricing, badge and links once an international visitor is detected', async () => {
    await loadMain('GB');
    expect(document.querySelector('[data-price]').textContent).toBe('£38');
    expect(document.getElementById('currency-badge').innerHTML).toBe(INTERNATIONAL_BADGE);
    expect(document.getElementById('enroll-p1').getAttribute('href')).toBe(
      paymentLinks.DEFAULT.p1
    );
    expect(document.getElementById('pay-popup-btn').textContent).toBe('Pay with PayPal →');
  });

  it('closes the payment popup through the global handler', async () => {
    await loadMain('IN');
    window.closePayPopup();
    expect(document.getElementById('pay-popup-overlay').classList.contains('show')).toBe(false);
  });
});
