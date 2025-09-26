# Professional Product Manager Portfolio Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from modern SaaS and professional portfolio sites like Linear, Notion, and premium agency portfolios. Focus on clean, data-driven aesthetics that convey expertise and credibility.

## Core Design Elements

### Color Palette
**Primary Colors:**
- Light mode: 220 15% 97% (near-white background), 220 13% 18% (dark text)
- Dark mode: 220 13% 18% (dark background), 220 15% 97% (light text)

**Accent Colors:**
- Primary brand: 217 91% 60% (professional blue)
- Success/metrics: 142 71% 45% (growth green)
- Warning/attention: 25 95% 53% (selective orange)

**Gradients:**
- Hero background: Subtle gradient from 220 15% 97% to 217 91% 98% in light mode
- Card overlays: Linear gradients with 217 91% 60% to 142 71% 45% for metric highlights

### Typography
**Font Stack:** Inter (Google Fonts) for all text
- Headlines: 600-700 weight, generous line height (1.2)
- Body text: 400-500 weight, readable sizes (16px+)
- Metrics/KPIs: 700 weight, larger sizing for emphasis

### Layout System
**Tailwind Spacing Units:** Consistently use 2, 4, 6, 8, 12, 16, 24
- Component padding: p-6, p-8
- Section margins: mb-16, mb-24
- Grid gaps: gap-6, gap-8

### Component Library

**Navigation:**
- Clean horizontal nav with subtle background blur
- Active states with underline accent in brand blue
- Mobile hamburger with slide-out drawer

**Cards:**
- Elevated cards with subtle shadows and rounded corners (rounded-xl)
- Hover states with gentle lift animation
- Case study cards feature metric badges prominently

**Buttons:**
- Primary: Solid brand blue with white text
- Secondary: Outline variant with brand blue border
- CTA buttons: Slightly larger with generous padding (px-8 py-4)

**Data Visualization:**
- KPI counters with animated count-up effects
- Metric badges with color-coded backgrounds
- Timeline components with vertical progression lines
- Before/after UI carousels with smooth transitions

### Animations
**Minimal Approach:**
- Scroll-reveal animations with subtle fade-up (translate-y-4)
- Counter animations for metrics
- Smooth transitions on hover states (transition-all duration-200)

## Page-Specific Design

### Homepage Hero
- Full-viewport hero with subtle gradient background
- Large headline typography emphasizing "Product Manager"
- Animated KPI counters prominently displayed
- Two primary CTAs: "View Case Studies" and "Contact"

### Case Studies Section
- Card grid layout with sophisticated filtering UI
- Each card shows key metrics as visual badges
- Detailed pages follow STAR format with clear visual hierarchy
- Interactive elements like stakeholder maps and risk logs

### About Page
- Professional headshot placeholder with subtle border treatment
- Skills matrix displayed as progress indicators or badge cloud
- Tools section with recognizable brand icons (Jira, Mixpanel, etc.)

## Images
**Hero Section:** No large hero image - focus on clean typography and animated metrics
**Case Studies:** Include placeholder mockups of dashboard screenshots, before/after UI comparisons
**About Page:** Professional headshot placeholder (square format, subtle shadow)
**Process Section:** Simple icon illustrations for each framework/methodology

## Accessibility & Performance
- High contrast ratios (4.5:1 minimum)
- Focus states with visible blue outline
- Semantic HTML structure with proper heading hierarchy
- Lazy-loaded images with proper alt text
- Skip-to-content link for keyboard navigation

This design approach balances professionalism with modern web aesthetics, ensuring the portfolio effectively showcases PM expertise while maintaining excellent usability across devices.