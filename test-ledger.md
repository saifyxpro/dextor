# Ledger — Design System Reference

Extracted from `Ladger_Landing.html` (5,510+ lines) via CLI analysis.
---
## Color Palette

### Primary (Blue)

| Token        | Hex       | Usage                            |
| ------------ | --------- | -------------------------------- |
| blue-600     | `#2563eb` | Text color (6×) |
| blue-50      | `#eff6ff` | Background (3×) |
| blue-500     | `#3b82f6` | Text color (1×), Background (2×) |
| blue-100     | `#dbeafe` | Background (1×), Borders (1×) |
| blue-400     | `#60a5fa` | Background (1×) |
| blue-900     | `—` | Text color (1×) |
| blue-200     | `#bfdbfe` | Color utility |

### Neutral (White)

| Token        | Hex       | Usage                            |
| ------------ | --------- | -------------------------------- |
| white        | `#ffffff` | Text color (17×), Background (32×) |
| neutral-200  | `#e5e5e5` | Background (18×), Borders (24×), Focus rings (1×), Shadows (1×) |
| neutral-900  | `#171717` | Text color (44×), Background (5×), Borders (1×) |
| neutral-400  | `#a3a3a3` | Text color (43×) |
| neutral-100  | `#f5f5f5` | Background (9×), Borders (25×) |
| neutral-500  | `#737373` | Text color (25×) |
| neutral-600  | `#525252` | Text color (23×) |
| neutral-50   | `#fafafa` | Background (14×), Borders (3×) |
| neutral-950  | `#0a0a0a` | Text color (8×), Background (4×), Gradient start (1×) |
| neutral-300  | `#d4d4d4` | Text color (3×), Background (3×), Borders (1×) |
| neutral-800  | `#262626` | Text color (5×) |
| neutral-700  | `#404040` | Text color (3×) |
| zinc-400     | `#a1a1aa` | Text color (1×) |

### Accent (Supporting)

| Token        | Hex       | Usage                            |
| ------------ | --------- | -------------------------------- |
| orange-500   | `#f97316` | Color utility |
| emerald-500  | `#10b981` | Text color (1×), Background (1×) |
| pink-50      | `#fdf2f8` | Background (2×) |
| pink-600     | `#db2777` | Text color (2×) |
| red-400      | `#f87171` | Background (2×) |
| red-500      | `#ef4444` | Text color (1×), Background (1×) |
| red-100      | `#fee2e2` | Background (1×), Borders (1×) |
| pink-100     | `#fce7f3` | Background (1×), Borders (1×) |
| emerald-600  | `#059669` | Text color (2×) |
| orange-100   | `#ffedd5` | Text color (1×), Background (1×) |
| red-50       | `#fef2f2` | Background (1×) |
| pink-500     | `#ec4899` | Text color (1×) |
| pink-400     | `#f472b6` | Background (1×) |
| pink-900     | `—` | Text color (1×) |
| pink-700     | `—` | Color utility |
---
## Typography

**Google Fonts:** Inter, Bricolage Grotesque, Google Sans Flex


### Font Families (by frequency)

| Class          | Usage Count | Purpose                     |
| -------------- | ----------- | --------------------------- |
| `font-sans` | 181 | Default body/UI text |
| `font-serif` | 2 | Testimonial quotes, editorial |

### Text Scale (by frequency)

| Class         | Count | Typical Use                   |
| ------------- | ----- | ----------------------------- |
| `text-sm` | 53 | Labels, captions, meta text |
| `text-xs` | 39 | Badges, timestamps, tiny text |
| `text-[10px]` | 31 | Micro labels, decorative |
| `text-[9px]` | 12 | Tiny UI details |
| `text-base` | 10 | Standard body paragraphs |
| `text-3xl` | 8 | Section headings (mobile) |
| `text-[8px]` | 7 | Tiny UI details |
| `text-lg` | 6 | Section subheads, card titles |
| `text-2xl` | 6 | Card headings |
| `text-5xl` | 5 | Hero subheadings |
| `text-xl` | 5 | Subsection titles |
| `text-[11px]` | 3 | Micro labels, decorative |
| `text-[7px]` | 1 | Tiny UI details |
| `text-4xl` | 1 | Section headings (desktop) |

