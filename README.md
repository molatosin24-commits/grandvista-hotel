# GrandVista Hotel Website

Premium multi-page website for **GrandVista Hotel** — a fictional 4-star luxury hotel demonstration in Victoria Island, Lagos, Nigeria.

**Tagline:** Experience Comfort. Discover Excellence.

## Quick Start (Local)

```bash
# Option A – any static server
npx serve .
# or
python3 -m http.server 3000
```

Open the URL shown in your browser.

## Deploy to Vercel (Recommended)

1. Push this folder to a GitHub repository (or import the ZIP).
2. Go to [vercel.com](https://vercel.com) → **Add New Project**.
3. Import the repository.
4. Framework Preset: **Other** (or leave blank – it is a static site).
5. Root Directory: leave as the repository root (or the folder containing `index.html`).
6. Click **Deploy**.

Vercel will serve the static files automatically. No build command is required.

After deployment, replace `YOUR_VERCEL_DOMAIN` in:
- `robots.txt`
- `sitemap.xml`
- any canonical / Open Graph URLs you customise

with your actual Vercel URL (e.g. `grandvista-hotel.vercel.app` or your custom domain).

## Project Structure

```
├── index.html              # Homepage
├── rooms.html              # Rooms & Suites + booking enquiry
├── dining.html             # The Grand Table menu + reservation
├── experiences.html        # Facilities
├── meetings.html           # Meetings & Events enquiry
├── about.html              # About Us
├── contact.html            # Contact form
├── privacy.html            # Privacy Policy
├── terms.html              # Terms & Conditions
├── css/styles.css          # Full design system
├── js/main.js              # Interactions, forms, AI panel
├── assets/logos/           # SVG logos (primary, white, icon)
├── robots.txt
├── sitemap.xml
├── vercel.json             # Headers & clean URLs for Vercel
└── README.md
```

## Brand

| Token              | Value     |
|--------------------|-----------|
| Midnight Navy      | `#101C2C` |
| Champagne Gold     | `#C6A66B` |
| Warm Ivory         | `#F8F6F0` |
| Typography         | Playfair Display + Inter |

## Room Rates (Demonstration)

| Room                | Rate (₦)  | Occupancy              |
|---------------------|-----------|------------------------|
| Standard Room       | 85,000    | 2 adults               |
| Deluxe Room         | 120,000   | 2 adults               |
| Executive Suite     | 190,000   | 2 adults + 1 child     |
| Presidential Suite  | 350,000   | 2 adults + 2 children  |

Additional: Extra adult ₦20,000 · Child under 12 ₦10,000 · Baby cot free (subject to availability) · Additional bed ₦15,000.

## Forms & Enquiries

All forms are **enquiry-only**. They:
- Validate required fields and dates
- Calculate estimated totals for room enquiries
- Clearly state that no reservation is confirmed and no payment is taken
- Show honest success feedback (no fake confirmation numbers)

To connect a real backend later, replace the client-side submit handlers in `js/main.js` or point forms to a service such as Formspree / your own API.

## AI Concierge Placeholder

Floating button (bottom-right) opens a panel.  
**To integrate your real AI agent:** open any page, locate the `.ai-panel-body` element, and replace its contents with your embed script or iframe. The launcher and panel chrome can stay unchanged.

## Contact Details

Phone, email and social links are intentionally left as configuration points. Add verified details in the footer and contact page when available. Do not invent them.

## Images

Hero and section photography currently use high-quality Unsplash sources for demonstration. Replace with your own hotel photography for production brand control. Alt text is present on all images.

## Licence / Notes

This is a demonstration website for a fictional hotel. All rates, facilities and content are for illustrative purposes only.
