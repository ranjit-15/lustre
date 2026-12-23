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
- Adsterra Popunder, Social Bar, and Native Banner scripts are configured in `src/app/layout.tsx` and `src/components/AdPlaceholder.tsx`.
- Confirm the publisher account permits the site's content and selected ad categories, and review applicable age/access rules.
- The site has no consent-management interface. Where required by law or ad-provider terms, configure ads to wait for valid consent before loading.
- Sitemap and robots.txt are generated during the Next.js build.
