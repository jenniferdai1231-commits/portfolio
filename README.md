# Shuyang Dai — Personal Professional Website

A responsive multi-page professional profile built with semantic HTML, CSS, and vanilla JavaScript.

## Files
- `index.html` — page structure and professional content
- `style.css` — responsive visual system
- `script.js` — mobile navigation, reveal animation, guestbook logic
- `config.js` — optional shared guestbook backend configuration

## Run locally
Open `index.html` directly in a browser, or serve the folder with any static web server.

## Guestbook behavior
The guestbook works immediately in **demo mode** using the visitor's browser `localStorage`.

To make messages truly shared across different visitors, connect a Supabase table by editing `config.js`.

### Supabase table
Create a `guestbook` table with:
- `id` — bigint identity, primary key
- `name` — text, required
- `role` — text, optional
- `message` — text, required
- `created_at` — timestamptz, default `now()`

Enable anonymous `SELECT` and `INSERT` policies for that table, then paste the project's public URL and anon key into `config.js`.

## GitHub Pages
This site is static and can be published directly from a GitHub repository using GitHub Pages. If you use a build workflow, make sure the final published folder contains all four files above.

## Privacy note
The public page intentionally shows only Hangzhou, China, email, and LinkedIn. A street address and phone number are not included.

## Personalization ideas
- Replace the SD placeholder with a professional portrait.
- Add a downloadable resume PDF.
- Add selected project screenshots or case-study pages.
- Add a bilingual English / Chinese toggle.

## V2
Career-first layout, evidence-linked skills, expandable case studies, original photos with metadata removed, and photo viewer. Review role titles and all metrics before publishing. Guestbook remains local until Supabase is configured; for public deployment add moderation and anti-spam controls. Private email drafts require the visitor to send them. No resume PDF is published because the supplied PDF contains a home address.

## V3 — fresh multi-page redesign
Open `index.html` for the new landing page. Home, About, Capabilities, Career, Projects, Life and Connect now have separate HTML pages, with consistent navigation and cross-page evidence links. Existing case studies and photos are retained. Deploy the entire directory, including images and all HTML pages. Guestbook is still a local demo by default; online shared messaging needs backend setup and moderation.


## V4 Modern Bento
Updated responsive design, reordered career and project navigation, and automatic opening of linked case studies. Original seven pages, photos, guestbook configuration and deployment workflow retained. Browser navigation in the build environment was blocked; local links and assets were checked statically. Shared guestbook still requires Supabase configuration.

## V5 — Planning career focus
Current location: Hangzhou, China. Target roles: operations planning and supply chain planning. Historical experience and education locations are unchanged. Target specialties indicate interests, not claimed professional experience. Design and JavaScript are unchanged.

## V6 update
About page revised for expected December 2026 graduation, career passion and evidence-linked fit for planning roles. Other pages and scripts unchanged.
