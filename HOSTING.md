# Lustre deployment

## Vercel deployment

The currently configured deployment URL is `https://toolsern.vercel.app`. Changing the displayed site name to Lustre does not rename the Vercel project or hostname. Before launch, set the canonical URL to Lustre's chosen domain and configure a contact email you monitor. This app uses Next.js static export (`output: "export"`). Connect the GitHub repository to Vercel with the **Next.js** framework preset and use:

- Build command: `npm run build`
- Output directory: `out` (set this only if Vercel does not detect the static export automatically)
- Environment variable: `NEXT_PUBLIC_SITE_URL=https://toolsern.vercel.app`
- Environment variable: `NEXT_PUBLIC_CONTACT_EMAIL` = an email address you monitor

Deploy the `main` branch. Vercel will rebuild when new commits are pushed. Canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt` are generated from `NEXT_PUBLIC_SITE_URL`.

Enable **Web Analytics** in the Vercel project dashboard to start receiving analytics data; the `Analytics` component is included in the root layout.

## Project notes

- The site publishes adults-only educational guides about communication, consent, relationships, and sexual wellbeing.
- The site is intended for adults aged 18 and over but does not currently provide age verification.
- Ad areas are placeholders only; no advertising network scripts or publisher IDs are configured. The recommended third format alongside Popunder and Social Bar is Native Banner.
- Before enabling ads, review the ad provider's current policies, applicable age/access requirements, privacy disclosures, consent requirements, and placement behavior.
- Sitemap and robots.txt are generated during the Next.js build.
