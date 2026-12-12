# Eco-Genesis_website

React + Vite site for the EcoGenesis smart e-waste detection kiosk project.

## Local development

```bash
npm install
npm run dev
```

Build and preview the production bundle with `npm run build` and `npm run preview`.

## Contact function

The contact form submits to `/.netlify/functions/contact`. The function validates all fields server-side, rejects oversized requests, ignores the honeypot, removes header newlines, and calls Resend without exposing the destination address or API key to the browser.

Configure these Netlify environment variables:

- `RESEND_API_KEY`: Resend API key, stored only in Netlify environment variables. Rotate the key previously pasted into chat before use.
- `CONTACT_TO_EMAIL`: private destination mailbox configured only in Netlify
- `CONTACT_FROM_EMAIL`: `EcoGenesis <onboarding@resend.dev>` for Resend sandbox testing, or a sender using a domain verified with Resend
- `INSTAGRAM_URL`: optional official Instagram URL; leave empty until supplied

Set up the Resend sending domain before testing delivery. The repository cannot verify provider credentials or a real delivery. For production abuse protection, add Netlify/WAF rate limiting or a managed challenge in front of the function; the function itself provides validation, a honeypot, and request-size limits.

Add the three mail variables in Netlify under Site configuration → Environment variables for the deploy context being used. A local `.env` file is not uploaded to Netlify. If any mail variable is missing, the function intentionally returns HTTP 503. If Resend does not respond within eight seconds, it returns HTTP 504 instead of leaving the form waiting.

## SEO and verification

`public/robots.txt` and `public/sitemap.xml` are included. The supplied Google verification file is preserved at `public/google9bba77acc46c08f2.html` when present. The repository contains the provided filename/value string, not a verified downloaded token; do not treat Search Console verification as complete until the original file is confirmed and deployed.

## Content and claims

Product and recognition copy is intentionally scoped to the supplied facts. The kiosk is described as in development, and the reported 94.2% figure is qualified as context-dependent and subject to validation.
