import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  readForm,
  isComplete,
  buildPayload,
  submitEnrollForm,
  FORMSPREE_ENDPOINT,
  SUBMIT_LABEL,
  ERROR_MESSAGE,
  VALIDATION_MESSAGE
} from '../src/enroll-form.js';

const FILLED = {
  parent: 'Ayesha Khan',
  phone: '9876543210',
  child: 'Zoya',
  age: '8',
  course: 'Little Beginners (Ages 6–9) — ₹1,499/month',
  msg: 'She knows some Urdu already'
};

function setupDom(values = FILLED) {
  document.body.innerHTML = `
    <div id="enroll-form-wrap">
      <input id="f-parent" value="${values.parent}" />
      <input id="f-phone" value="${values.phone}" />
      <input id="f-child" value="${values.child}" />
      <input id="f-age" value="${values.age}" />
      <select id="f-course"><option selected>${values.course}</option></select>
      <textarea id="f-msg">${values.msg}</textarea>
      <button class="submit-btn">${SUBMIT_LABEL}</button>
    </div>
  `;
}

const submitBtn = () => document.querySelector('.submit-btn');

describe('readForm', () => {
  it('reads every field', () => {
    setupDom();
    expect(readForm()).toEqual(FILLED);
  });

  it('returns empty strings for missing fields', () => {
    document.body.innerHTML = '';
    expect(readForm()).toEqual({
      parent: '',
      phone: '',
      child: '',
      age: '',
      course: '',
      msg: ''
    });
  });
});

describe('isComplete', () => {
  it('accepts a fully filled form', () => {
    expect(isComplete(FILLED)).toBe(true);
  });

  it('treats the message as optional', () => {
    expect(isComplete({ ...FILLED, msg: '' })).toBe(true);
  });

  it.each(['parent', 'phone', 'child', 'age', 'course'])('rejects a missing %s', field => {
    expect(isComplete({ ...FILLED, [field]: '' })).toBe(false);
  });
});

describe('buildPayload', () => {
  it('maps fields to the labels sent to Formspree', () => {
    expect(buildPayload(FILLED)).toEqual({
      'Parent Name': FILLED.parent,
      'WhatsApp Number': FILLED.phone,
      'Child Name': FILLED.child,
      'Child Age': FILLED.age,
      'Interested Course': FILLED.course,
      'Message': FILLED.msg
    });
  });
});

describe('submitEnrollForm', () => {
  let alertImpl;

  beforeEach(() => {
    alertImpl = vi.fn();
  });

  it('posts the payload as JSON and shows the thank-you panel', async () => {
    setupDom();
    const fetchImpl = vi.fn().mockResolvedValue({ ok: true });

    await expect(submitEnrollForm({ fetchImpl, alertImpl })).resolves.toBe(true);

    const [url, options] = fetchImpl.mock.calls[0];
    expect(url).toBe(FORMSPREE_ENDPOINT);
    expect(options.method).toBe('POST');
    expect(options.headers).toEqual({ 'Content-Type': 'application/json' });
    expect(JSON.parse(options.body)).toEqual(buildPayload(FILLED));
    expect(document.getElementById('enroll-form-wrap').innerHTML).toMatch(/Shukriya!/);
    expect(alertImpl).not.toHaveBeenCalled();
  });

  it('warns and does not submit when a required field is empty', async () => {
    setupDom({ ...FILLED, phone: '' });
    const fetchImpl = vi.fn();

    await expect(submitEnrollForm({ fetchImpl, alertImpl })).resolves.toBe(false);

    expect(fetchImpl).not.toHaveBeenCalled();
    expect(alertImpl).toHaveBeenCalledWith(VALIDATION_MESSAGE);
    expect(submitBtn().disabled).toBe(false);
  });

  it('disables the button while the request is in flight', async () => {
    setupDom();
    let resolveFetch;
    const fetchImpl = vi.fn(() => new Promise(resolve => { resolveFetch = resolve; }));

    const pending = submitEnrollForm({ fetchImpl, alertImpl });
    expect(submitBtn().disabled).toBe(true);
    expect(submitBtn().textContent).toBe('Sending...');

    resolveFetch({ ok: true });
    await pending;
  });

  it('re-enables the button and alerts on a rejected submission', async () => {
    setupDom();
    const fetchImpl = vi.fn().mockResolvedValue({ ok: false });

    await expect(submitEnrollForm({ fetchImpl, alertImpl })).resolves.toBe(false);

    expect(alertImpl).toHaveBeenCalledWith(ERROR_MESSAGE);
    expect(submitBtn().disabled).toBe(false);
    expect(submitBtn().textContent).toBe(SUBMIT_LABEL);
    expect(document.getElementById('enroll-form-wrap').innerHTML).not.toMatch(/Shukriya!/);
  });

  it('re-enables the button and alerts when the network fails', async () => {
    setupDom();
    const fetchImpl = vi.fn().mockRejectedValue(new Error('offline'));

    await expect(submitEnrollForm({ fetchImpl, alertImpl })).resolves.toBe(false);

    expect(alertImpl).toHaveBeenCalledWith(ERROR_MESSAGE);
    expect(submitBtn().disabled).toBe(false);
    expect(submitBtn().textContent).toBe(SUBMIT_LABEL);
  });
});
