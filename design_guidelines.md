# Sopo API Gateway - Design Guidelines

## Design Approach

**Design System**: Material Design-inspired for enterprise software, emphasizing clarity, professionalism, and trust. Drawing from products like Linear, Stripe Dashboard, and modern SaaS interfaces for clean, data-forward aesthetics.

**Core Principle**: Enterprise-grade professionalism with accessible, modern visual language that communicates technical sophistication without overwhelming users.

## Color Palette

**Primary Theme**: Light blue/cyan palette
- Primary: Cyan/light blue (#0EA5E9 to #06B6D4 range)
- Background: Clean whites and very light grays (#FAFAFA, #F5F5F5)
- Text: Dark grays (#1F2937, #374151)
- Accents: Deeper blues for contrast (#0284C7)
- Success/Status: Greens (#10B981), warnings (#F59E0B), errors (#EF4444)

## Typography System

**Font Families**: 
- Primary: Inter or System UI stack for clean readability
- Mono: JetBrains Mono for code/API endpoints

**Hierarchy**:
- Hero Headline: 3xl-4xl, bold (48-56px)
- Section Headers: 2xl-3xl, semibold (32-40px)
- Card Titles: lg-xl, semibold (20-24px)
- Body: base, regular (16px)
- Captions/Stats: sm-base (14-16px)

## Layout & Spacing

**Spacing Scale**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 to py-24 (desktop), py-12 (mobile)
- Card spacing: p-6 to p-8
- Grid gaps: gap-6 to gap-8
- Consistent 20-24 unit vertical rhythm between major sections

**Container Widths**:
- Landing sections: max-w-7xl
- Dashboard: Full width with max-w-screen-2xl
- Content blocks: max-w-6xl

## Landing Page Structure

### Header
Clean, professional navigation bar with:
- Logo placeholder box (white background, cyan border, "SOPO LOGO" text)
- Product name "Sopo" in bold typography
- Minimal navigation links if needed
- Sticky positioning with subtle shadow on scroll

### Hero Section
- No large hero image - focus on clean typography and message
- Centered layout with generous whitespace
- Product name (Sopo) prominent with tagline below
- "The Solid Point in Your API System" as compelling subtitle
- Brief description paragraph (2-3 lines) explaining centralized no-code API Gateway
- Primary CTA button (cyan background, white text, rounded corners)
- Clean geometric accent shapes or subtle gradient background (very light blue tints)

### Features Section
**Layout**: 3-column grid (desktop), 2-column (tablet), 1-column (mobile)

Six feature cards with:
- Icon at top (use Heroicons - relevant icons like ServerStackIcon, CodeBracketIcon, ShieldCheckIcon)
- Feature title (semibold, lg text)
- 2-3 line description
- Cards with white background, subtle border, rounded corners (rounded-lg)
- Hover state: subtle shadow lift and border color change to cyan
- Even spacing with gap-6 to gap-8

### Architecture Overview Section
**Layout**: 2-column layout for Control Plane vs Data Plane

Each plane as a prominent card containing:
- Plane title (Control Plane / Data Plane) as card header with cyan accent
- 3 sub-components listed as smaller cards or list items within
- Use nested card design or bordered list items
- Visual separation between the two planes
- Icons for each sub-component (Heroicons: CogIcon, DocumentTextIcon, ShieldCheckIcon, ArrowPathIcon, BoltIcon, RocketLaunchIcon)

## Dashboard Page Structure

### Sidebar Navigation
- Fixed left sidebar (w-64), full height
- Cyan accent strip on left edge (w-1)
- Logo/brand at top
- Navigation items with icons (Heroicons)
- Active state: light cyan background, darker cyan text
- Hover state: subtle background change
- Items: Overview, APIs, Endpoints, Traffic, Logs, Settings

### Main Dashboard Content
**Statistics Cards** (4-card grid, 2x2 on desktop):
- White background, rounded corners
- Icon in top-left corner (cyan colored)
- Large metric number (2xl-3xl, bold)
- Metric label below (gray text)
- Small trend indicator (optional: +12% with up arrow)
- Cards: Total APIs, Active Endpoints, Requests per Minute, System Status
- Even grid with gap-6

### Dashboard Layout
- Main content area uses remaining space (ml-64 to account for sidebar)
- Top app bar with page title and breadcrumb
- Content padding: p-8
- Responsive: sidebar collapses to hamburger menu on mobile

## Component Specifications

### Buttons
- Primary: Cyan background, white text, px-6 py-3, rounded-lg, semibold
- Secondary: White background, cyan border and text
- Hover: Slightly darker shade with smooth transition
- Active: Further darkened

### Cards
- White background
- Border: 1px solid light gray (#E5E7EB)
- Rounded corners: rounded-lg (8px)
- Padding: p-6 to p-8
- Shadow: subtle on hover (shadow-md transition)

### Icons
- Source: Heroicons (outline style for navigation, solid for features)
- Size: 24px standard, 20px for small contexts
- Color: Cyan for primary actions, gray for neutral

## Footer
Simple, centered footer:
- Light gray background (#F9FAFB)
- Two-line text layout
- "Sopo API Gateway – Graduation Project"
- "Faculty of Computers and Information"
- Padding: py-8
- Gray text color (#6B7280)

## Responsive Breakpoints
- Mobile: < 768px (single column, collapsed navigation)
- Tablet: 768px - 1024px (2 columns where applicable)
- Desktop: > 1024px (full multi-column layouts)

## Animation & Interactions
**Minimal animations**:
- Smooth transitions on hover states (150ms)
- Fade-in for page loads (300ms)
- Subtle scale on card hover (scale-105)
- No complex scroll animations

## Images
**No hero images required**. This is a technical, enterprise-focused dashboard emphasizing clean data presentation and professional typography over visual imagery. Focus on iconography, clean layouts, and whitespace.