# My Developer Portfolio

A modern, high-performance developer portfolio and blog built with **Gatsby**, **Contentful**, **Netlify**, and **Google Tag Manager** — JAMstack architecture.

## Quick Start

```bash
git clone https://github.com/yourusername/my-portfolio.git
cd my-portfolio
cp .env.example .env   # fill in credentials
npm install
gatsby develop         # → http://localhost:8000
```

### Run with Docker

```bash
docker-compose up --build        # → http://localhost:8000
docker-compose up --build -d     # background
docker-compose logs -f app
docker-compose down
```

## Environment Variables

| Variable | Description |
|---|---|
| `CONTENTFUL_SPACE_ID` | Contentful Space ID |
| `CONTENTFUL_ACCESS_TOKEN` | Contentful Delivery API token |
| `CONTENTFUL_PREVIEW_TOKEN` | Contentful Preview API token |
| `GATSBY_SITE_URL` | Live site URL for JSON-LD |
| `GATSBY_GTM_ID` | GTM container ID (GTM-XXXXXXX) |

## Architectural Choices

### Why Static Site Generation (SSG) with Gatsby?

This project uses **Gatsby** (SSG) rather than SSR (Next.js) or CSR (Create React App).

**1. Performance** — Pages are pre-rendered at build time and served from Netlify's global CDN. Zero database queries per request, sub-100ms TTFB globally, maximum Core Web Vitals scores.

**2. Security** — No live server or database exposed to the internet. Serving static files eliminates SQL injection, RCE exploits, and session hijacking entirely. `netlify.toml` security headers (CSP, HSTS, X-Frame-Options) further harden delivery.

**3. Content Nature** — Blog posts and projects change a few times a week at most. SSR re-queries the CMS on every request for unchanged content — wasteful. SSG rebuilds only when a CMS webhook fires. Gatsby's incremental builds regenerate only affected pages.

**SSR trade-off**: Next.js SSR is better for per-user personalised HTML, real-time data, or very large sites where full rebuilds are slow. None apply here.

**CSR trade-off**: CRA sends an empty HTML shell — bad for SEO crawlers and social sharing. A portfolio lives by discoverability, ruling CSR out entirely.

## Content Models (Contentful)

### BlogPost
| Field | Type | Required |
|---|---|---|
| title | Short Text | ✓ |
| slug | Slug | ✓ |
| publishedAt | Date & Time | ✓ |
| coverImage | Media | ✓ |
| body | Rich Text | ✓ |
| tags | Array of Text | ✗ |

### Project
| Field | Type | Required |
|---|---|---|
| title | Short Text | ✓ |
| slug | Slug | ✓ |
| description | Long Text | ✓ |
| screenshots | Array of Media | ✓ |
| tags | Array of Text | ✓ |
| githubUrl | URL | ✗ |
| liveUrl | URL | ✗ |

### WorkExperience
| Field | Type | Required |
|---|---|---|
| company | Short Text | ✓ |
| role | Short Text | ✓ |
| startDate | Date | ✓ |
| endDate | Date | ✗ |
| achievements | Rich Text | ✓ |

## JSON-LD Schemas

| Page | Schema |
|---|---|
| `/` | `Person` |
| `/blog/:slug` | `Article` |
| `/projects/:slug` | `CreativeWork` |

Validate at [Google Rich Results Test](https://search.google.com/test/rich-results).

## GTM dataLayer Events

| Event | data-testid | Extra Keys |
|---|---|---|
| `outbound_link_click` | `outbound-link` | `link_url` |
| `project_card_click` | `project-card-link` | `project_name` |
| `scroll_depth` | — | `scroll_percent` (25/50/75/100) |

## License
MIT
