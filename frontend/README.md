# Dark SaaS Landing Page

A modern, high-engagement dark SaaS landing page built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Next.js 14** with App Router
- **TypeScript** for type safety
- **Tailwind CSS** for styling
- **Framer Motion** for smooth animations
- **Config-driven** design - easily customize all content from `lib/siteConfig.ts`
- **Fully responsive** from mobile to desktop
- **Dark theme** with neon green accents and soft glows
- **Accessible** with WCAG-compliant color contrast and semantic HTML

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customization

All content is managed through `lib/siteConfig.ts`. Simply update the config object to customize:

- Product name and taglines
- Navigation links
- Feature descriptions
- Pricing plans
- Testimonials
- CTAs and more

No need to touch component files!

## Components

- `Navbar` - Sticky navigation with mobile menu
- `Hero` - Hero section with gradient effects
- `LogoStrip` - Trusted by logos
- `FeatureAccordion` - Expandable feature list
- `FeatureGrid` - Feature cards with hover effects
- `HighlightSection` - Security highlight with visual
- `PricingSection` - Three-tier pricing cards
- `Testimonials` - Customer testimonial grid
- `CTASection` - Final call-to-action
- `Footer` - Simple footer with links

## Tech Stack

- Next.js 14
- TypeScript
- Tailwind CSS
- Framer Motion
- React 18

## License

MIT
