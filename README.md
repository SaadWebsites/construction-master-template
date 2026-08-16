# Northgate Build Co. — Construction Master Template

A premium, animation-rich marketing site for construction / general-contracting
businesses, built as a **master template**: one config file drives every page,
and each client site is a full static export you can host anywhere.

Built with Next.js (App Router), TypeScript, and Tailwind CSS v4. Zero runtime
dependencies for animations — everything is CSS keyframes + an Intersection
Observer hook. Fully responsive, respects `prefers-reduced-motion`, ships with
an animated cursor (desktop only), scroll-reveal system, and a slow crossfade
hero slideshow.

---

## Quick start

```bash
npm install
npm run dev        # http://localhost:3000
```

## Sell a client site in 3 steps

1. **Edit one file** — `src/data/site.ts` contains every business detail,
   service, project, testimonial, team member, and the accent color. Nothing is
   hardcoded anywhere else.
2. **Swap images** — every image is a URL built by the `img()` helper
   (Unsplash by default). Replace the demo URLs with your client's photos.
3. **Build & ship** — `npm run build` produces a fully static site in `out/`
   that runs on Netlify, Vercel, GitHub Pages, or any static host.

```
npm run build   # static export → out/
npm run lint    # eslint
```

---

## Customizing a client site

### `src/data/site.ts` — the whole site in one file

| Section | What it drives |
| --- | --- |
| `site` | Business name, logo monogram, tagline, description, phone/email/address, service areas, stats (years, projects, completion rate), social links, business hours, header/footer navigation, **`accentColor`** |
| `services` | All 6 service cards, each service's own page (`/services/<slug>`), hero + appointment dropdown |
| `projects` | Project pages (`/projects/<slug>`), featured project, project filter categories |
| `industries` | Industries page cards + related projects |
| `testimonials` | Homepage testimonial scroller (two counter-scrolling rows of cards) |
| `teamMembers` | About page team grid |
| `certifications` | Homepage "Licensed, Insured, Committed" trust strip |
| `quoteOptions` | Quote-form service/contact choices |
| `contactProjectTypes` | Contact form project-type dropdown |

The file is commented with `// DEMO` markers on every value to replace.

### Changing the theme color

The whole site uses a single accent:

- `site.accentColor` in `src/data/site.ts`
- The `:root` tokens in `src/app/globals.css` (`--accent`, `--accent-strong`,
  `--accent-soft`, `--charcoal`, `--coal`, `--background`, `--smoke`,
  `--line`, `--muted`)
- A few hard-coded glow shadows use the accent rgba — search
  `rgba(217,154,43` in `src/components/` if you want a different hue.

Current default theme: **forest + amber** (deep green charcoal with a warm
amber accent).

### Built-in animations

- `Reveal` — scroll-triggered fade/slide/pop for any element.
- `RevealWords` / `RevealImage` — staggered word reveal, masked image reveal.
- `CountUp` — animated stat counters.
- `HeroSlideshow` — slow crossfade hero photos with a focus-in effect.
- `TestimonialScroller` — two rows of testimonial cards scrolling in opposite
  directions; pauses on hover.
- `Marquee` — pure-CSS infinite text strips.
- `CustomCursor` — Framer-style dot + ring (auto-disabled on touch & reduced
  motion).

All animations automatically disable under `prefers-reduced-motion`.

### Forms

- **Quote form** (`/quote`) — 8-step guided wizard with progress bar, file
  upload, and a styled confirmation screen.
- **Appointment form** — sits in the homepage hero; pre-fills the service from
  the `/?service=` or `/#appointment` link.
- **Contact form** (`/contact`) — quick message + project type.

Forms are demo-only (no backend). Wire them to your own endpoint (Formspree,
email, or an API route) in `src/components/*Form.tsx` where the submit
handler lives.

---

## Structure

```
src/
  app/            pages (home, services, projects, industries, about, contact, quote, 404)
  components/     UI kit + animation primitives
  data/site.ts    ★ THE config file you edit per client
  lib/            hooks (useInView) and utilities
```

## License

Customize, rebrand, and resell for your own clients. Don't redistribute this
template as a free/open-source product.
