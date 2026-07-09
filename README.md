# KMH Website — Next.js Rebuild

Kearney Material Handling website built with Next.js (App Router), Tailwind CSS, headless WordPress (CMS), and headless Shopify (e-commerce).

## Architecture

```
Next.js (Vercel)  ←→  WordPress REST API (content)
                  ←→  Shopify Storefront API (products)
                  ←→  HubSpot Forms API (lead capture)
```

## Local Development

### Prerequisites

- Node.js 18+
- Access to the WordPress admin (for Application Password)
- Access to the Shopify admin (for Storefront API token)

### Setup

```bash
# Clone the repo
git clone <repo-url>
cd kmh-website

# Install dependencies
npm install

# Create environment variables
cp .env.local.example .env.local
# Edit .env.local with your API credentials

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

The dev server fetches content from the live WordPress instance and product data from the live Shopify store. No local WordPress or Shopify setup required.

### Environment Variables

See `.env.local.example` for all required variables.

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── cement-silos/     # Pillar: Cement Silos
│   ├── aggregate-silos/  # Pillar: Aggregate Silos
│   ├── batching-plants/  # Pillar: Batching Plants
│   ├── silo-protection/  # Pillar: Silo Protection
│   ├── spares/           # Spare parts (Shopify products)
│   ├── resources/        # Articles & guides (WordPress posts)
│   ├── projects/         # Case studies
│   ├── tools/            # Interactive calculators
│   ├── contact/          # Contact & quote request
│   └── api/              # API routes (forms, revalidation)
├── components/
│   ├── ui/               # Base components (Button, Card, Badge, etc.)
│   ├── layout/           # Header, Footer, page shells
│   ├── sections/         # Page sections (Hero, CTA, FAQ, etc.)
│   ├── forms/            # Form components
│   └── tools/            # Calculator components
└── lib/
    ├── wordpress.ts      # WordPress API client
    ├── shopify.ts        # Shopify Storefront API client
    ├── metadata.ts       # SEO helpers & JSON-LD generators
    ├── types/            # TypeScript interfaces
    └── queries/          # GraphQL queries
```

## Git Workflow

- `main` — production (deployed to Vercel)
- `develop` — integration branch
- `feature/*` — feature branches (merge to develop via PR)

See `kmh-nextjs-rebuild-plan.md` for the full phased build plan.

## Brand Tokens

| Token | Hex | Usage |
|-------|-----|-------|
| Navy | `#1C244B` | Headers, nav, footer, primary buttons |
| Amber | `#EDB54E` | CTAs, highlights, accent elements |
| Slate 700 | `#334155` | Body text |
| Slate 50 | `#F8FAFC` | Section backgrounds |

## Key Commands

```bash
npm run dev       # Start development server
npm run build     # Production build
npm run start     # Start production server
npm run lint      # Run ESLint
```
