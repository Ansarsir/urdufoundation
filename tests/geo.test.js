import { describe, it, expect, vi } from 'vitest';
import { detectCountry, GEO_ENDPOINT } from '../src/geo.js';

const jsonResponse = body => ({ json: () => Promise.resolve(body) });

describe('detectCountry', () => {
  it('returns the detected country code', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({ country_code: 'AE' }));
    await expect(detectCountry(fetchImpl)).resolves.toBe('AE');
    expect(fetchImpl).toHaveBeenCalledWith(GEO_ENDPOINT);
  });

  it('falls back to IN when the response has no country code', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(jsonResponse({}));
    await expect(detectCountry(fetchImpl)).resolves.toBe('IN');
  });

  it('falls back to IN when the request fails', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new Error('offline'));
    await expect(detectCountry(fetchImpl)).resolves.toBe('IN');
  });

  it('falls back to IN when the body is not JSON', async () => {
    const fetchImpl = vi.fn().mockResolvedValue({
      json: () => Promise.reject(new SyntaxError('unexpected token'))
    });
    await expect(detectCountry(fetchImpl)).resolves.toBe('IN');
  });

  it('uses the global fetch by default', async () => {
    const fetchSpy = vi
      .spyOn(globalThis, 'fetch')
      .mockResolvedValue(jsonResponse({ country_code: 'US' }));
    await expect(detectCountry()).resolves.toBe('US');
    expect(fetchSpy).toHaveBeenCalledWith(GEO_ENDPOINT);
    fetchSpy.mockRestore();
  });
});
