import { DEFAULT_COUNTRY } from './pricing-data.js';

export const GEO_ENDPOINT = 'https://ipapi.co/json/';

// Resolves to the visitor's ISO country code, falling back to India whenever
// the lookup fails or returns nothing usable.
export async function detectCountry(fetchImpl = globalThis.fetch) {
  try {
    const res = await fetchImpl(GEO_ENDPOINT);
    const data = await res.json();
    return data.country_code || DEFAULT_COUNTRY;
  } catch (e) {
    return DEFAULT_COUNTRY;
  }
}
