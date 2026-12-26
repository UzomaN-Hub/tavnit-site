# DESIGN.md

Visual system for tavnit. Think as a senior product designer with 7+ years of experience. Every interactive element ships with all of its states.

## 1. Color tokens
All text pairs pass WCAG AA. Ratios measured against the background named.

### Light (default)
| Token | Hex | Use | Contrast |
|---|---|---|---|
| `--bg` | `#F2F1EE` Paper | Page background | |
| `--surface` | `#FFFFFF` | Raised surfaces, inputs | |
| `--surface-alt` | `#D9D7D2` Concrete | Occasional alternate section band (sparingly) | |
| `--ink` | `#222226` Basalt | Primary text, dark sections | 14.0:1 |
| `--muted` | `#57554F` | Secondary text | 6.6:1 |
| `--subtle` | `#6E6B64` | Placeholders, meta | 4.7:1 |
| `--line` | `#D6D4CE` | Hairline dividers (decorative) | |
| `--line-strong` | `#8C8981` | Input borders | 3.1:1 (UI) |
| `--accent` | `#8A1C2C` Oxblood | Primary CTA, links, focus | 8.1:1 |
| `--accent-hover` | `#701522` | Hover/pressed | 10.2:1 |
| `--on-accent` | `#FFFFFF` | Text on accent | 9.2:1 |
| `--error` | `#B42318` | Errors | 5.8:1 |
| `--success` | `#1C6B3E` | Success | 5.8:1 |
| `--warning` | `#8A5A00` | Warnings | 5.3:1 |

### Dark sections (Basalt bands, footer)
| Token | Hex | Contrast on `#222226` |
|---|---|---|
| `--d-text` | `#F2F1EE` | 14.0:1 |
| `--d-muted` | `#A9A6A0` | 6.5:1 |
| `--d-accent` | `#D96A7A` | 4.75:1 (button text = `#222226`) |
| `--d-accent-hover` | `#E58A97` | 6.4:1 |
| `--d-error` | `#F0705A` | 5.4:1 |
| `--d-success` | `#5FC48A` | 7.4:1 |
| `--d-warning` | `#E6B04A` | 8.1:1 |

Rules:
- Accent appears on the primary CTA, links, focus rings and active nav state. Never as decoration, never as a background wash.
- Status colors always pair with an icon and text. Never color alone.
- Error red (`#B42318`) and oxblood are distinct: error is orange-leaning and always has an icon.
- No gradients, glows, blurs, neon, or colored left borders, EXCEPT the approved hero/dark-band light (section 7a).

## 2. Typography
Fonts loaded with `next/font/google`, self-hosted, `display: swap`, subset latin.
- **Display:** Bricolage Grotesque (weights 600-800; H1 at 750).
- **Body / UI:** IBM Plex Sans (400, 500, 600).
- **Mono:** IBM Plex Mono (400, 500) for technical labels, code, small data. Use sparingly.
- **Not used:** Instrument Serif or any decorative serif.

Scale (fluid with `clamp`):
| Role | Size (mobile to desktop) | Line height | Font |
|---|---|---|---|
| H1 | 44px to 96px | 0.95-1.0 | Bricolage 750 |
| H2 | 30px to 52px | 1.05 | Bricolage 700 |
| H3 | 22px to 28px | 1.15 | Bricolage 650 |
| Lead | 18px to 21px | 1.5 | Plex Sans 400 |
| Body | 16px to 17px | 1.65 | Plex Sans 400 |
| Small | 14px | 1.5 | Plex Sans 400 |
| Mono label | 12px to 13px | 1.4 | Plex Mono 400 |

- Measure: body text 60-75 characters per line.
- Tight negative tracking on display sizes only (-0.02em to -0.03em).

## 3. Layout
- 12-column grid, max content width 1280px, gutters 24px mobile / 32px desktop.
- Section vertical rhythm: 96-160px desktop, 64-96px mobile. Vary it; sections must not all be the same height.
- **Vary block sizes and compositions.** Asymmetric splits (7/5, 8/4), full-bleed photo bands, single wide statements, lists with dividers. Never three identical cards in a row. Never everything in a card.
- Alternate Paper sections with Basalt dark bands to create rhythm. Concrete only occasionally.

## 4. Navigation
- Desktop: logo left, links centered with even spacing (Capabilities, Approach, Studio, Insights), outline button "Talk to us" right. No numbering.
- Active page: oxblood underline 1.5px.
- Sticky header: hides on scroll down, shows on scroll up; solid Paper background once scrolled.
- Mobile: logo + menu button. Full-screen menu panel, large links, CTA at bottom, focus trapped, closes on Escape and route change.

## 5. Components and their states
Every component below must implement all listed states.

| Component | States |
|---|---|
| Button (primary, secondary/outline, text link) | default, hover, focus-visible, active/pressed, disabled (with reason), loading (spinner + label, width locked) |
| Input / textarea | empty, focused, filled, valid, invalid (message below, icon, `aria-describedby`), disabled, read-only, character count where limits exist |
| Select / chips (budget, capabilities) | unselected, hover, selected, focus, error |
| Checkbox (consent) | unchecked, checked, focus, error |
| Alert / inline banner | info, success, warning, error; dismissible where non-critical |
| Toast | success, error; auto-dismiss 6s; pause on hover; announced via `aria-live` |
| Currency toggle | NGN / USD, persists in localStorage, remembers choice |
| Image | loading (solid color placeholder from palette, no blur), loaded, failed (neutral block with alt text) |
| 3D hero | loading (static poster), ready, reduced-motion (static), WebGL unavailable (poster), low-power (poster) |
| Page | loading (route transition), empty (e.g. Insights with no posts), error (500), not found (404), offline |

