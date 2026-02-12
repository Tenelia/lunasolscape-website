# Architecture Documentation

## System Overview

LunaSolscape is a full-stack e-commerce application built with Next.js and Payload CMS. This document provides a detailed view of the system architecture for developers.

## Technology Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | Next.js 15, React 19, TailwindCSS 4 | UI rendering, routing, styling |
| Backend | Payload CMS 3.76 | Content management, API layer |
| Database | PostgreSQL | Persistent data storage |
| Payments | Stripe | Payment processing |
| Testing | Vitest, Playwright, axe-core | Unit, E2E, and accessibility testing |

## Directory Structure

```
src/
├── app/                    # Next.js App Router
│   ├── (payload)/          # Payload CMS admin routes (excluded from main layout)
│   ├── api/                # REST API endpoints
│   │   ├── cart/           # Cart operations
│   │   ├── orders/         # Order management
│   │   ├── products/       # Product queries
│   │   └── stripe/         # Stripe webhooks
│   └── [pages]/            # Public pages
├── collections/            # Payload collection schemas
├── blocks/                 # Payload layout builder blocks
├── globals/                # Payload global configurations
├── components/             # React components
├── contexts/               # React context providers
├── lib/                    # Utilities and helpers
├── access/                 # Payload access control functions
├── plugins/                # Custom Payload plugins
└── utilities/              # Shared utility functions
```

## Data Flow

### Page Request Flow

```
Browser Request
      │
      ▼
┌─────────────────────────────────────┐
│         Next.js App Router          │
│  ┌─────────────────────────────┐   │
│  │     Server Components       │   │
│  │  - Static Generation (SSG)  │   │
│  │  - Server Rendering (SSR)   │   │
│  └─────────────────────────────┘   │
└─────────────────────────────────────┘
      │
      ▼
┌─────────────────────────────────────┐
│          Payload CMS API            │
│  ┌───────────┐  ┌───────────┐      │
│  │  GraphQL  │  │   REST    │      │
│  └───────────┘  └───────────┘      │
└─────────────────────────────────────┘
      │
      ▼
┌─────────────────────────────────────┐
│            PostgreSQL               │
│  Products, Orders, Users, Media     │
└─────────────────────────────────────┘
```

### Cart & Checkout Flow

```
┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
│  Browse  │───▶│ Add to   │───▶│ Checkout │───▶│ Payment  │
│ Products │    │   Cart   │    │   Page   │    │ (Stripe) │
└──────────┘    └──────────┘    └──────────┘    └──────────┘
                     │                               │
                     ▼                               ▼
              ┌──────────────┐              ┌──────────────┐
              │ CartContext  │              │   Webhook    │
              │ (React)      │              │  /api/stripe │
              └──────────────┘              └──────────────┘
                     │                               │
                     ▼                               ▼
              ┌──────────────┐              ┌──────────────┐
              │ /api/cart    │              │ Order Record │
              │ (Server)     │              │ (Database)   │
              └──────────────┘              └──────────────┘
```

## Theme System

### Architecture

```
┌─────────────────────────────────────────────────────────┐
│                    ThemeProvider                        │
│  ┌───────────────────────────────────────────────────┐ │
│  │  State: isDark (boolean)                          │ │
│  │  Storage: localStorage ('theme')                  │ │
│  │  Default: System preference                       │ │
│  └───────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────┘
                          │
                          │ useTheme() hook
                          ▼
┌─────────────────────────────────────────────────────────┐
│                    Components                           │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐    │
│  │ ProductCard │  │    Hero     │  │   Navbar    │    │
│  │             │  │             │  │             │    │
│  │ isDark prop │  │ isDark prop │  │ isDark prop │    │
│  └─────────────┘  └─────────────┘  └─────────────┘    │
└─────────────────────────────────────────────────────────┘
                          │
                          │ Helper functions
                          ▼
┌─────────────────────────────────────────────────────────┐
│              Theme-Aware Tailwind Classes               │
│  ┌─────────────────────────────────────────────────┐   │
│  │ getAccentColor()    → text-purple-400 | orange-700 │
│  │ getCardBackground() → bg-gray-800 | bg-white      │
│  │ getMetaColor()      → text-gray-400 | text-gray-500│
│  └─────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────┘
```

