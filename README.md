# FaceScore Mirror — deploy-ready SaaS build

## What ships

- `index.html`: full SaaS landing page.
- `app.html`: private on-device analysis app.
- `privacy.html`, `terms.html`, `refund.html`: connected legal pages.
- `config.js`: public commerce and access configuration.
- `vendor/`: required local MediaPipe runtime/model assets.

## Configure checkout

Edit `config.js`:

```js
STRIPE_PAYMENT_LINK: 'https://buy.stripe.com/...',
GUMROAD_PRODUCT_URL: 'https://yourname.gumroad.com/l/...',
SUPPORT_EMAIL: 'support@example.com',
```

Only configured providers appear. Leave either URL blank to hide that provider. Use a **Stripe Payment Link**, not a Stripe secret key. Never place a Stripe secret key, Gumroad access token, or other secret in frontend files.

For Stripe, configure the Payment Link post-payment redirect to `https://YOUR-DOMAIN/success.html`. Configure Stripe/Gumroad fulfillment to deliver an access code.

## Create owner/gift access codes

Codes are compared by SHA-256 hash. Generate a hash, then add it to `ACCESS_CODE_HASHES` in `config.js`.

```bash
python3 -c "import hashlib; print(hashlib.sha256('YOUR-CODE'.replace(' ','').upper().encode()).hexdigest())"
```

This enables private giveaway/bypass access without displaying the code in source. Because the product is frontend-only, the gate is a practical purchase/access control, not enterprise DRM. A backend license service is required for tamper-resistant per-customer licensing.

## Pricing

Default: **$19 one-time**. This positions the product as a narrow, privacy-first, self-serve utility below human-reviewed facial-analysis memberships while avoiding subscription friction.

## Deploy

Upload the folder to any HTTPS static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, or conventional hosting). HTTPS is required for camera access. No build command is required.

For local preview:

```bash
python3 -m http.server 8765
```

Then open `http://localhost:8765`.

## Privacy and limits

- Camera frames remain in the browser and are not saved by the app.
- Optional history contains metrics and timestamps only.
- The app does not perform identity recognition, medical diagnosis, emotion inference, deception detection, or objective beauty scoring.
- Third-party MediaPipe licensing is retained in `LICENSES/` and `THIRD_PARTY_NOTICES.md`.
