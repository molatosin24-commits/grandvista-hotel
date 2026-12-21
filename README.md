# GrandVista Hotel Website

Premium multi-page static website for **GrandVista Hotel** (fictional 4-star luxury hotel demonstration) in Victoria Island, Lagos, Nigeria.

**Tagline:** Experience Comfort. Discover Excellence.

## Critical Fix Applied (Vercel Unstyled Issue)

**Root cause of unstyled appearance after Vercel deployment:**

The project used *relative* asset paths (`css/styles.css`, `js/main.js`, `assets/logos/...`) together with `"cleanUrls": true` in `vercel.json`.

When Vercel serves pages as clean URLs (e.g. `/rooms` instead of `/rooms.html`), the browser resolves relative paths against the current path, resulting in requests like `/rooms/css/styles.css` which 404. The page then falls back to unstyled browser defaults.

**Fix applied:**
- All CSS, JavaScript, logo and favicon references converted to **root-relative** paths (`/css/styles.css`, `/js/main.js`, `/assets/logos/...`).
- Internal page links also made root-relative for consistency.
- This ensures assets load correctly regardless of the current page URL.

## Deploy / Redeploy to Existing Vercel Project

1. Download and extract this ZIP.
2. In your existing Vercel project dashboard:
   - Go to **Settings → General** and confirm the **Root Directory** is set to the folder that contains `index.html` (or leave blank if the repo root *is* the site root).
3. Push the corrected files to the connected GitHub repository **or** use the Vercel CLI / dashboard to redeploy the updated files.
4. Trigger a new deployment (Redeploy).
5. After deploy, hard-refresh the site (Ctrl/Cmd + Shift + R) to clear any cached 404s for CSS/JS.

No build command is required. Framework Preset should be **Other** (static).

## Local Preview

```bash
npx serve .
# or
python3 -m http.server 3000
```

Open the URL shown. Root-relative paths work when the server serves from the project root.

## Project Structure

```
├── index.html
├── rooms.html
├── dining.html
├── experiences.html
├── meetings.html
├── about.html
├── contact.html
├── privacy.html
├── terms.html
├── css/styles.css
├── js/main.js
├── assets/logos/          (logo.svg, logo-white.svg, logo-icon.svg)
├── robots.txt
├── sitemap.xml
├── vercel.json
└── README.md
```

## Brand Tokens

- Midnight Navy: `#101C2C`
- Champagne Gold: `#C6A66B`
- Warm Ivory: `#F8F6F0`
- Headings: Playfair Display
- Body: Inter

## Forms

All forms are enquiry-only. They validate input and calculate estimated totals where applicable, but never claim a reservation is confirmed or process payments.

## AI Concierge

Floating button (bottom-right). Panel body is a placeholder ready for your real AI agent embed code.

## Notes

- Phone / email / social links are intentionally left blank for you to fill with verified details.
- Images currently use Unsplash demonstration photography.
- Replace `YOUR_VERCEL_DOMAIN` (if present) in robots.txt / sitemap.xml with your real production domain after confirming the deployment URL.


## Important before accepting real customers

This is a static demonstration website. The booking, contact, dining enquiry, event enquiry,
newsletter and AI concierge interfaces are not connected to a hotel booking engine, email
service, CRM, mailing list or AI service. The front-end can display local validation and
estimated booking summaries, but it does not deliver enquiries or create reservations.
The browser messages have been adjusted to make this limitation clear.

Before using the site for real business, connect and test the relevant backend services,
then replace the placeholder concierge panel with your approved AI integration.

The sitemap and robots.txt still contain `YOUR_VERCEL_DOMAIN`. Replace it with the actual
production hostname after deployment. The sitemap includes all nine HTML pages.
