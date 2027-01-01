# Ace by Ceasar Enyakoit — Multi-Page Portfolio Website

A vibrant, mobile-first 7-page portfolio website built with plain HTML, CSS, and JavaScript — no build tools or frameworks required.

## Files
- `index.html` — Home (sticky scroll-zoom hero, kinetic manifesto, swipe reel, separate page previews, crafts bento, process, placeholder notes slot)
- `photos.html` — Photos (5 category filters, 3 editorial featured stories, masonry gallery, full-screen lightbox with Prev/Next, keyboard arrows, and swipe)
- `films.html` — Films (featured screening stage, filterable reel slots by type, preview modal ready for YouTube/Vimeo/MP4, approach & Victoria University section)
- `art.html` — Art & design (separate galleries for paintings, logos, and posters with lightbox previews + 4-step commission flow)
- `services.html` — Services (7 detailed service cards with pre-filled booking links, flexible "Price on request" packages, booking steps, FAQ accordion)
- `about.html` — About (first-person voice, portrait slot, 10-year timeline using only verified facts, values, Victoria University videography course note)
- `book.html` — Book & contact (interactive booking builder with service chips, live WhatsApp preview bubble, copy button, email draft, direct contact channel cards, service area rings)
- `assets/config.js` — **The single file you edit** to add real contacts, swap photos/artworks, link reels, or update packages/FAQs/timeline
- `assets/styles.css` — Shared design system (electric blue, pink, tangerine, lime, sunflower, ink)
- `assets/app.js` — Shared interactive behaviors (menu drawer, scroll animations, filters, lightbox, video modal, booking form)

## Quick Customization Checklist
1. Open `assets/config.js`.
2. Fill in `contacts` (`whatsapp`, `phone`, `email`, `instagram`, `instagramHandle`).
3. Create an `images/` folder beside `index.html`, copy in Ceasar's real photos/paintings/logos/posters/portrait, and update `hero`, `photos`, `stories`, and `artworks` paths (setting `sample: false` as you replace each one).
4. Add real YouTube/Vimeo embed URLs or MP4 paths to `embedUrl` inside `films`.
5. Update `packages`, `serviceAreas`, `faqs`, and `timeline` with confirmed years/rates if desired.
6. Replace the placeholder quote cards in `index.html` once you have verified client testimonials.

## How to Put This Site Online With a Custom Domain
Because it is a static site (plain HTML/CSS/JS), you can host it free and fast with HTTPS:

1. **Netlify (easiest drag-and-drop)**
   - Go to https://app.netlify.com and create a free account.
   - Drag and drop the whole `ace-portfolio` folder into **Sites → Add new site → Deploy manually**.
   - You immediately get a live `https://...netlify.app` link.
   - To attach a custom domain: go to **Domain management → Add a domain**, buy a domain (e.g. from Namecheap, Cloudflare Registrar, or GoDaddy) or connect one you already own, and follow the DNS records shown by Netlify. HTTPS turns on automatically.

2. **Cloudflare Pages**
   - Free, very fast globally (great for visitors in Uganda and worldwide).
   - Upload the `ace-portfolio` folder via **Workers & Pages → Create → Pages → Upload assets** (or connect a GitHub repo so edits auto-deploy).
   - Add your domain under **Custom domains** — Cloudflare automatically configures DNS and SSL.

3. **GitHub Pages**
   - Upload the folder contents to a GitHub repository (with `index.html` at the repo root).
   - Enable **Settings → Pages → Deploy from branch (main / root)**.
   - Add your custom domain in **Settings → Pages → Custom domain** and point your DNS `A` / `CNAME` records as instructed.

4. **Test before sharing**
   - Open your live URL on both phone and desktop.
   - Click every page link, filter pill, lightbox arrow, FAQ toggle, and submit a test message on `book.html` to verify WhatsApp opens with your real number.