### Font Weights

| Class           | Count | Usage                    |
| --------------- | ----- | ------------------------ |
| `font-medium` | 43 | Buttons, nav links |
| `font-bold` | 37 | Headlines, CTAs |
| `font-semibold` | 33 | Section titles, emphasis |
| `font-normal` | 22 | Default body text |
| `font-black` | 4 | Maximum weight display |
---
## Spacing System

### Most-Used Gaps

`gap-2` (35×) · `gap-3` (14×) · `gap-4` (13×) · `gap-6` (7×) · `gap-1` (7×) · `gap-8` (7×) · `gap-x-2` (6×) · `gap-y-2` (6×)

### Most-Used Padding

`px-3` (16×) · `pr-6` (11×) · `py-3` (11×) · `px-4` (11×) · `pl-6` (10×) · `py-2` (9×) · `py-1` (7×) · `py-4` (7×)

### Most-Used Margins

`mb-8` (19×) · `mb-6` (13×) · `mr-auto` (8×) · `ml-auto` (8×) · `mb-2` (8×) · `mb-12` (7×) · `mb-10` (6×) · `mb-1` (6×)
---
## Border Radius

| Class            | Count | Usage                     |
| ---------------- | ----- | ------------------------- |
| `rounded-full` | 47 | Avatars, badges, pills |
| `rounded` | 22 | Default subtle rounding |
| `rounded-lg` | 18 | Feature cards, containers |
| `rounded-xl` | 11 | Cards, modals |
| `rounded-[40px]` | 9 | Premium cards, large pills |
| `rounded-[32px]` | 8 | Premium cards, large pills |
| `rounded-sm` | 4 | Subtle rounding, small elements |
| `rounded-none` | 1 | No rounding, sharp edges |
| `rounded-[20px]` | 1 | Medium cards |
---
## Gradient Patterns

### Common Directions

- `bg-gradient-to-r` (2×) — Horizontal left-to-right
- `bg-gradient-to-t` (1×) — Vertical bottom-to-top
- `bg-gradient-to-br` (1×) — Diagonal to bottom-right

### Recurring Gradient Combos

```
from-[#FF7F50] to-[#FF6347] (3×)
from-neutral-950 via-transparent to-transparent (1×)
```

### CSS Gradients

```css
radial-gradient(at 0% 0%, hsla(25, 100%, 93%, 1) 0, transparent 50%),
          radial-gradient(
            at 100% 0%,
            hsla(334, 100%, 95%, 1) 0,
            transparent 50%
          ),
          radial-gradient(
            at 100% 100%,
            hsla(188, 100%, 92%, 1) 0,
            transparent 50%
          ),
          radial-gradient(
            at 0% 100%,
            hsla(253, 100%, 96%, 1) 0,
            transparent 50%
          )
radial-gradient(
          circle at 50% 0%,
          rgba(255, 127, 80, 0.07),
          transparent 50%
        )
linear-gradient(
          to bottom right,
          var(--tw-gradient-stops)
        )
linear-gradient(to right, var(--tw-gradient-stops))
linear-gradient(to top, var(--tw-gradient-stops))
```
---
## Shadows

| Class        | Count | Usage                                            |
| ------------ | ----- | ------------------------------------------------ |
| `shadow-sm` | 15 | Cards, inputs, subtle depth |
| `shadow-xl` | 6 | Feature cards, elevated |
| `shadow-lg` | 4 | Elevated cards, modals |
| `shadow-2xl` | 3 | Hero mockup, premium cards |
| `shadow-md` | 1 | Moderate elevation |

### Custom Box Shadows

```css
box-shadow: none;
box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000),
          var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow),
          var(--tw-shadow, 0 0 #0000);
box-shadow: 0 10px 25px -10px rgba(255, 127, 80, 0.5),
                inset 0 2px 4px rgba(255, 255, 255, 0.2),
                inset 0 -2px 4px rgba(0, 0, 0, 0.1);
box-shadow: 0 15px 33px -12px rgba(255, 127, 80, 0.6),
                inset 0 4px 6.3px rgba(255, 255, 255, 0.3),
                inset 0 -5px 6.3px rgba(0, 0, 0, 0.1);
```
---
## Animations & Transitions

