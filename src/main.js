import { DEFAULT_COUNTRY } from './pricing-data.js';
import { detectCountry } from './geo.js';
import { applyPricing, setPricingForCountry } from './pricing.js';
import { getPricing } from './pricing-data.js';
import { createPaymentPopup } from './payment.js';
import { submitEnrollForm } from './enroll-form.js';

const popup = createPaymentPopup();

// Inline handlers in index.html call these.
window.submitToGoogleForm = () => submitEnrollForm();
window.closePayPopup = () => popup.close();
window.proceedToPayment = () => popup.proceed();

function init() {
  // Render INR prices and Razorpay links first so Indian visitors never see a
  // wrong or empty price while geo-detection is in flight.
  applyPricing(getPricing(DEFAULT_COUNTRY));
  popup.attach();

  detectCountry().then(countryCode => {
    setPricingForCountry(countryCode);
    if (countryCode !== DEFAULT_COUNTRY) popup.setCountry(countryCode);
  });
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
