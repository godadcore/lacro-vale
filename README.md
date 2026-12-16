# Lacro Vale — Interior Architecture (Nigeria)

Quiet-luxury interior architecture website for **Lacro Vale**, a Lagos Island–facing studio brand.

Coded production site: Vite + React + TypeScript + Tailwind CSS v4  
Typography: Cormorant Garamond + Manrope  
Brand mark: diamond / valley monogram + wordmark lockup

---

## Problem

Premium Nigerian homeowners (Island, Lekki, Ikoyi) looking for interior architecture often land on sites that feel either:

- generic international template luxury, with no local climate or culture in the story, or
- loud “real estate listing” energy that undersells craft, materials, and process.

That gap makes it hard for a serious studio to look **buyable**: clear brand, calm trust, and a path from first visit to consultation.

## Solution

Lacro Vale is a full marketing website that presents the studio the way a client would buy it:

1. **Brand first** — original mark + wordmark, not a borrowed template identity  
2. **Nigeria-specific narrative** — Island / Lekki / Ikoyi residences, climate-aware materials language  
3. **Clear journey** — Home → Studio → Residences → Process → Journal → inquiry  
4. **Quiet luxury UI** — measured type, pill CTAs, full-bleed photography, mobile Menu drawer  
5. **Motion with restraint** — smooth scroll, section reveals, hover states that feel finished

Designed as a portfolio-grade case study that can later ship live on Vercel and into the bndlabs / Sanity CMS as a published work entry.

---

## Screenshots

### Home

![Lacro Vale home hero](docs/screenshots/01-home-hero.png)

### Studio

![Lacro Vale studio page](docs/screenshots/02-studio.png)

### Residences

![Lacro Vale residences page](docs/screenshots/03-residences.png)

### Journal

![Lacro Vale journal page](docs/screenshots/04-journal.png)

### Brand mark

![Lacro Vale mark](docs/screenshots/logo-mark.svg)

---

## What we designed this for

- A **luxury interior architecture** brand rooted in **Nigeria**  
- Portfolio and Behance-ready storytelling (later)  
- A coded site reviewers can click through the same way they open a Figma prototype  
- A foundation for Sanity case-study publishing and Vercel hosting

## What we coded this for

| Area | Delivery |
|------|----------|
| Sitemap | Homepage → Studio / Portfolio / Services / Journal / Contact |
| Studio | Methodology, The Team |
| Portfolio | Project Listing → Project Details |
| Services | Interior Direction → Material Curation → Spatial Planning → Final Styling → Start a project → Project Inquiry Submitted |
| Journal | All Articles → Article Details |
| Contact | Process & FAQ, Inquiry Form |
| Brand | LV monogram mark + light mark + wordmark + favicon |
| Imagery | Generated Nigeria-fit interiors under `public/images/` |
| Motion | Smooth scroll, intersection reveals, drawer transitions |
| Responsive | Desktop / tablet / mobile with text Menu / Close drawer |

---

## Local development

```bash
npm install
npm run dev
```

Open http://127.0.0.1:5174/

```bash
npm run build
npm run preview
```

---

## Project structure

```text
public/
  brand/          # mark.svg, mark-light.svg, wordmark.svg
  images/         # site photography
src/
  App.tsx         # pages + shared chrome
  data.ts         # copy, nav, projects, journal
  index.css       # tokens, logo lockup, motion
docs/screenshots/ # README captures
```

---

## Brand notes

- **Name:** Lacro Vale  
- **Market:** Nigeria (Lagos Island–facing quiet luxury)  
- **Colors:** ink `#141414`, mute `#939191`, paper `#ffffff`, mist `#f4f4f4`  
- **Voice:** measured, calm, craft-led. No template clichés.

---

## Roadmap (next)

1. Logo refinement in Figma (same production standard as Greenstone)  
2. Publish case study into Sanity / bndlabs CMS  
3. Deploy production build to Vercel  
4. Optional Behance presentation boards after the live site is locked

---

## License / ownership

Private project. Contributor: **Bodunde Emmanuel (@godadcore)** only.