Buttons:
- No arrows on buttons. No icons unless they add meaning.
- Two styles only, and neither uses a full border:
  - **Primary:** solid fill, no border. On light: oxblood `#8A1C2C` with white text. On dark: `#D96A7A` with Basalt text. 6px radius, 48px min height (44px min touch target).
  - **Secondary:** text with a bottom border only (1.5px underline, 4px offset), no box, no fill. Hover: underline thickens/extends; focus: visible focus ring.
- One primary button per view.
- (The "Talk to us" nav button may use an outline, as the single exception.)

## 6. Motion
Libraries: GSAP (ScrollTrigger, SplitText), Lenis smooth scroll.
- Motion must communicate something: reveal hierarchy in the hero, show a process building, respond to interaction.
- Rich, bold animation and 3D effects are wanted (Uzoma's call) as long as they are purposeful and stay inside the performance budgets.
- **Forbidden:** generic fade-up on every section, pulsing dots, sparkles, infinite marquees of logos, parallax on everything.
- Durations 200-600ms for UI, up to 1200ms for hero choreography. Easing: `power3.out` / `expo.out`.
- Hero headline: lines reveal by mask (SplitText lines), once, on load. Text must be readable and in the DOM before any animation (no FOUC hiding of the H1 for SEO or LCP).
- Respect `prefers-reduced-motion`: disable smooth scroll, scroll-linked effects and 3D motion; show final states.
- Pause off-screen animations and the 3D render loop when the tab is hidden or the canvas is off-screen.

## 7a. Hero look (LOCKED: "design 4")
- Dark hero on a Basalt gradient: base `#0F0F11`, a soft lift of `#26262B` from the top-left, and oxblood light rising from the bottom-right corner (radial `rgba(138,28,44,.95)` fading out, plus a faint `#D96A7A` haze at the right edge). Oxblood reads as light, never as a flat fill.
- Text: H1 Paper `#F2F1EE`, paragraph `#A9A6A0`. Primary button `#D96A7A` with Basalt text (no border); secondary is a Paper text link with bottom border.
- Layout: copy left, 3D layered system right; centered nav above.
- No facts row with founding year or headquarters in the hero (founding year lives on the Studio page). Do not put "Nigeria" as a headline fact in the hero.
- The same gradient language may be reused on dark bands and the footer. Content sections below stay on Paper (design 3 style) for readability.
- This is an approved override of anti-slop rule 10, limited to these places.
- Gradients are CSS (no image files), with a fallback solid `#151517`; check on real screens for visible banding and adjust stops if needed.

## 7b. The 3D hero: "Layered system"
Concept: four solid slabs stacked like a system: **Infrastructure** (stone/basalt), **Backend** (brushed aluminium), **Interface** (ceramic white), **Your product** (oxblood lacquer, true `#8A1C2C`, not pink).
- Built with React Three Fiber + drei, client-only, lazy-loaded after the page is interactive.
- Placed beside the headline on desktop (right 55-60%), below the CTA on mobile, smaller.
- Interaction: tilts gently toward the cursor (desktop) or device orientation (mobile, only after a tap, no permission prompts on load). Hover/tap: layers separate and labels appear beside each layer.
- Materials: physically based, environment lighting (RoomEnvironment or a small HDR), soft contact shadow. Oxblood: low clearcoat, colour corrected for ACES tone mapping so it renders as true dark oxblood.
- Performance: under 150KB of JS for the 3D chunk (gzipped, excluding three core shared chunk if possible), 60fps target desktop, 30fps acceptable on mobile, DPR capped at 1.5 on mobile.
- Fallbacks: a pre-rendered static image (AVIF/WebP) of the stack shows first and stays when WebGL is unavailable, on `prefers-reduced-motion`, on Save-Data, or on devices reporting under 4GB memory.
- The H1, paragraph and CTAs are plain HTML and render before the 3D. The 3D never delays them.

## 8. Imagery
- Clean, clear stock photography (Unsplash, Pexels; licence recorded in `/docs/image-licences.md`). Real environments: engineers at work, server rooms, offices, cities, devices in use. No cheesy handshakes, no glowing brains, no robot hands.
- Grade every image consistently: slight desaturation, warm-neutral white balance matching Paper, lifted blacks toward Basalt. Document the grading preset.
- Formats: AVIF with WebP fallback, responsive `srcset`, explicit width/height, lazy below the fold, `fetchpriority="high"` on the LCP image only.
- Alt text describes content and purpose.

## 9. Anti-slop rules (design)
Never ship any of these:
1. Arrows on every button
2. Dots or bullets between words in labels
3. Eyebrow labels above every heading
4. Cream backgrounds as a default aesthetic
5. One italic serif word in a headline
6. Sparkle icons
7. Everything inside a card
8. Numbered sections (01, 02, 03)
9. Pulsing green "live" dots
10. Blurry glows or gradient blobs (exception: the approved oxblood light in the hero and dark bands, section 7a)
11. Instrument Serif
12. Colored left borders on cards or quotes
13. Three icon cards in a row
14. Pills or badges above the headline
15. Made-up stats
16. Generic fade-in on every section
17. Dithering effects
18. Identical size and treatment for every container, button or block
19. Sidebars and unnecessary badges

## 10. Accessibility
- WCAG 2.2 AA. Keyboard reachable everything, visible focus ring (2px oxblood outline + 2px offset), skip link, landmarks, one H1 per page, logical heading order.
- Forms: labels always visible, errors in text with icon, summary at top on submit failure, focus moves to the first invalid field.
- Touch targets 44x44px minimum.
- Test with axe, keyboard only, NVDA (Windows) and VoiceOver (iOS).
