# CLAUDE.md — Bose Lucent Landing Page

## Always Do First
- **Invoke the `frontend-design` skill** before writing any frontend code, every session, no exceptions.
- **Read this entire file** before writing a single line of code.

---

## Project Brief
**Product:** Bose Lucent — premium over-ear headphones with a fully transparent crystal shell showing gold acoustic driver internals.
**Tagline:** "Engineered to disappear. Designed with nothing to hide."
**Audience:** B&O-level ICP — design-conscious, premium, 28–40, urban professionals and creators.
**Tone:** Apple restraint + Nothing directness. Every word earns its place. No fluff. No filler.

---

## Reference Sites — Study These Before Building
- **Layout & scroll behavior:** https://www.apple.com/airpods-max/
- **Typography & copy tone:** https://us.nothing.tech/products/headphone-1
- **Concept board:** `brand_assets/Boselucent_concept_board.png`
- **Product image:** `brand_assets/Bose_headphones.png`
- **Scene images:** `brand_assets/scene_1.png` through `brand_assets/scene_5.png`

Match the Apple page's:
- Sticky nav behavior
- Full-bleed section scroll snapping
- Product image scale and centering
- Feature section with large numerals or icons
- Seamless section transitions

Match Nothing's:
- Lowercase or mixed case typography confidence
- Direct punchy copy — short sentences, no adjective stacking
- Monospace spec labels
- Thin divider lines between sections

---

## Brand Assets
- Always check `brand_assets/` before designing
- **Logo:** Text wordmark — "BOSE LUCENT" — never use a placeholder
- **Primary product image:** `brand_assets/Bose_headphones.png` — transparent crystal shell, gold driver
- **Campaign images:** scene_1 through scene_5 for the story section
- **Never use placehold.co for product or campaign images** — use the real assets

---

## Color System
```
--bg-primary:     #F5F5F7   /* Pure light grey — Apple-level clean */
--bg-secondary:   #F0EDE8   /* Warm off-white — section contrast */
--bg-dark:        #1C1C1A   /* Near black — hero and footer only */
--gold:           #B8953A   /* Bose Lucent signature gold */
--gold-dim:       rgba(184,149,58,0.12)
--text-primary:   #1C1C1A   /* Near black */
--text-secondary: rgba(28,28,26,0.55)
--text-muted:     rgba(28,28,26,0.35)
--white:          #FFFFFF
--border:         rgba(28,28,26,0.08)
```

**Rules:**
- Never use default Tailwind blue, indigo, purple, or green
- Gold is used sparingly — only for accents, CTAs, and brand moments
- Background is always #F5F5F7 unless specified dark section
- No gradients except subtle radial on hero

---

## Typography System
```
Display font:  Cormorant Garamond — headlines, hero, section titles
               Weight: 300 (light) — never bold
               Use for emotional, editorial moments

Mono font:     DM Mono — spec labels, eyebrows, nav, buttons, captions
               Weight: 300–400
               Letter spacing: 0.3em on labels
               All caps on labels

Logo font:     Syne — wordmark only
               Weight: 700
               Letter spacing: 0.5em
```

**Import:**
```html
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=DM+Mono:wght@300;400&family=Syne:wght@700&display=swap" rel="stylesheet">
```

**Scale:**
- Hero h1: clamp(56px, 8vw, 112px) — Cormorant Garamond 300
- Section h2: clamp(36px, 5vw, 72px) — Cormorant Garamond 300
- Eyebrow: 9px — DM Mono 400 — letter-spacing 0.5em — ALL CAPS
- Body: 14px — DM Mono 300 — line-height 1.9
- Button: 10px — DM Mono 400 — letter-spacing 0.3em — ALL CAPS

**Rules:**
- Headings: tight line-height 0.95–1.05
- Never use Inter, Roboto, Arial, or system fonts
- Italic Cormorant for emotional accent words
- Never bold headings — weight 300 is the luxury signal

---

## Page Sections — In Order

### 1. NAV
- Fixed. Full width. Height: 60px.
- Background: transparent → #F5F5F7 on scroll with blur
- Left: "BOSE LUCENT" wordmark in Syne 700
- Center: sparse nav links in DM Mono — Sound / Design / Story / Reserve
- Right: "Reserve — $349" CTA button in gold
- Border bottom: none until scrolled, then 1px rgba(28,28,26,0.08)
- All nav links: 9px DM Mono, letter-spacing 0.4em, color --text-muted on idle, --text-primary on hover

