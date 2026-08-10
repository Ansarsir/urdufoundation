export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/mpqoozyn';
export const WHATSAPP_NUMBER = '+91 88029 07960';
export const SUBMIT_LABEL = 'Book My Free Demo Class →';
export const ERROR_MESSAGE =
  `Something went wrong. Please WhatsApp us directly at ${WHATSAPP_NUMBER}`;
export const VALIDATION_MESSAGE = 'Please fill in all required fields!';

const FIELDS = {
  parent: 'f-parent',
  phone: 'f-phone',
  child: 'f-child',
  age: 'f-age',
  course: 'f-course',
  msg: 'f-msg'
};

const REQUIRED = ['parent', 'phone', 'child', 'age', 'course'];

export function readForm(doc = document) {
  const values = {};
  Object.entries(FIELDS).forEach(([name, id]) => {
    const el = doc.getElementById(id);
    values[name] = el ? el.value : '';
  });
  return values;
}

export function isComplete(values) {
  return REQUIRED.every(name => Boolean(values[name]));
}

export function buildPayload(values) {
  return {
    'Parent Name': values.parent,
    'WhatsApp Number': values.phone,
    'Child Name': values.child,
    'Child Age': values.age,
    'Interested Course': values.course,
    'Message': values.msg
  };
}

export const SUCCESS_HTML = `
        <div style="text-align:center; padding:2rem 0;">
          <div style="font-size:3rem; margin-bottom:1rem;">🎉</div>
          <h3 style="font-family:'Cormorant Garamond',serif; font-size:1.8rem; margin-bottom:0.8rem; color:var(--white);">Shukriya!</h3>
          <p style="color:var(--muted); font-size:0.95rem; line-height:1.7; margin-bottom:1.5rem;">
            We have received your request. We will contact you on WhatsApp within <strong style="color:var(--purple-light);">24 hours</strong> to confirm your free demo slot.
          </p>
          <a href="https://wa.me/918802907960" target="_blank" style="display:inline-flex; align-items:center; gap:0.5rem; background:#25d366; color:white; padding:0.9rem 2rem; border-radius:50px; text-decoration:none; font-weight:600;">
            💬 Message us on WhatsApp
          </a>
        </div>
      `;

// Posts the demo-class request to Formspree and swaps the form for a thank-you
// panel. Returns true only when the submission was accepted.
export async function submitEnrollForm({
  doc = document,
  fetchImpl = globalThis.fetch,
  alertImpl = (m) => globalThis.alert(m)
} = {}) {
  const values = readForm(doc);

  if (!isComplete(values)) {
    alertImpl(VALIDATION_MESSAGE);
    return false;
  }

  const btn = doc.querySelector('.submit-btn');
  if (btn) {
    btn.textContent = 'Sending...';
    btn.disabled = true;
  }

  const resetButton = () => {
    if (!btn) return;
    btn.textContent = SUBMIT_LABEL;
    btn.disabled = false;
  };

  try {
    const response = await fetchImpl(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(buildPayload(values))
    });

    if (!response.ok) {
      resetButton();
      alertImpl(ERROR_MESSAGE);
      return false;
    }

    doc.getElementById('enroll-form-wrap').innerHTML = SUCCESS_HTML;
    return true;
  } catch (err) {
    resetButton();
    alertImpl(ERROR_MESSAGE);
    return false;
  }
}
