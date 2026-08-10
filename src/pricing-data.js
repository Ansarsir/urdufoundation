// Monthly prices per country. `p*` = per-course plans, `w*` = weekly variants.
export const pricing = {
  IN: { symbol: '&#8377;', p1: '1,499', p2: '1,999', p3: '2,499', w1: '2,000',  w2: '2,800', w3: '3,500' },
  GB: { symbol: '&pound;', p1: '38',    p2: '48',    p3: '58',    w1: '52',     w2: '65',    w3: '78'    },
  US: { symbol: '$',       p1: '48',    p2: '58',    p3: '72',    w1: '65',     w2: '78',    w3: '90'    },
  CA: { symbol: 'CA$',     p1: '65',    p2: '78',    p3: '95',    w1: '85',     w2: '100',   w3: '120'   },
  AE: { symbol: 'AED',     p1: '176',   p2: '213',   p3: '264',   w1: '235',    w2: '285',   w3: '330'   },
  PK: { symbol: 'PKR',     p1: '13,500',p2: '16,200',p3: '20,000',w1: '18,000', w2: '21,500',w3: '26,000'},
  SA: { symbol: 'SAR',     p1: '180',   p2: '218',   p3: '270',   w1: '240',    w2: '290',   w3: '360'   },
  AU: { symbol: 'A$',      p1: '74',    p2: '89',    p3: '110',   w1: '99',     w2: '119',   w3: '145'   },
  QA: { symbol: 'QAR',     p1: '175',   p2: '211',   p3: '262',   w1: '233',    w2: '281',   w3: '348'   },
  KW: { symbol: 'KWD',     p1: '15',    p2: '18',    p3: '22',    w1: '20',     w2: '24',    w3: '29'    },
  OM: { symbol: 'OMR',     p1: '18',    p2: '22',    p3: '28',    w1: '24',     w2: '29',    w3: '37'    },
  BH: { symbol: 'BHD',     p1: '18',    p2: '22',    p3: '27',    w1: '24',     w2: '29',    w3: '36'    }
};

// India is the default so the page always renders with INR prices, even when
// geo-detection is slow or unavailable.
export const DEFAULT_COUNTRY = 'IN';

export const DEFAULT_PRICING = pricing[DEFAULT_COUNTRY];

export function getPricing(countryCode) {
  return pricing[countryCode] || DEFAULT_PRICING;
}
