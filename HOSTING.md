# Lustre deployment

## Vercel deployment

The current deployment URL is `https://lustre-rose.vercel.app`. The site URL can be overridden with `NEXT_PUBLIC_SITE_URL`; set it to the production URL in Vercel so canonical metadata and sitemap URLs match the deployed domain. Configure a contact email you monitor. This app uses Next.js static export (`output: "export"`). Connect the GitHub repository to Vercel with the **Next.js** framework preset and use:

- Build command: `npm run build`
- Output directory: `out` (set this only if Vercel does not detect the static export automatically)
- Environment variable: `NEXT_PUBLIC_SITE_URL=https://lustre-rose.vercel.app`
- Environment variable: `NEXT_PUBLIC_CONTACT_EMAIL` = an email address you monitor

Deploy the `main` branch. Vercel will rebuild when new commits are pushed. Canonical URLs, Open Graph URLs, `sitemap.xml`, and `robots.txt` are generated from `NEXT_PUBLIC_SITE_URL`.

Enable **Web Analytics** in the Vercel project dashboard to start receiving analytics data; the `Analytics` component is included in the root layout.

## Project notes

- The site publishes adults-only educational guides about communication, consent, relationships, and sexual wellbeing.
- Editorial photos are stored locally in `public/images/`; visible photo credits link to each image's Unsplash source page.
- The site is intended for adults aged 18 and over but does not currently provide age verification.
- Adsterra Popunder, Social Bar, and Native Banner scripts are configured in `src/app/layout.tsx` and `src/components/NativeBannerAd.tsx`.
- Confirm the publisher account permits the site's content and selected ad categories, and review applicable age/access rules.
- The site has no consent-management interface. Where required by law or ad-provider terms, configure ads to wait for valid consent before loading.
- Sitemap and robots.txt are generated during the Next.js build.
