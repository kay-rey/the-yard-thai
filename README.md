<div align="center">
  <img src="public/images/logo/FullLogo_Transparent_NoBuffer.png" alt="The Yard Thai Cuisine Logo" width="200" height="auto" />

  # The Yard Thai Cuisine Website

  [![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)
  [![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![Sanity](https://img.shields.io/badge/Sanity-4-FF3E00?style=for-the-badge&logo=sanity)](https://sanity.io/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

  *A modern, responsive website for The Yard Thai Cuisine restaurant located in Agoura Hills, California*
</div>

---

A modern, responsive website for **The Yard Thai Cuisine** in Agoura Hills, CA. Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, and Sanity CMS for live menu management.

**Live Website**: [https://theyardthai.com](https://theyardthai.com)

## Features

- **Responsive Design**: Mobile-first layout across Home, Menu, and Catering pages
- **Real-time Store Status**: Live Pacific-time Open / Closing Soon / Closed indicator shared across Navbar, Location Section, and Footer
- **Interactive Menu**: Powered by Sanity CMS (`sanityFetch` + `SanityLive`) with category filtering, dish search, dietary badges (Popular, Spicy, Vegetarian, Gluten-Free), and detail modals
- **Catering & Events**: Interactive lightbox photo gallery (`yet-another-react-lightbox`), tray sizing info, and direct phone booking CTA
- **Local SEO**: Canonical URLs, Open Graph/Twitter metadata, `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, and Restaurant + Breadcrumb JSON-LD structured data

## Color Palette

- **Golden Yellow (`--golden-yellow`)**: `#f1a244`
- **Warm Amber (`--warm-amber`)**: `#d97706`
- **Terracotta (`--terracotta`)**: `#b45309`
- **Light Cream (`--light-cream`)**: `#fff8eb`
- **Charcoal (`--charcoal`)**: `#4a2c11`

## Getting Started

### Prerequisites

- Node.js 18+
- pnpm 12+

### Installation & Development

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

```bash
pnpm dev      # Start Next.js dev server with Turbopack
pnpm build    # Build production bundle
pnpm start    # Start production server
pnpm lint     # Run ESLint (Next.js core-web-vitals + TypeScript)
```

### Environment Variables

Create a `.env.local` file in the project root:

```bash
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_READ_TOKEN=your_read_token # optional for published-only live content
```

## Project Structure

```text
src/
├── app/
│   ├── (site)/                 # Public restaurant routes with Navbar & Footer
│   │   ├── layout.tsx          # Site layout, Restaurant JSON-LD, Analytics, SanityLive
│   │   ├── page.tsx            # Homepage
│   │   ├── menu/               # Menu page + error boundary
│   │   └── catering/           # Catering & Special Events page
│   ├── studio/[[...tool]]/     # Embedded Sanity Studio (isolated from site chrome)
│   ├── layout.tsx              # Root HTML, fonts, and base metadata
│   ├── not-found.tsx           # Branded 404 page
│   ├── manifest.ts             # Web app manifest
│   ├── robots.ts               # Robots.txt
│   └── sitemap.ts              # Dynamic sitemap
├── components/                 # UI & feature components
├── data/                       # Menu category definitions
├── lib/                        # Restaurant info, store hours, Sanity queries, JSON-LD
└── sanity/                     # Sanity schema, client, image builder, live setup
```

## Contact

- **Address**: 5889 Kanan Rd, Agoura Hills, CA 91301
- **Phone**: (818) 532-7272
- **Website**: [https://theyardthai.com](https://theyardthai.com)
