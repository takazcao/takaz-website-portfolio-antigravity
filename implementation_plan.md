# Portfolio Redesign Planning Document

[Demo Video of the Website](https://youtu.be/5VG1Rf0OEwI)

## 1. Effects Catalog (Extracted from ReactBits, MagicUI, Aura)

- **Scroll-triggered animations:** Staggered fade-up reveals, scroll-linked parallax, section wipe transitions, scroll-progress indicators.
- **Text animations:** Character split reveals, blur-in text, typewriter/typing effects, shiny/gradient text highlights.
- **Hover interactions:** Magnetic buttons, background spotlight follow on cards, glow pulse borders, underline draw.
- **Background & ambient effects:** Particle fields/Starry night, Aurora/gradient meshes, animated dot/grid patterns.
- **Cursor effects:** Custom cursor follower (inverted blending), scaling/distorting over clickable elements.
- **Page & section transitions:** Smooth scrolling, cross-fade and wipe transitions between sections.
- **Card & image effects:** 3D Tilt on hover with glare, parallax depth layers on scroll, image mask reveal.

## 2. Site Structure & Sections

Based on `takaz.framer.website`:

1. **Hero / Home**
   - **Content:** "Takaz", "Available for new opportunities", primary navigation (Home, Project, About me, Contact, Newsletter).
   - **Purpose:** Strong visual first impression, clearly state availability, invite navigation.
2. **Projects Showcase**
   - **Content:** List of case studies (VNA Internet Booking, VNA Helpdesk, VNA Virtual Assistant, VNA Destination Page, Nakivo Backup).
   - **Purpose:** Highlight professional work and visual case studies sequentially.
3. **About Me**
   - **Content:** Bio information, skills, background details.
   - **Purpose:** Build personal connection, show personality and technical/design expertise.
4. **Footer / Connect**
   - **Content:** Social links (LinkedIn, Instagram, Twitter, Behance), Contact link, Newsletter link, Copyright "@ 2025. Built by Takazcao".
   - **Purpose:** Call to action for outreach, clear contact points, conclude the site experience.

## 3. Layout Plan

- **Hero Section:** Full viewport height (`100vh`). CSS Flexbox/Grid centering for main title. Floating navigation pill at the top or bottom for a modern feel.
- **Projects Section:** CSS Grid layout. Asymmetric layout (e.g., alternating left/right alignment for project mockups and text descriptions) to create dynamic scrolling rhythm.
- **About Section:** 2-column layout on desktop (Sticky text/bio on the left, scrolling visual content/skills on the right). Single column stack on mobile.
- **Footer:** Centered Flexbox, large display typography ("Let's Connect" or similar), with a clean grid for the social links.
- **Responsive Behavior:** fluid typography using `clamp()`, flexible grids that collapse to 1-column on mobile (`< 768px`), touch-friendly tap targets.

## 4. Color Palette (Dark Mode Only Recommended)

_Reasoning: A pure Dark Mode feels significantly more premium, allows glow/neon effects and particle backgrounds to stand out seamlessly (like Aura/MagicUI), and generally looks more "high-tech" for a design/dev portfolio._

- **Background:** `#09090B` (Deep Zinc / Pitch Black)
- **Surface/Card:** `#18181B` (Zinc 900) - used with glassmorphism `rgba(24, 24, 27, 0.5)` + `backdrop-filter: blur(12px)`
- **Primary Text:** `#FAFAFA` (Zinc 50)
- **Secondary Text:** `#A1A1AA` (Zinc 400)
- **Accent:** `#3B82F6` (Electric Blue) or `#8B5CF6` (Vivid Purple)
- **Border:** `#27272A` (Zinc 800)
- **Glow/Highlight:** `rgba(59, 130, 246, 0.15)`

## 5. Typography

_Using Google Fonts._

- **Display Heading Font:** `Outfit` (Modern, geometric, highly premium for large text)
- **Body Font:** `Inter` (Clean, highly legible for paragraphs and UI elements)

**Sizing (Desktop scale):**

- **Display Heading:** 5rem (80px)
- **H1:** 3.5rem (56px)
- **H2:** 2.5rem (40px)
- **H3:** 1.5rem (24px)
- **Body:** 1.125rem (18px)
- **Caption/Label:** 0.875rem (14px)

**Styling:**

- **Weights:** 300 (Light), 400 (Regular), 500 (Medium), 700 (Bold)
- **Line Height:** `1.1` for headings, `1.6` for body text.
- **Letter Spacing:** `-0.02em` for headings for a tighter, premium look.

## 6. UI/UX Effects & Animations — Full Mapping

| Section      | Effect Name & Description                                                              | Implementation Method | Required CDN Library  |
| ------------ | -------------------------------------------------------------------------------------- | --------------------- | --------------------- |
| **Global**   | **Smooth Scrolling:** Silky scroll momentum.                                           | JavaScript            | Lenis (CDN)           |
| **Global**   | **Custom Cursor:** Trailing dot cursor that expands/inverts colors over links.         | Pure JS / CSS         | None                  |
| **Hero**     | **Animated Aurora Background:** Smooth, moving gradient mesh behind the text.          | Pure CSS animations   | None                  |
| **Hero**     | **Character Split Reveal:** Text animates in letter-by-letter on load.                 | JavaScript            | GSAP & Splitting.js   |
| **Hero**     | **Magnetic Navbar:** Nav items pull slightly towards the cursor on hover.              | JavaScript            | GSAP                  |
| **Projects** | **Scroll Stagger Reveal:** Cards fade & slide up as they enter the viewport.           | JavaScript            | GSAP ScrollTrigger    |
| **Projects** | **3D Card Hover & Glare:** Project cards tilt dynamically based on cursor position.    | JavaScript            | Vanilla-tilt.js (CDN) |
| **About**    | **Blur-in Text Reveal:** Text unblurs smoothly as you scroll into the section.         | JavaScript            | GSAP ScrollTrigger    |
| **Footer**   | **Particle Field Background:** Subtle floating particles/stars interacting with mouse. | JavaScript            | Particles.js (CDN)    |
| **Footer**   | **Shiny Text Hover:** Social links shimmer with a lighting effect across the text.     | Pure CSS              | None                  |

## 7. File & Folder Structure

```text
/portfolio
  index.html
  /css
    reset.css
    base.css         (colors, typography variables)
    layout.css       (structure, grid, flexbox setup)
    components.css   (buttons, cards, nav)
    animations.css   (keyframes, transitions)
  /js
    main.js          (initialization, smooth scroll setup)
    animations.js    (GSAP scroll triggers, text splits)
    cursor.js        (custom cursor logic)
  /assets
    /images
```

## Verification Plan

1. Send above plan in chat explicitly as requested.
2. Wait for user approval and feedback.
3. Proceed step-by-step iteratively once approved.
