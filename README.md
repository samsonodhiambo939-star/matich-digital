# Matich Digital

Full-stack web development agency based in Nairobi, Kenya. We build websites, systems, and mobile apps for businesses.

**Live:** [matich-digital.pages.dev](https://matich-digital.pages.dev)

## Tech Stack

- **Framework:** Next.js 15 (App Router, Static Export)
- **Styling:** Tailwind CSS 4
- **Deployment:** Cloudflare Pages
- **Images:** WebP (converted via Sharp)

## Pages

| Route | Content |
|---|---|
| `/` | Homepage — Hero, Services Preview, Portfolio Preview, Testimonials, CTA |
| `/services` | All 5 services with full descriptions |
| `/portfolio` | Case studies + all completed & ongoing projects |
| `/about` | About us, team, process |
| `/faq` | Frequently asked questions |
| `/contact` | Contact form + WhatsApp + email |
| `/blog` | Articles & insights |

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Build

```bash
npm run build
```

Static output goes to `out/`.

### Analyze Bundle

```bash
npm run analyze
```

## Project Structure

```
src/
  app/          # Pages (App Router)
  components/   # React components
  data/         # Blog post data
  public/       # Static assets (images)
```

## Features

- Static site export (fast, no server needed)
- SEO with sitemap.xml + robots.txt
- Blog with full article pages
- Contact form
- WhatsApp integration
- Responsive design
- Animated counters & carousels

## License

© 2026 Matich Digital. Built in Nairobi, Kenya.