### Transition Classes (by frequency)

| Class                  | Count | Purpose                      |
| ---------------------- | ----- | ---------------------------- |
| `transition-colors` | 41 | Color/bg smooth changes |
| `transition-all` | 26 | General all-property animate |
| `transition-transform` | 7 | Scale/translate effects |
| `transition-shadow` | 2 | Shadow transitions |
| `transition-opacity` | 1 | Fade in/out |

### Duration Scale

`duration-300` (9×) · `duration-500` (7×) · `duration-1000` (1×)

### Custom Keyframes

| Animation      | Effect                                   |
| -------------- | ---------------------------------------- |
| `pulse` | Opacity fade (general pulse) |

### Animate Utility Classes

- `animate-pulse` (2×)

### Hover Effects (most used)

```
hover:text-white                         (13×)
hover:bg-neutral-50                      (10×)
hover:text-blue-700                      (4×)
hover:shadow-lg                          (4×)
hover:shadow-xl                          (3×)
hover:bg-neutral-800                     (3×)
hover:shadow-[#FF7F50]/50                (2×)
hover:text-neutral-900                   (2×)
hover:bg-[#FF7F50]/20                    (2×)
hover:bg-neutral-50/30                   (2×)
hover:bg-neutral-200                     (2×)
hover:bg-neutral-100                     (2×)
hover:bg-white                           (2×)
hover:shadow-[#FF7F50]/10                (2×)
hover:shadow-md                          (2×)
hover:bg-white/10                        (2×)
hover:border-neutral-300                 (1×)
hover:bg-[#ff6a33]                       (1×)
hover:underline                          (1×)
hover:shadow-[#FF7F50]/5                 (1×)
```
---
## Icon System (Lucide)

### Lucide Icons

- `github`
- `twitter`

### Inline SVGs

**62 total inline SVGs** used throughout.
---
## Section Architecture

```
├── nav — Sticky navigation bar
├── section — Simple Time Tracking and
          Professional
          In
├── section — We believe that precision is the engine of every succesful s
├── section — Everything you need to run your business smoothly
├── section — Build trust with transparent billing that clients appreciate
├── section — Simple, transparent pricing that scales with your ambition
├── section — Build trust with transparent billing that
              clie
└── footer — Footer — Links + social + copyright
```
---
## Component Patterns

### Card Pattern

```html
<div
  class="flex bg-[#000000] border-white/10 border rounded-full pt-2 pr-3 pb-2 pl-2 shadow-xl backdrop-blur-md items-center justify-between"
>
  <!-- content -->
</div>
```

### CTA Button Pattern

```html
<button
  class="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF7F50] bg-[#FF7F50]/10 px-3 py-1.5 rounded-lg hover:bg-[#FF7F50]/20 transition-all font-sans"
>
  <!-- content -->
</button>
```

### Nav Pattern

```html
<nav
  class="fixed -translate-x-1/2 w-full max-w-4xl z-50 pr-4 pl-4 top-6 left-1/2"
>
  <!-- content -->
</nav>
```

### Section Header Pattern

```html
<div
  class="text-center max-w-7xl mr-auto ml-auto pr-6 pl-6"
>
  <!-- content -->
</div>
```

### Logo Strip Pattern

```html
<div
  class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
>
  <!-- content -->
</div>
```
---
## Key Design Principles (from analysis)

1. **Blue as brand color** — Consistent across CTAs, accents, gradients (`#2563eb`)
2. **Light-mode first** — White scale for backgrounds and text
3. **Typography** — font-sans for display, font-serif for body
4. **Subtle depth** — `shadow-sm` default, elevated on hover
5. **Motion as signature** — 1 custom keyframes for personality
6. **rounded-full dominant** — Most frequent border radius (47×)
7. **Icon system** — Lucide
8. **Rich hover interactions** — 20 distinct hover effects
9. **Gradient usage** — 3 gradient directions, 2 recurring combos
10. **Google Fonts** — Inter, Bricolage Grotesque, Google Sans Flex