### 2. HERO
- Full viewport height. 100vh minimum.
- Background: #F5F5F7
- Layout: Product image centered, large, front and center — Apple AirPods Max style
- Product image fills 55% of viewport height
- Above product: eyebrow label — "INTRODUCING BOSE LUCENT" — 9px DM Mono gold
- Below product: headline — "Engineered to disappear." — Cormorant Garamond 300 — large
- Sub-headline: "Designed with nothing to hide." — DM Mono 300 — muted — smaller
- Two CTAs below: primary gold button "Reserve Yours — $349" + ghost text link "Watch the Film ↓"
- Subtle radial gradient behind product: rgba(184,149,58,0.06) center
- Product floats with subtle CSS animation: translateY -8px over 7s ease-in-out infinite
- Fade-up entrance animations on all text — staggered 0.2s delays
- No background image. No video. No noise texture. Clean.

### 3. TICKER BAR
- Full width. Single line. Slow scroll left. Infinite loop.
- Background: #1C1C1A
- Text: 9px DM Mono — letter-spacing 0.4em — ALL CAPS
- Content alternates: white spec text + gold "·" separator
- Items: BOSE LUCENT · 40MM DRIVER · 45DB ANC · 3-DEVICE SWITCHING · 30H BATTERY · CRYSTAL SHELL · 3-YEAR WARRANTY · $349
- Padding: 12px 0

### 4. STORY / FILM SECTION
- Full bleed. Background: #1C1C1A. Dark section.
- Eyebrow: "THE FILM" — DM Mono — gold
- Headline: "5,570 miles. Zero noise. Just you." — Cormorant Garamond 300 — white — large
- Center: 16:9 video embed container with rounded edges — placeholder if no video yet
- Use scene images (scene_1 through scene_5) as a horizontal scrolling film strip below the video
- Each scene image: fixed height 220px, auto width, object-fit cover
- Caption below strip: "London ↔ New York" — DM Mono — gold — centered
- Video container: soft gold glow border rgba(184,149,58,0.2)

### 5. FOUR FEATURES
- Background: #F5F5F7
- Eyebrow: "THE ENGINEERING" — DM Mono — gold
- Section headline: "One device. Zero thinking. Built to last." — Cormorant Garamond 300
- Layout: 2×2 grid on desktop, 1 column on mobile
- Each feature cell:
  - Large italic Cormorant word: "Hear." / "See." / "Feel." / "Speak."
  - Gold accent word color on the italic
  - Spec label: "40MM DRIVER · 45DB ANC" — 9px DM Mono — gold
  - Description: 2–3 lines — DM Mono 300 — muted — line-height 1.9
  - Thin border between cells: 1px var(--border)
  - No background fill on cells — just borders
  - Subtle left border accent line — 2px gold — appears on hover with height animation
- Reveal on scroll: fade-up with stagger

**Feature content:**
```
1. Hear.
   40MM DRIVER · 45DB ANC
   Custom-wound voice coil. Silence is adjustable.
   No presets required.

2. See.
   CRYSTAL SHELL · UV-STABLE
   Scratch-resistant. Still clear after 3 years daily use.
   The engineering is the aesthetic.

3. Feel.
   MEMORY FOAM · ZERO PRESSURE ARC
   Adaptive cushions. Airflow-ventilated band.
   Wear it for 8 hours. Forget it's there.

4. Speak.
   TRIPLE-MIC ARRAY · CREATOR MODE
   Isolates your voice at 85dB.
   A campus quad. A coffee shop. A street corner.
   It holds up.
```

### 6. SPECS BAR
- Full width. Background: #1C1C1A.
- 6 numbers in a row — large Cormorant numerals — white
- Small DM Mono label below each in muted white
- Thin gold vertical dividers between each spec
- Specs: 40mm / 45dB / 30hr / 3× / 60s / IPX4
- Labels: Driver / ANC / Battery / Devices / Battery Swap / Water Resist
- On hover: number animates to gold color

### 7. PRICING
- Background: #F5F5F7
- Eyebrow: "PRICING" — DM Mono — gold
- Headline: "Own it. Trust it. Keep it." — Cormorant Garamond 300
- Two cards side by side:

**Card 1 — Standard:**
```
BOSE LUCENT
$349
— Crystal-hard transparent shell
— Full feature set. Nothing withheld.
— 3-year warranty included
[Reserve Yours — gold button]
```

