# DriveM8 Landing Page - Product Requirements Document

## Project Overview
A high-converting landing page for DriveM8, an Australian business selling portable Apple CarPlay and Android Auto units for used and second-hand cars.

## Original Problem Statement
Build a phenomenal landing page that attracts the perfect buyer for DriveM8's portable CarPlay and Android Auto units.

## User Personas
1. **Used Car Owner** - Age 25-55, owns a 2010-2018 car, wants modern tech without expensive dealer upgrades
2. **Value-Conscious Buyer** - Looking for affordable car tech solutions, interested in deals and guarantees
3. **Tech Enthusiast** - Wants wireless connectivity, streaming, and navigation in their existing vehicle

## Core Requirements (Static)

### Design Style
- **Bold & Dynamic** - Energetic, exciting, automotive feel
- **Modern Color Palette** - Cyan/Blue gradients with dark slate backgrounds (avoiding prohibited purple/pink combinations)
- **Automotive-Inspired** - Professional, tech-focused aesthetic
- **Conversion-Optimized** - Clear CTAs, trust badges, social proof

### Key Sections
1. ✅ Hero Section with bold headline
2. ✅ Trust Badges Section (100-day trial, warranty, shipping)
3. ✅ Product Showcase (M11 MAX, M7 PRO)
4. ✅ Key Features/Benefits
5. ✅ Customer Testimonials
6. ✅ FAQ Section
7. ✅ Header with Navigation
8. ✅ Footer with Links

### Primary Goal
Direct purchase - Link to Shopify product pages

### Unique Selling Points (All Emphasized Equally)
- Wireless convenience (No wires, no hassle)
- Perfect for used/older cars
- Australian brand with local shipping
- Price value (50% off)

## What's Been Implemented

### Phase 1 - Frontend with Mock Data (December 13, 2025)
✅ **Components Created:**
- Header with sticky navigation and mobile menu
- Hero section with dynamic animations and dual CTAs
- Trust badges section highlighting guarantees
- Products section with M11 MAX and M7 PRO
- Features grid (6 key features with icons)
- Testimonials section with 3 reviews
- FAQ accordion with 6 common questions
- Footer with social links and policies

✅ **Design Features:**
- Custom animations (fade-in, slide-up, gradient animations)
- Responsive design for mobile, tablet, desktop
- Inter font family for modern typography
- Cyan-to-blue gradient CTAs with hover effects
- Dark slate background (avoiding prohibited gradients)
- Smooth scroll navigation
- Glass-morphism effects on cards

✅ **Mock Data:**
- Product information (prices, features, descriptions)
- Customer testimonials with ratings
- Feature descriptions
- FAQ content
- Trust badge information

✅ **Technical Stack:**
- React 19
- Tailwind CSS
- Shadcn UI components (accordion, badge, button, etc.)
- Lucide React icons
- Custom CSS animations

## Architecture
```
Frontend Only (Current)
├── Components (Modular, reusable)
├── Mock Data (Structured in /data/mock.js)
└── Responsive Design (Mobile-first)

Future: Backend Integration (Optional)
├── Contact form submission
├── Email newsletter signup
├── Analytics tracking
```

## API Contracts
Not applicable - Landing page is frontend-only with direct links to Shopify store

## Next Tasks / Prioritized Backlog

### P0 (Optional Enhancements)
- [ ] Add scroll-triggered animations for sections
- [ ] Implement video testimonial section
- [ ] Add comparison table between M11 MAX and M7 PRO
- [ ] Create a "How It Works" video or image carousel
- [ ] Add live chat widget integration

### P1 (Future Considerations)
- [ ] Email newsletter signup form (if backend needed)
- [ ] Analytics integration (Google Analytics, Facebook Pixel)
- [ ] A/B testing different hero headlines
- [ ] Mobile app download section (if applicable)
- [ ] Blog section for SEO content

### P2 (Nice to Have)
- [ ] Multi-language support
- [ ] Dark/Light mode toggle
- [ ] Product customization quiz
- [ ] Referral program section
- [ ] Installation guide embedded videos

## Success Metrics (Proposed)
- Click-through rate to Shopify product pages
- Time on page
- Scroll depth
- Mobile vs. Desktop conversion rates
- Bounce rate reduction

## Technical Notes
- All Shopify product URLs are hardcoded from existing DriveM8 website
- Images sourced from Unsplash (hero, testimonials) and DriveM8 Shopify CDN (products)
- No backend needed unless contact/newsletter features requested
- Page is fully static and can be deployed to any hosting platform
