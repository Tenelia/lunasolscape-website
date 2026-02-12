# LunaSolscape E-commerce Website

A modern, accessible e-commerce template for jewelry and accessories, featuring a celestial-inspired design system with WCAG 2.1 AA compliant theming.

## Project Overview

LunaSolscape is designed as a reusable e-commerce template for curated accessories and jewelry. The platform offers an immersive shopping experience inspired by celestial themes, featuring dynamic light/dark mode transitions with sunrise (warm) and moonrise (cool) color palettes. Built with accessibility-first principles.

## Key Features

### Core E-commerce Functionality
- **Product Catalog Management**: Product browsing, search, and filtering
- **Shopping Cart & Checkout**: Secure purchasing flow with Stripe integration
- **Customer Account Management**: SSO integration ready (Google, Apple, Facebook, Microsoft)
- **Order Management**: Order history and tracking
- **Mobile-Responsive Design**: Optimized for all devices and screen sizes

### Design System
- **Dynamic Theme System**: Light mode (sunrise palette) and dark mode (moonrise palette) with smooth transitions
- **WCAG 2.1 AA Compliance**: All color combinations validated for accessibility standards
- **Curated Collections**: Thoughtfully organized product categories and designer collections
- **Brand Blog**: Markdown-supported content management for brand storytelling

### Technical Features
- **Payment Integration**: Stripe payment processing with webhook support
- **Shopping Cart**: Server-side cart management with guest checkout support
- **Product Variants**: Native variant support via Payload Ecommerce Plugin
- **Admin Dashboard**: Powered by Payload CMS for content and product management
- **SEO Optimized**: Built-in SEO plugin with Next.js for optimal performance
- **GraphQL API**: Flexible API layer for data querying
- **Layout Builder**: Dynamic page layouts with customizable blocks

## Technology Stack

### Frontend
- **Next.js 15.4**: React-based framework with App Router and server-side rendering
- **TailwindCSS 4.1**: Utility-first CSS framework for responsive design
- **React 19.1**: Modern React with latest features
- **TypeScript 5.7**: Type-safe development environment

### Backend & CMS
- **Payload CMS 3.76**: Headless CMS for content and product management
- **Payload Ecommerce Plugin**: Enterprise-grade ecommerce functionality
- **Payload SEO Plugin**: Built-in SEO management
- **Payload Form Builder Plugin**: Contact forms and more
- **PostgreSQL**: Relational database via `@payloadcms/db-postgres`
- **Stripe 18.5**: Payment processing integration
- **GraphQL 16**: API layer for efficient data querying

### Testing & Quality
- **Vitest 4.0**: Unit testing framework
- **Playwright 1.58**: End-to-end testing with accessibility audits
- **axe-core**: Automated accessibility testing
- **ESLint & Prettier**: Code quality and formatting
- **Sharp**: Image optimization and processing

## Getting Started

### Prerequisites
- Node.js 22+ 
- npm or yarn package manager
- PostgreSQL database (for Payload CMS features)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lunasolscape-website
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Copy the example environment file
cp .env.example .env.local

# Configure your environment variables:
# - DATABASE_URI (PostgreSQL connection string)
# - PAYLOAD_SECRET (random secret key)
# - STRIPE_SECRET_KEY (Stripe secret key)
# - NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY (Stripe publishable key)
# - STRIPE_WEBHOOKS_SIGNING_SECRET (Stripe webhook secret)
# - PREVIEW_SECRET (for draft previews)
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

## Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run build:vercel`: Build for Vercel deployment (skips Payload build)
- `npm run start`: Start production server
- `npm run lint`: Run ESLint
- `npm run lint:fix`: Fix ESLint issues
- `npm run format`: Format code with Prettier
- `npm run format:check`: Check code formatting
- `npm run type-check`: Run TypeScript type checking
- `npm run generate:types`: Generate Payload CMS types (requires DATABASE_URI)
- `npm run validate:colors`: Validate color palettes meet WCAG AAA standards
- `npm run test:accessibility`: Run accessibility tests

## Project Structure

