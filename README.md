# Wilson Plumbing website

## Project contents

A static multi-page website built with HTML, CSS, and vanilla JavaScript. Keep the folder structure intact when deploying: `CSS/`, `JS/`, and the page files should remain together.

## Run locally

Open `index.html` in a browser, or serve this folder with any static HTTP server. No build step or package installation is required.

## Files added or updated

- `CSS/style.css` — corrected stylesheet filename, responsive image sizing, typography and form-label readability, plus reusable layout classes.
- `JS/script.js` — customer-facing service descriptions, removed unresolved client-note fragments from shared chrome, avoided presenting unconfirmed office hours as verified, and replaced the agency placeholder with neutral project attribution.
- `favicon.svg` — local site icon referenced by every page.
- `social-preview.png` — local Open Graph/Twitter sharing image referenced by every page.
- `robots.txt` and `sitemap.xml` — basic crawler directives and page discovery.
- `README.md` — project notes and correction log.

## Correction log (12 areas)

1. **Internal notes on the About page:** rewrote brief-facing copy as direct company-story language and replaced references to the project brief in the credentials panels.
2. **License and trust wording:** changed internal source references into concise customer-facing descriptions of the supplied license and BBB details.
3. **Article image sizing:** added `height: auto` to the shared image rule so intrinsic image proportions are preserved on narrow screens.
4. **Body typography:** raised paragraph and list text to at least 16px, including article copy.
5. **Small labels and form controls:** raised small metadata/labels and form labels, legends, controls, and options to at least 12px (form controls use 16px).
6. **Crawler files:** added `robots.txt` and `sitemap.xml` for the site's public pages.
7. **Missing image assets:** supplied a local SVG favicon and a 1200×630 social preview image; all page metadata now points to these root-level files.
8. **Page-wide favicon and social metadata:** added favicon and Open Graph/Twitter image metadata to every HTML page, including the 404 page.
9. **Service copy:** rewrote robotic service descriptions and replaced filler list entries such as “Estimate request” with meaningful scope discussion points.
10. **Homepage call to action:** changed “Discover our Work” to “Discover our story” while retaining its About-page destination.
11. **Unresolved notes and placeholders:** removed repetitive disclaimers and visible client-confirmation notes from customer-facing content; retained only concise image-context notes where needed. Added team and shop photo placeholders to the About page.
12. **Maintenance and attribution:** renamed `stule.css` to `style.css`, removed inline styling from the Contact/About/404 and service-material layouts, and removed the unresolved `[Our Agency]` token from the footer.

## Known implementation note

The shared header and footer are still injected by `JS/script.js`, matching the supplied project's original architecture. They require JavaScript; the site remains a static demo and does not introduce a new framework or restructure its pages.

## Lighthouse

A Lighthouse report screenshot was not generated in this environment because the Lighthouse audit runner is not installed. A normal browser screenshot is not represented as a Lighthouse report. Run Lighthouse in Chrome DevTools (Lighthouse tab), select the required device mode, click **Analyze page load**, then save the report screenshot alongside the hand-in.


## Premium visual experience update

This design pass adds individual hero art direction for About, Services, Our Work, Plumbing Tips, the article, Contact and the 404 page. The homepage retains its original command-style hero. Brand colors and typography remain consistent while page compositions differ.

The shared JavaScript adds coordinated hero entrance motion and a custom cursor for mouse/trackpad devices. The cursor is disabled for touch-only devices and visitors who request reduced motion. Existing reveal animations continue below the fold. Contact information now uses compact icon-led rows with functional telephone, email and map links.

Decorative hero photography uses remote Unsplash image URLs and therefore requires an internet connection. Replace with locally licensed client imagery before production if required.
