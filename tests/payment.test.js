import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  getPaymentLinks,
  getPopupPrices,
  payNoteHtml,
  applyPaymentLinks,
  showPayPalCheckoutButton,
  createPaymentPopup
} from '../src/payment.js';
import { paymentLinks, popupPrices, courseInfo, COURSE_KEYS } from '../src/payment-data.js';

function setupDom() {
  document.body.innerHTML = `
    <a id="enroll-p1" href="https://example.test/old1"></a>
    <a id="enroll-p2" href="https://example.test/old2"></a>
    <a id="enroll-p3" href="https://example.test/old3"></a>
    <div id="pay-popup-overlay">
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

const overlay = () => document.getElementById('pay-popup-overlay');
const isOpen = () => overlay().classList.contains('show');
const linkHrefs = () =>
  COURSE_KEYS.map(key => document.getElementById('enroll-' + key).getAttribute('href'));

describe('getPaymentLinks', () => {
  it('returns Razorpay links for India', () => {
    expect(getPaymentLinks('IN')).toBe(paymentLinks.IN);
  });

  it('returns PayPal links for every other country', () => {
    expect(getPaymentLinks('GB')).toBe(paymentLinks.DEFAULT);
    expect(getPaymentLinks('FR')).toBe(paymentLinks.DEFAULT);
    expect(getPaymentLinks(undefined)).toBe(paymentLinks.DEFAULT);
  });
});

describe('getPopupPrices', () => {
  it('returns the country/course price pair', () => {
    expect(getPopupPrices('GB', 'p2')).toEqual(popupPrices.GB.p2);
  });

  it('leaves the converted line empty for India', () => {
    expect(getPopupPrices('IN', 'p1').converted).toBe('');
  });

  it('mentions the local currency for international visitors', () => {
    expect(getPopupPrices('AU', 'p3').converted).toMatch(/PayPal in AUD/);
  });

  it('falls back to the Indian table for an unlisted country', () => {
    expect(getPopupPrices('FR', 'p1')).toEqual(popupPrices.IN.p1);
  });
});

describe('payNoteHtml', () => {
  it('describes Razorpay methods for India', () => {
    const html = payNoteHtml('IN');
    expect(html).toMatch(/Razorpay/);
    expect(html).toMatch(/UPI/);
    expect(html).not.toMatch(/PayPal/);
  });

  it('names known countries', () => {
    expect(payNoteHtml('GB')).toMatch(/How to pay from UK/);
    expect(payNoteHtml('SA')).toMatch(/How to pay from Saudi Arabia/);
  });

  it('uses a generic label for unmapped countries', () => {
    const html = payNoteHtml('FR');
    expect(html).toMatch(/How to pay from your country/);
    expect(html).toMatch(/PayPal/);
  });
});

describe('applyPaymentLinks', () => {
  beforeEach(setupDom);

  it('points the enroll buttons at Razorpay for India', () => {
    applyPaymentLinks('IN');
    expect(linkHrefs()).toEqual([paymentLinks.IN.p1, paymentLinks.IN.p2, paymentLinks.IN.p3]);
  });

  it('points the enroll buttons at PayPal for international visitors', () => {
    applyPaymentLinks('US');
    expect(linkHrefs()).toEqual([
      paymentLinks.DEFAULT.p1,
      paymentLinks.DEFAULT.p2,
      paymentLinks.DEFAULT.p3
    ]);
  });

  it('skips buttons that are not on the page', () => {
    document.getElementById('enroll-p2').remove();
    expect(() => applyPaymentLinks('IN')).not.toThrow();
  });
});

describe('showPayPalCheckoutButton', () => {
  beforeEach(setupDom);

  it('relabels and recolours the checkout button', () => {
    showPayPalCheckoutButton();
    const btn = document.getElementById('pay-popup-btn');
    expect(btn.textContent).toBe('Pay with PayPal →');
    expect(btn.style.background).toBe('rgb(0, 112, 186)');
  });

  it('is a no-op when the button is absent', () => {
    document.getElementById('pay-popup-btn').remove();
    expect(() => showPayPalCheckoutButton()).not.toThrow();
  });
});

describe('createPaymentPopup', () => {
  let win;

  beforeEach(() => {
    setupDom();
    win = { open: vi.fn() };
  });

  it('starts on India and applies Razorpay links on attach', () => {
    const popup = createPaymentPopup({ win });
    popup.attach();
    expect(popup.getCountry()).toBe('IN');
    expect(linkHrefs()).toEqual([paymentLinks.IN.p1, paymentLinks.IN.p2, paymentLinks.IN.p3]);
  });

  it('opens with the course name, price and India pay note', () => {
    const popup = createPaymentPopup({ win });
    popup.attach();
    popup.open('p2');
    expect(document.getElementById('popup-course-name').textContent).toBe(courseInfo.p2.name);
    expect(document.getElementById('popup-amount-inr').textContent).toBe('₹1,999/month');
    expect(document.getElementById('popup-amount-converted').textContent).toBe('');
    expect(document.getElementById('popup-pay-note').innerHTML).toMatch(/Razorpay/);
    expect(isOpen()).toBe(true);
  });

  it('switches prices, links, note and button label after geo-detection', () => {
    const popup = createPaymentPopup({ win });
    popup.attach();
    popup.setCountry('GB');
    popup.open('p1');
    expect(popup.getCountry()).toBe('GB');
    expect(linkHrefs()).toEqual([
      paymentLinks.DEFAULT.p1,
      paymentLinks.DEFAULT.p2,
      paymentLinks.DEFAULT.p3
    ]);
    expect(document.getElementById('popup-amount-inr').innerHTML).toBe(popupPrices.GB.p1.inr);
    expect(document.getElementById('popup-amount-converted').textContent).toBe(
      popupPrices.GB.p1.converted
    );
    expect(document.getElementById('popup-pay-note').innerHTML).toMatch(/How to pay from UK/);
    expect(document.getElementById('pay-popup-btn').textContent).toBe('Pay with PayPal →');
  });

  it('keeps the Razorpay checkout button when the visitor is Indian', () => {
    const popup = createPaymentPopup({ win });
    popup.attach();
    popup.setCountry('IN');
    expect(document.getElementById('pay-popup-btn').textContent).toBe('Pay Securely →');
  });

  it('opens the popup instead of following the enroll link', () => {
    const popup = createPaymentPopup({ win });
    popup.attach();
    const event = new window.MouseEvent('click', { bubbles: true, cancelable: true });
    document.getElementById('enroll-p3').dispatchEvent(event);
    expect(event.defaultPrevented).toBe(true);
    expect(isOpen()).toBe(true);
    expect(document.getElementById('popup-course-name').textContent).toBe(courseInfo.p3.name);
    expect(popup.getCurrentPayLink()).toBe(paymentLinks.IN.p3);
  });

  it('opens the clicked course link on confirm and closes the popup', () => {
    const popup = createPaymentPopup({ win });
    popup.attach();
    document.getElementById('enroll-p1').click();
    popup.proceed();
    expect(win.open).toHaveBeenCalledWith(paymentLinks.IN.p1, '_blank');
    expect(isOpen()).toBe(false);
  });

  it('closes when the overlay backdrop is clicked', () => {
    const popup = createPaymentPopup({ win });
    popup.attach();
    popup.open('p1');
    overlay().click();
    expect(isOpen()).toBe(false);
  });

  it('stays open when a click starts inside the popup card', () => {
    const popup = createPaymentPopup({ win });
    popup.attach();
    popup.open('p1');
    document.getElementById('pay-popup').click();
    expect(isOpen()).toBe(true);
  });
});
