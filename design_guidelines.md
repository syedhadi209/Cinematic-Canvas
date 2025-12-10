# Premium Video Production Studio - Design Guidelines

## Design Approach: Reference-Based (Cinematic Editorial)

**Primary Inspiration**: High-end production studios (Apple Events, A24 Films, RED Digital Cinema, Canon Cinema EOS)

**Core Principle**: Film-grade editorial aesthetic with bold typography, deep contrast, and narrative-driven scroll experiences that mimic cinematic storytelling.

---

## Typography System

**Primary Typeface**: Inter or DM Sans (700-900 weights for headlines)
**Secondary Typeface**: Space Grotesk or Plus Jakarta Sans (400-600 weights for body)

**Hierarchy**:
- Hero Headline: 96px / 800 weight / tight leading (-0.02em)
- Section Headers: 56px / 700 weight / cinematic spacing
- Subheads: 32px / 600 weight / medium tracking
- Body Text: 18px / 400 weight / generous line-height (1.7)
- Metadata/Credits: 14px / 500 weight / uppercase / wide tracking (0.1em)

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 8, 12, 16, 24, 32
**Container Strategy**: max-w-7xl for content, full-bleed for cinematic sections
**Section Padding**: py-24 desktop, py-16 mobile

---

## Component Library

### Hero Section (Cinematic Showreel)
- Full-viewport (100vh) immersive experience
- Looping background video (muted, autoplay, 16:9 ratio)
- Gradient overlay: radial from center, subtle vignette
- Film grain texture layer (opacity 0.03-0.05)
- Dynamic text overlay: Large centered headline + subhead + primary CTA
- Smooth fade transitions on load (2s ease)
- Scroll indicator: minimal animated arrow

### Navigation
- Fixed header with blur backdrop (backdrop-blur-lg)
- Logo left, horizontal menu center, "Start Project" CTA right
- Transitions on scroll: compact header at 100px scroll
- Mobile: full-screen overlay menu with staggered fade-in items

### Featured Work Showcase
- 2-column grid on desktop (gap-8), single column mobile
- Cinematic thumbnail cards (16:9 aspect ratio)
- Hover state: scale video preview with blur-to-sharp transition
- Play icon overlay (centered, 64px)
- Project metadata beneath: title (24px/700) + category tag (12px/500/uppercase)

### Case Study Cards
- Full-width layered composition
- Left: Project image/video (60% width)
- Right: Detailed breakdown panel (40% width)
  - Sections: Concept, Storyboard Notes, Execution Details, BTS Images, Outcomes
- Parallax on scroll: image moves slower than text (0.5x speed)
- Reveal animation: fade + slide up as enters viewport

### Services Section
- 3-column grid with icon + title + description cards
- Layered background: large blurred shape (abstract, low opacity)
- Foreground: crisp service cards with subtle border
- Kinetic reveal: stagger animation (0.15s delay between cards)

### Credibility Section
- Awards: horizontal scrolling marquee with trophy icons + names
- Client Logos: 5-column grid, grayscale with opacity, color on hover
- Press Highlights: Quote cards with publication logo + pull quote
- Testimonial Videos: 3-column grid, thumbnail with play button overlay

### CTA Sections (Multiple)
- Hero CTA: Large button (px-12, py-4, 18px text) with blur background
- Mid-page Micro-CTA: Inline text link with arrow icon, subtle underline animation
- Final Lead CTA: Full-width section with form
  - Left: Compelling headline + supporting text
  - Right: Inquiry form (Name, Email, Project Type, Budget, Message)
  - Submit button: Bold, full-width, animated on hover

### Footer
- 4-column layout: Studio info, Services links, Social links, Newsletter signup
- Minimal design with subtle divider lines
- Social icons: Instagram, Vimeo, LinkedIn (outline style, 24px)

---

## Animation Strategy

**Scroll-Triggered Reveals**: Fade + translateY (30px to 0) on 70% viewport intersection
**Parallax Speed Ratios**: Hero background (0.5x), Section images (0.6x), Text (1x)
**Hover Transitions**: Scale 1.05, duration 0.4s ease-out
**Video Previews**: Blur 10px to 0px, opacity 0.7 to 1, on hover (0.5s)
**Page Load**: Hero content stagger (headline → subhead → CTA) with 0.2s delays

**Performance**: Use will-change sparingly, lazy load videos below fold, requestAnimationFrame for scroll

---

## Images

**Hero Section**: Full-viewport looping cinematic video (placeholder: modern camera equipment in studio setting, dramatic lighting)
**Featured Work Thumbnails**: 6-8 project stills showcasing diverse work (commercials, brand films, documentaries) - 16:9 ratio, cinematic color grade
**Case Study Images**: Behind-the-scenes production photos, storyboard frames, final deliverable screenshots
**Client Logos**: 12-15 recognizable brand logos (grayscale PNG)
**Team/Studio Photo**: Environmental portrait of production space with equipment (optional in About section)

All images should maintain cinematic color grading with high contrast and deep blacks.

---

## Content Structure (Narrative Flow)

1. **Impact Hero** (100vh)
2. **Signature Services** (3-column, py-24)
3. **Featured Work Grid** (6-8 projects, 2-column)
4. **Case Study Spotlight** (2-3 detailed breakdowns, alternating layouts)
5. **Credibility Section** (awards + clients + press, py-32)
6. **Final CTA + Inquiry Form** (split layout, py-24)
7. **Footer** (4-column, py-16)

**Total Estimated Scroll Depth**: 400-500vh for rich, narrative experience