# Ruff Removal Co. website

Production-ready Next.js rebuild of [ruffremovalco.com](https://ruffremovalco.com) for Vercel.

Veteran-owned, family-run junk removal in Bothell, WA serving Snohomish and King counties.

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm start
```

## Notes

- Existing WordPress URL paths are preserved with trailing slashes.
- Photos from the live site are stored in `public/images` so the Vercel deploy does not depend on WordPress.
- The homepage features the real wrapped 2019 Mitsubishi Fuso dump truck.
- Interactive tools: dump-truck estimate calculator, item checker, and service-area finder.
- Connect this repository to Vercel when you are ready. This repo does not deploy itself.
