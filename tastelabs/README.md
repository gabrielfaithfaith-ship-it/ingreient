# Ingreients

Public marketing website and interactive product demo for Ingreients, an AI food and beverage product innovation platform.

## Local development

```bash
npm install
npm run dev
```

Run `npm run typecheck` and `npm run build` before deploying.

## Deployment

Vercel project `ingreient` deploys from this repository with **Root Directory** set to `tastelabs` and **Production Branch** `master`. Every push to `master` produces a production deployment.

## Contact enquiries

Contact links open a plain `mailto:hello@ingreients.com` in the visitor's own email app. `src/config/brand.ts` holds the central address (`contactConfig.email` and `contactConfig.mailto`). There is no contact form or server-side sending; the website never claims an email was sent.

## Demo integrity

The public demo at `/demo` uses local deterministic calculations and clearly labelled illustrative sample data. Demo state stays in the browser; there is no simulated live AI, no registration, and no invented prices, testimonials, or validation claims.