```
lunasolscape-website/
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── (payload)/         # Payload CMS admin routes
│   │   ├── api/               # API routes (cart, orders, products, stripe)
│   │   ├── about/             # About page
│   │   ├── blog/              # Blog pages
│   │   ├── cart/              # Shopping cart
│   │   ├── checkout/          # Checkout flow
│   │   ├── products/          # Product catalog and detail pages
│   │   ├── auth/              # Authentication page
│   │   ├── privacy/           # Privacy policy
│   │   ├── terms/             # Terms of service
│   │   └── ...                # Other pages
│   ├── components/            # Reusable React components
│   │   ├── AnimatedBackground.tsx   # Celestial background effects
│   │   ├── Hero.tsx                 # Homepage hero section
│   │   ├── Navbar.tsx               # Navigation with theme toggle
│   │   ├── ProductCard.tsx          # Product display card
│   │   ├── FeaturedProducts.tsx     # Featured products section
│   │   ├── ThemeProvider.tsx        # Light/dark mode context
│   │   └── ...
│   ├── collections/           # Payload CMS collection schemas
│   ├── blocks/                # Payload layout builder blocks
│   ├── globals/               # Payload global configurations
│   ├── contexts/              # React contexts (Cart, etc.)
│   ├── lib/                   # Utility functions and helpers
│   │   ├── colors/            # Color palette definitions
│   │   ├── payload.ts         # Payload client helpers
│   │   └── utils.ts           # General utilities
│   ├── access/                # Payload access control
│   ├── plugins/               # Custom Payload plugins
│   └── utilities/             # Shared utilities
├── tests/
│   ├── unit/                  # Vitest unit tests
│   └── e2e/                   # Playwright E2E tests
├── scripts/                   # Build and validation scripts
├── docs/                      # Documentation
├── public/                    # Static assets
├── package.json               # Dependencies and scripts
├── next.config.ts             # Next.js configuration
├── src/payload.config.ts      # Payload CMS configuration
├── tailwind.config.ts         # TailwindCSS configuration
└── tsconfig.json              # TypeScript configuration
```

## Key Components

### ThemeProvider
Manages the dynamic light/dark mode system with celestial-inspired color palettes. Provides `isDark` boolean to child components for consistent theme-aware styling.

### ProductCard & FeaturedProducts
Display product information with WCAG-compliant color contrast. Use theme-aware helper functions (`getAccentColor`, `getCardBackground`, etc.) for consistent styling across light and dark modes.

### Hero
Main landing section with brand messaging, feature highlights, and call-to-action buttons.

### AnimatedBackground
Dynamic background component that creates the celestial atmosphere with smooth color transitions based on current theme.

### Navbar
Site navigation with integrated theme toggle button for switching between light and dark modes.

## Architecture

See [docs/architecture.md](docs/architecture.md) for detailed architecture documentation.

### High-Level Overview

```
┌─────────────────────────────────────────────────────────────────────┐
│                           Client Browser                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐                 │
│  │ Light Mode  │  │ Dark Mode   │  │ Theme Toggle│                 │
│  │ (Sunrise)   │  │ (Moonrise)  │  │             │                 │
│  └─────────────┘  └─────────────┘  └─────────────┘                 │
└─────────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────────┐
│                        Next.js App Router                           │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                    React Components                          │   │
│  │  ThemeProvider → ProductCard, Hero, Navbar, etc.            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐              │
│  │  /products   │  │    /cart     │  │  /checkout   │              │
│  │  /blog       │  │   /about     │  │   /api/*     │              │
│  └──────────────┘  └──────────────┘  └──────────────┘              │
└─────────────────────────────────────────────────────────────────────┘
                              │
          ┌───────────────────┼───────────────────┐
          ▼                   ▼                   ▼
┌─────────────────┐  ┌─────────────────┐  ┌─────────────────┐
│   Payload CMS   │  │   Stripe API    │  │   PostgreSQL    │
│  (Admin Panel)  │  │   (Payments)    │  │   (Database)    │
│  /admin/*       │  │   Webhooks      │  │                 │
└─────────────────┘  └─────────────────┘  └─────────────────┘
```

### Theme System Architecture

The theme system uses React Context to propagate theme state:

1. **ThemeProvider** wraps the application and manages `isDark` state
2. Components receive `isDark` via `useTheme()` hook
3. Helper functions (`getAccentColor()`, `getCardBackground()`, etc.) return theme-appropriate Tailwind classes
4. All colors validated for WCAG 2.1 AA contrast ratios

## Deployment

### Vercel (Recommended)
The project is optimized for Vercel deployment with automatic builds and deployments:

1. Connect your repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on git push

## Features Roadmap

### Current (v0.2)
- Core e-commerce functionality
- Payment gateway integration (Stripe)
- Product catalog with filtering and sorting
- Blog with Markdown support
- WCAG 2.1 AA compliant theming
- Mobile-responsive design
- Unit and E2E test coverage

### Planned Enhancements
- Customer account management with SSO
- Order tracking and shipping integration
- Multi-language support
- Loyalty and referral programs
- User-generated content and reviews
- Marketplace integrations

## Performance

- **Page Load Times**: Optimized with Next.js static generation and SSR
- **Mobile Optimization**: Fully responsive across all devices
- **SEO**: Optimized with Payload SEO plugin and Next.js metadata
- **Accessibility**: WCAG 2.1 AA compliant color contrast and semantics

## Security

- Environment variable validation with Zod schemas
- Secure payment processing via Stripe (PCI compliant)
- Input validation on all API endpoints
- GDPR and CCPA compliant data handling patterns

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push to branch: `git push origin feature/new-feature`
5. Submit a pull request

## Code Quality

- Use TypeScript for type safety
- Follow ESLint and Prettier configurations
- Write meaningful commit messages
- Add tests for new features
- Document complex functionality

## License

This project is licensed under the terms specified in the LICENSE file.

## Acknowledgments

- Built with Next.js and the React ecosystem
- UI components powered by TailwindCSS
- Content management by Payload CMS
- Inspired by Mosquito Killer