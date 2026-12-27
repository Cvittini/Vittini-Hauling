# Vittini Hauling

Marketing website for Vittini Hauling, a junk removal business serving York, Pennsylvania (ZIP 17401) and nearby towns.

## Edit business details

All contact details, hours, service-area towns, SEO text, and the quote-form endpoint live in one file:

[`site.config.js`](./site.config.js)

Replace the placeholders before publishing:

| Field | Current placeholder |
| --- | --- |
| Phone | `(717) 555-0100` |
| Email | `hello@example.com` |
| Hours | `Hours to be announced` |
| Website address | `https://www.example.com` |
| Quote form endpoint | empty |

The site does not list prices, reviews, ratings, years in business, licensing, insurance, or same-day service.

## Quote form

The form is client-side. It checks name, phone, email, ZIP, item description, and optional preferred date in the browser.

Until `form.endpoint` in `site.config.js` is set:

- Submitting the form does **not** email or store the request.
- The visitor sees a confirmation with the details they entered.
- They can open a pre-filled email to the address in `site.config.js`, or call the listed phone number.

To deliver requests automatically, paste a form-service URL into `form.endpoint`. The form POSTs JSON with `name`, `phone`, `email`, `zip`, `description`, and `preferredDate`.

## Local development

```bash
npm install
npm run dev
```

## Build and host

```bash
npm run build
npm run preview
```

`npm run build` writes a static site to `dist/`. Host that folder on any static host, such as Netlify, Cloudflare Pages, GitHub Pages, or a plain web server.

After you set the real `siteUrl` in `site.config.js`, rebuild so canonical tags, Open Graph URLs, `robots.txt`, and `sitemap.xml` use the live domain.