### Color Palettes

| Mode | Name | Primary Colors | Accent Colors |
|------|------|----------------|---------------|
| Light | Sunrise | White, Gray-100 | Orange-700, Pink, Yellow |
| Dark | Moonrise | Gray-800, Gray-900 | Purple-400, Blue, Indigo |

All color combinations meet WCAG 2.1 AA contrast requirements (4.5:1 for normal text).

## Component Patterns

### Theme-Aware Styling Pattern

Components use helper functions to return appropriate Tailwind classes:

```tsx
const MyComponent = () => {
  const { isDark } = useTheme()
  
  const getBackground = () => isDark ? 'bg-gray-800' : 'bg-white'
  const getTextColor = () => isDark ? 'text-white' : 'text-gray-900'
  
  return (
    <div className={getBackground()}>
      <p className={getTextColor()}>Content</p>
    </div>
  )
}
```

### Why Helper Functions?

1. **Consistent contrast**: Ensures WCAG AA compliance
2. **Single source of truth**: Color decisions in one place
3. **Easy maintenance**: Change palette in helper, propagates everywhere
4. **Type safety**: TypeScript ensures valid class names

## API Routes

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/products` | GET | List/filter products |
| `/api/cart` | GET, POST, DELETE | Cart operations |
| `/api/orders` | GET, POST | Order management |
| `/api/stripe/webhooks` | POST | Stripe event handling |
| `/graphql` | POST | GraphQL queries |

## Payload CMS Collections

| Collection | Purpose | Key Fields |
|------------|---------|------------|
| Products | Product catalog | name, price, variants, images |
| Orders | Customer orders | items, total, status, customer |
| Users | Customer accounts | email, name, orders |
| Media | Image uploads | url, alt, sizes |
| Pages | CMS pages | title, content, layout |

## Environment Variables

| Variable | Required | Purpose |
|----------|----------|---------|
| `DATABASE_URI` | Yes | PostgreSQL connection string |
| `PAYLOAD_SECRET` | Yes | Payload encryption key |
| `STRIPE_SECRET_KEY` | Yes | Stripe API key |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Yes | Stripe public key |
| `STRIPE_WEBHOOKS_SIGNING_SECRET` | Yes | Webhook verification |
| `PREVIEW_SECRET` | No | Draft preview authentication |

## Testing Strategy

### Unit Tests (Vitest)

- Color contrast validation
- API input validation
- Utility function tests

### E2E Tests (Playwright)

- Page navigation
- Cart functionality
- Checkout flow
- Accessibility audits (axe-core)

### Accessibility Testing

```bash
npm run test:accessibility  # Playwright + axe-core
npm run validate:colors     # Color palette validation
```

## Deployment

### Vercel (Recommended)

1. Environment variables configured in Vercel dashboard
2. Build command: `next build`
3. Automatic deployments on git push
4. Preview deployments for PRs

### Build Considerations

- Payload CMS requires `DATABASE_URI` at build time for type generation
- Build skips Payload initialization if `PAYLOAD_SECRET` unavailable
- Static pages pre-rendered, dynamic pages use SSR

## Performance Optimizations

1. **Static Generation**: Product pages pre-rendered where possible
2. **Image Optimization**: Sharp for responsive images
3. **Code Splitting**: Next.js automatic chunking
4. **Caching**: Payload CMS caching layer

## Security Measures

1. **Input Validation**: Zod schemas on all API inputs
2. **Environment Validation**: Required vars checked at startup
3. **Stripe Security**: Webhook signature verification
4. **Access Control**: Payload access functions for authorization
