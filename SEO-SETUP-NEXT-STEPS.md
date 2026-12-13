# Scale Asset SEO setup

## Implemented in this project

- Descriptive static homepage title and description in `index.html`.
- Static Open Graph and Twitter sharing metadata.
- Favicon and Apple touch icon references.
- Route-specific titles and meta descriptions in the React Router route effect.
- Canonical URLs use `VITE_SITE_URL` when configured, otherwise the current site origin.
- Organization and WebSite JSON-LD are added on the homepage using the business contact details already present in the project.
- Project detail routes are marked `noindex, nofollow` while their data is still explicitly illustrative/sample content.
- Unknown routes are marked `noindex, nofollow`.
- `public/robots.txt` permits crawling.
- A build pre-step generates `public/sitemap.xml` and adds the sitemap URL to `robots.txt` when `VITE_SITE_URL` is configured.
- A social sharing preview image is available at `/scale-assets-social.png`.

## Before production deployment

1. Get the final canonical website domain from the client (for example, `https://www.example.com`).
2. Set `VITE_SITE_URL` to that exact preferred domain in the hosting provider's production environment variables or in a local `.env.production` file. Do not include a path.
3. For local production-like builds, copy `.env.example` to `.env.production` and replace the placeholder with the real domain. Keep the production domain consistent across environments.
4. Run `npm run build`. The prebuild step creates `public/sitemap.xml` and updates `public/robots.txt`.
5. Deploy and verify these URLs:
   - `https://YOUR-DOMAIN/`
   - `https://YOUR-DOMAIN/robots.txt`
   - `https://YOUR-DOMAIN/sitemap.xml`
6. Add the domain property in Google Search Console, complete DNS/domain verification, and submit `/sitemap.xml`.
7. Use URL Inspection for the homepage and request indexing.
8. Replace all sample project content with verified project details before removing `noindex` from project detail pages.
9. Confirm the published phone number, email, company name, and address are approved by the client and consistent with their business profiles.

## Notes

- The project is a client-rendered React + Vite app. Google can render JavaScript, but route metadata is applied after the app runs. If search visibility remains weak or social crawlers fail to see route-specific metadata, consider prerendering the public routes in a later phase.
- The domain was not included in the supplied project archive, so a production-domain sitemap cannot be generated yet.
- SEO implementation cannot guarantee an immediate Google result or a specific ranking. Google decides when and how pages are indexed.
