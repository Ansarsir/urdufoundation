// India checks out through Razorpay, everyone else through PayPal.
export const paymentLinks = {
  IN: {
    p1: 'https://rzp.io/rzp/vCChADZE',
    p2: 'https://rzp.io/rzp/eHWNnai',
    p3: 'https://rzp.io/rzp/kRnPrp9'
  },
  DEFAULT: {
    p1: 'https://www.paypal.com/ncp/payment/L835ZTFRF5JHY',
    p2: 'https://www.paypal.com/ncp/payment/XD8TPXXNKDHUW',
    p3: 'https://www.paypal.com/ncp/payment/9KKEFW6CE9LBQ'
  }
};

export const COURSE_KEYS = ['p1', 'p2', 'p3'];

export const courseInfo = {
  p1: { name: 'Little Beginners (Ages 6–9)' },
  p2: { name: 'Growing Readers (Ages 10–13)' },
  p3: { name: 'Advanced Scholars (Ages 14–16)' }
};

export const popupPrices = {
  IN: {
    p1: { inr: '&#8377;1,499/month', converted: '' },
    p2: { inr: '&#8377;1,999/month', converted: '' },
    p3: { inr: '&#8377;2,499/month', converted: '' }
  },
  GB: {
    p1: { inr: '£38/month', converted: 'Paid securely via PayPal in GBP' },
    p2: { inr: '£48/month', converted: 'Paid securely via PayPal in GBP' },
    p3: { inr: '£58/month', converted: 'Paid securely via PayPal in GBP' }
  },
  CA: {
    p1: { inr: 'CA$65/month', converted: 'Paid securely via PayPal in CAD' },
    p2: { inr: 'CA$78/month', converted: 'Paid securely via PayPal in CAD' },
    p3: { inr: 'CA$95/month', converted: 'Paid securely via PayPal in CAD' }
  },
  AE: {
    p1: { inr: 'AED 176/month', converted: 'Paid securely via PayPal in AED' },
    p2: { inr: 'AED 213/month', converted: 'Paid securely via PayPal in AED' },
    p3: { inr: 'AED 264/month', converted: 'Paid securely via PayPal in AED' }
  },
  PK: {
    p1: { inr: 'PKR 13,500/month', converted: 'Paid securely via PayPal in USD' },
    p2: { inr: 'PKR 16,200/month', converted: 'Paid securely via PayPal in USD' },
    p3: { inr: 'PKR 20,000/month', converted: 'Paid securely via PayPal in USD' }
  },
  SA: {
    p1: { inr: 'SAR 180/month', converted: 'Paid securely via PayPal in SAR' },
    p2: { inr: 'SAR 218/month', converted: 'Paid securely via PayPal in SAR' },
    p3: { inr: 'SAR 270/month', converted: 'Paid securely via PayPal in SAR' }
  },
  AU: {
    p1: { inr: 'A$74/month', converted: 'Paid securely via PayPal in AUD' },
    p2: { inr: 'A$89/month', converted: 'Paid securely via PayPal in AUD' },
    p3: { inr: 'A$110/month', converted: 'Paid securely via PayPal in AUD' }
  },
  QA: {
    p1: { inr: 'QAR 175/month', converted: 'Paid securely via PayPal in QAR' },
    p2: { inr: 'QAR 211/month', converted: 'Paid securely via PayPal in QAR' },
    p3: { inr: 'QAR 262/month', converted: 'Paid securely via PayPal in QAR' }
  },
  KW: {
    p1: { inr: 'KWD 15/month', converted: 'Paid securely via PayPal in KWD' },
    p2: { inr: 'KWD 18/month', converted: 'Paid securely via PayPal in KWD' },
    p3: { inr: 'KWD 22/month', converted: 'Paid securely via PayPal in KWD' }
  },
  OM: {
    p1: { inr: 'OMR 18/month', converted: 'Paid securely via PayPal in OMR' },
    p2: { inr: 'OMR 22/month', converted: 'Paid securely via PayPal in OMR' },
    p3: { inr: 'OMR 28/month', converted: 'Paid securely via PayPal in OMR' }
  },
  BH: {
    p1: { inr: 'BHD 18/month', converted: 'Paid securely via PayPal in BHD' },
    p2: { inr: 'BHD 22/month', converted: 'Paid securely via PayPal in BHD' },
    p3: { inr: 'BHD 27/month', converted: 'Paid securely via PayPal in BHD' }
  },
  DEFAULT: {
    p1: { inr: '$48/month', converted: 'Paid securely via PayPal in USD' },
    p2: { inr: '$58/month', converted: 'Paid securely via PayPal in USD' },
    p3: { inr: '$72/month', converted: 'Paid securely via PayPal in USD' }
  }
};

export const countryNames = {
  GB: 'UK',
  US: 'USA',
  CA: 'Canada',
  AE: 'UAE',
  SA: 'Saudi Arabia'
};
