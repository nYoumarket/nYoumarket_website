# nYouMarket Website

The most trusted AI marketing platform for entrepreneurs. **Updated weekly. No fluff.**

## Overview

nYouMarket is a comprehensive AI marketing resource hub featuring:
- **200+ Articles** — Practitioner-written guides, tool reviews, case studies, and deep-dives on SEO, email, paid ads, content strategy, and more
- **8 Complete Guides** — In-depth, chapter-by-chapter playbooks on SEO, email marketing, paid ads, AI marketing, content strategy, social media, and CRO
- **Free Tools** — ROI calculator, keyword checker, and more
- **Category Navigation** — Browse articles and guides by topic with pagination

## Tech Stack

- **HTML5** — Semantic, accessible markup
- **CSS3** — Design system with tokens (colors, typography, spacing, radii, shadows)
- **Vanilla JavaScript** — Pagination, filtering, modals, scroll effects
- **Vite** (optional) — For build optimization if needed

## File Structure

```
├── index.html             # Homepage
├── blog.html              # Blog listing (200+ articles, 5 pages)
├── guide.html             # Guides hub (8 guides, 2 pages)
├── seo-guide.html         # Detail page for SEO Guide (7 chapters)
├── category.html          # Category pages with tabs (articles/guides)
├── article.html           # Single article template
├── comparison.html        # Comparison article template
├── resources.html         # Resources page
├── tools.html             # Tools directory
├── css/
│   ├── tokens.css         # Design system (colors, fonts, spacing)
│   ├── components.css     # Button, badge, input components
│   ├── nav.css            # Navigation styles
│   ├── pages.css          # Page-specific layouts
│   ├── footer.css         # Footer styles
│   └── mega.css           # Utility styles
├── js/
│   └── main.js            # Global scripts (scroll effects, modals, etc.)
├── assets/
│   └── icons/             # Icon assets
├── package.json           # Project metadata
└── vite.config.js         # Vite configuration
```

## Key Features

### Blog Page (blog.html)
- Featured article highlight
- 6 articles per page × 5 pages = 30 articles
- Category filter buttons
- Sidebar with popular posts and categories
- Pagination with smooth scrolling

### Guides Hub (guide.html)
- 8 complete marketing guides
- Topic filter tiles (SEO, Email, Paid Ads, AI, Content, Social, CRO)
- Live search functionality
- Guide cards with metadata (chapters, reading time, author, popularity)
- 2-page pagination

### Category Pages (category.html)
- **Articles Tab** — 48 SEO articles across 3 pages with sub-topic filters
- **Guides Tab** — 6 SEO-specific guides across 2 pages
- Independent pagination for each tab
- Newsletter CTA

### SEO Details
- JSON-LD schema markup on all collection pages
- BreadcrumbList for navigation
- Canonical tags on detail pages
- Article schema with author, datePublished, dateModified

## Getting Started

### Installation
```bash
# Clone the repository
git clone https://github.com/nYoumarket/nYoumarket_website.git
cd nYoumarket_website

# If using Node.js tooling
npm install
npm run dev
```

### Development
- Edit HTML files directly for content updates
- CSS variables in `css/tokens.css` for design changes
- JavaScript in `js/main.js` for interaction logic

### Build
```bash
npm run build
```

## SEO Optimizations

- ✅ Meta descriptions on all pages
- ✅ JSON-LD structured data (CollectionPage, Article, BreadcrumbList)
- ✅ Semantic HTML5
- ✅ Mobile-responsive design
- ✅ Fast loading (no external dependencies, vanilla JS)
- ✅ Proper canonical tags
- ✅ BreadcrumbList for site navigation

## Pages & Routes

| Page | URL | Purpose |
|------|-----|---------|
| Homepage | `/index.html` | Welcome, featured content |
| Blog | `/blog.html` | 200+ articles with pagination |
| Guides | `/guide.html` | 8 complete guides hub |
| SEO Guide | `/seo-guide.html` | 7-chapter SEO guide detail |
| Category | `/category.html` | SEO category with articles + guides tabs |
| Article Template | `/article.html` | Single article layout |
| Comparison | `/comparison.html` | Tool/service comparison |
| Tools | `/tools.html` | Free tool directory |
| Resources | `/resources.html` | Additional resources |

## Pagination Details

- **Blog Page**: 5 pages of articles (Prev / 1–5 / Next)
- **Guides Hub**: 2 pages of guides (Prev / 1–2 / Next)
- **Category Articles**: 3 pages (Prev / 1–3 / Next)
- **Category Guides**: 2 pages (Prev / 1–2 / Next)

All pagination is client-side with smooth scroll-to-section.

## Contributing

Found a way to improve the site or add content? Open a PR!

## License

© 2025 nYouMarket — LookOnline's Team. All rights reserved.

---

**Questions?** Contact: [support@nyoumarket.com](mailto:support@nyoumarket.com)
