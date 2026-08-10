import { DEFAULT_COUNTRY } from './pricing-data.js';
import {
  paymentLinks,
  popupPrices,
  courseInfo,
  countryNames,
  COURSE_KEYS
} from './payment-data.js';

export function getPaymentLinks(countryCode) {
  return countryCode === DEFAULT_COUNTRY
    ? paymentLinks.IN
    : paymentLinks[countryCode] || paymentLinks.DEFAULT;
}

// Note: unlisted countries fall back to the Indian price table even though they
// check out in USD through PayPal — kept as-is from the original inline script.
export function getPopupPrices(countryCode, courseKey) {
  const countryPrices = popupPrices[countryCode] || popupPrices[DEFAULT_COUNTRY];
  return countryPrices[courseKey];
}

export function payNoteHtml(countryCode) {
  if (countryCode === DEFAULT_COUNTRY) {
    return `
        💳 <strong style="color:var(--white);">How to pay:</strong><br/>
        UPI (GPay, PhonePe, Paytm) · Debit/Credit Card · Net Banking<br/>
        <span style="color:var(--purple-light);">✓ 100% secure via Razorpay</span>
      `;
  }
  const countryName = countryNames[countryCode] || 'your country';
  return `
        💳 <strong style="color:var(--white);">How to pay from ${countryName}:</strong><br/>
        Pay securely via <strong style="color:var(--gold-light);">PayPal</strong> — in your own currency!<br/><br/>
        🌍 <strong style="color:var(--white);">Automatic currency conversion:</strong><br/>
        PayPal will show the amount in <strong style="color:var(--gold-light);">your local currency</strong> automatically.<br/><br/>
        ✅ <span style="font-size:0.82rem; color:var(--purple-light);">No hidden charges · Secure · Pay with card or PayPal balance</span>
      `;
}

export function applyPaymentLinks(countryCode, doc = document) {
  const links = getPaymentLinks(countryCode);
  COURSE_KEYS.forEach(key => {
    const btn = doc.getElementById('enroll-' + key);
    if (btn) btn.href = links[key];
  });
}

export function showPayPalCheckoutButton(doc = document) {
  const popupBtn = doc.getElementById('pay-popup-btn');
  if (!popupBtn) return;
  popupBtn.textContent = 'Pay with PayPal →';
  popupBtn.style.background = '#0070ba';
}

// Owns the checkout popup: which country's prices to show and which link the
// confirm button opens.
export function createPaymentPopup({ doc = document, win = window } = {}) {
  let country = DEFAULT_COUNTRY;
  let currentPayLink = '';

  function open(courseKey) {
    const prices = getPopupPrices(country, courseKey);
    doc.getElementById('popup-course-name').textContent = courseInfo[courseKey].name;
    doc.getElementById('popup-amount-inr').innerHTML = prices.inr;
    doc.getElementById('popup-amount-converted').textContent = prices.converted;
    doc.getElementById('popup-pay-note').innerHTML = payNoteHtml(country);
    doc.getElementById('pay-popup-overlay').classList.add('show');
  }

  function close() {
    doc.getElementById('pay-popup-overlay').classList.remove('show');
  }

  function proceed() {
    win.open(currentPayLink, '_blank');
    close();
  }

  function setCountry(countryCode) {
    country = countryCode;
    applyPaymentLinks(country, doc);
    if (country !== DEFAULT_COUNTRY) showPayPalCheckoutButton(doc);
  }

  function attach() {
    applyPaymentLinks(country, doc);
    COURSE_KEYS.forEach(key => {
      const btn = doc.getElementById('enroll-' + key);
      if (!btn) return;
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        currentPayLink = btn.href;
        open(key);
      });
    });
    const overlay = doc.getElementById('pay-popup-overlay');
    if (overlay) {
      overlay.addEventListener('click', function (e) {
        if (e.target === overlay) close();
      });
    }
  }

  return {
    attach,
    setCountry,
    open,
    close,
    proceed,
    getCountry: () => country,
    getCurrentPayLink: () => currentPayLink
  };
}
