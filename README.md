# Urdu Foundation Program

Landing page for urdufoundation.online, served as a static site from `index.html`.

The page's behaviour lives in ES modules under `src/`, loaded by
`<script type="module" src="src/main.js">`:

| Module | Responsibility |
| --- | --- |
| `pricing-data.js` | Per-country price table, India default |
| `geo.js` | Country lookup via ipapi.co with an India fallback |
| `pricing.js` | Renders prices into `[data-price]` elements and the currency badge |
| `payment-data.js` | Razorpay/PayPal checkout links, course names, popup prices |
| `payment.js` | Checkout popup state and enroll-button wiring |
| `enroll-form.js` | Demo-class form validation and Formspree submission |
| `main.js` | Boots the page and exposes the inline `onclick` handlers |

## Development

Because the page uses ES modules, open it through a local server rather than
`file://`:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

## Tests

```bash
npm install
npm test          # vitest + jsdom
npm run coverage
```