**Card 2 — Student:**
```
STUDENT ACCESS
$279
with verified .edu email
— Up to $80 trade-in credit
— 0% financing over 12 months
— $0.32/day over 3 years
[Reserve Student Price — ghost button]
```

- Cards: 1px var(--border) border. No shadow. No radius. Flat.
- Gold top border 2px on featured card only
- Card hover: border-color transitions to rgba(184,149,58,0.4)
- Below cards: italic Cormorant quote — "Built to outlast the upgrade cycle."

### 8. RESERVE FORM
- Background: #F0EDE8 — warm off-white contrast
- Max width: 560px — left aligned
- Eyebrow: "RESERVE YOURS" — DM Mono — gold
- Headline: "Be first. No payment now." — Cormorant Garamond 300
- Sub: "Limited first-run availability." — DM Mono 300 — muted
- Fields: Full Name / Email / Profile dropdown / Notify radio
- Input style: no border-radius, 1px var(--border), background rgba(28,28,26,0.03)
- Input focus: border-color rgba(184,149,58,0.5) — no box-shadow
- Submit: full width gold button — DM Mono — "RESERVE MY BOSE LUCENT"
- Below form: 3 badges in a row — "🛡 3-Year Warranty" / "⚡ 60-Second Battery Swap" / "🔒 Privacy-First"
- Badge style: 1px border, 9px DM Mono, no fill

### 9. FOOTER
- Background: #1C1C1A
- 3 columns: logo+copyright / nav links / socials + hashtag
- All text: DM Mono — muted white
- Logo: "BOSE LUCENT" — Syne 700 — white
- Hover on links: color transitions to gold
- Bottom line: 1px rgba(255,255,255,0.06) above footer
- Tag: "#BoseLucent" — gold — bottom right

---

## Animation Rules
- Only animate `transform` and `opacity` — never `transition-all`
- Scroll reveals: `opacity: 0 → 1` + `translateY: 24px → 0` — threshold 0.08
- Hero entrance: staggered fade-up — 0.2s delay between elements
- Product float: `translateY 0 → -8px → 0` — 7s ease-in-out infinite
- Nav transition: background + backdrop-filter — 0.4s ease
- Ticker: `translateX` continuous — 24s linear infinite
- Hover states: 0.25s ease — never instant, never slow
- FAQ accordion: `max-height` transition — 0.4s ease
- Gold accent line on feature cards: `height 0 → 100%` — 0.4s ease on hover

---

## Interactions
- Nav: transparent → frosted on scroll (backdrop-filter: blur(14px))
- Smooth scroll on all anchor links
- FAQ: one open at a time — + becomes × on open
- Spec numbers: color transition to gold on hover
- Pricing cards: border-color transition on hover
- Form submit: inline confirmation — no page reload
- All buttons: hover opacity 0.82 — active scale 0.98

---

## Local Server
- Always serve on localhost — never screenshot a `file:///` URL
- Start dev server: `node serve.mjs`
- Screenshot: `node screenshot.mjs http://localhost:3000`
- Screenshots saved to `./temporary screenshots/`
- Do minimum 2 comparison rounds against reference before stopping

---

## Screenshot Workflow
- After building, screenshot full page
- Compare against `brand_assets/Boselucent_concept_board.png`
- Check specifically:
  - Product image scale and centering in hero
  - Gold accent consistency throughout
  - Typography pairing — Cormorant + DM Mono working together
  - Section spacing — generous, intentional, Apple-level breathing room
  - Dark vs light section contrast rhythm
  - Button sizing and padding
- Fix all mismatches. Re-screenshot. Repeat until clean.

---

## Output
- Single `index.html` file
- All CSS in `<style>` tag — no external CSS files
- All JS in `<script>` tag at bottom — no external JS files
- Google Fonts via CDN link in `<head>`
- Mobile-first responsive
- Breakpoints: 960px (tablet) / 640px (mobile)

---

## Hard Rules
- Never use Inter, Roboto, Arial, or system-ui as primary font
- Never use default Tailwind blue, indigo, or purple
- Never use border-radius on buttons or input fields — flat edges only
- Never use `transition-all`
- Never use `box-shadow` — use border-color transitions instead
- Never add sections not listed above
- Never improve or add to the design beyond this spec
- Never use placehold.co for product or campaign images
- Do not stop after one screenshot pass — minimum 2 rounds
- Every clickable element must have hover + focus-visible + active states
