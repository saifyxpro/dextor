# AIBOTS Landing — Design System Reference

Extracted from `AIBOTS_LANDING_PAGE.html` (10,587+ lines) via CLI analysis.
---
## Color Palette

### Primary (Indigo)

| Token        | Hex       | Usage                            |
| ------------ | --------- | -------------------------------- |
| indigo-600   | `#4f46e5` | Text color (14×), Background (3×), Borders (2×), Gradient start (3×), Gradient end (3×), Gradient midpoint (1×) |
| indigo-500   | `#6366f1` | Text color (3×), Background (2×), Gradient start (2×), Gradient end (1×), Gradient midpoint (1×) |
| indigo-100   | `#e0e7ff` | Background (3×), Borders (2×), Focus rings (1×), Shadows (1×) |
| indigo-400   | `#818cf8` | Text color (3×), Background (2×), Gradient start (1×) |
| indigo-200   | `#c7d2fe` | Text color (2×), Gradient start (1×), Gradient end (1×), Gradient midpoint (1×) |
| indigo-50    | `#eef2ff` | Background (2×), Gradient start (1×) |
| indigo-300   | `#a5b4fc` | Text color (1×) |

### Neutral (Slate)

| Token        | Hex       | Usage                            |
| ------------ | --------- | -------------------------------- |
| slate-200    | `#e2e8f0` | Text color (5×), Background (6×), Borders (46×), Focus rings (6×) |
| slate-500    | `#64748b` | Text color (68×) |
| white        | `#ffffff` | Text color (12×), Background (39×), Borders (6×), Focus rings (2×) |
| slate-900    | `#0f172a` | Text color (52×), Background (3×), Gradient start (1×) |
| slate-400    | `#94a3b8` | Text color (50×), Background (1×), Color utility (1×) |
| slate-50     | `#f8fafc` | Background (15×), Focus rings (1×) |
| slate-100    | `#f1f5f9` | Background (2×), Borders (11×), Focus rings (1×) |
| slate-700    | `#334155` | Text color (14×) |
| slate-600    | `#475569` | Text color (13×) |
| slate-300    | `#cbd5e1` | Text color (1×), Borders (5×), Color utility (1×) |
| slate-800    | `#1e293b` | Text color (3×), Borders (2×), Gradient end (1×) |
| black        | `#000000` | Color utility |

### Accent (Supporting)

| Token        | Hex       | Usage                            |
| ------------ | --------- | -------------------------------- |
| green-600    | `#16a34a` | Text color (2×) |
| green-500    | `#22c55e` | Background (3×) |
| orange-500   | `#f97316` | Text color (2×), Background (1×) |
| emerald-600  | `#059669` | Text color (2×) |
| emerald-50   | `#ecfdf5` | Background (2×) |
| green-100    | `#dcfce7` | Background (2×) |
| green-700    | `—` | Text color (2×) |
| green-200    | `#bbf7d0` | Borders (1×) |
| green-50     | `#f0fdf4` | Background (1×) |
| sky-600      | `#0284c7` | Gradient end (1×) |
| purple-400   | `#c084fc` | Background (1×) |
| orange-400   | `#fb923c` | Background (1×) |
| orange-600   | `#ea580c` | Text color (1×) |
| red-100      | `#fee2e2` | Background (1×) |
| red-600      | `#dc2626` | Text color (1×) |
---
## Typography

**Google Fonts:** Manrope, Inter


### Font Families (by frequency)

| Class          | Usage Count | Purpose                     |
| -------------- | ----------- | --------------------------- |
| `font-sans` | 181 | Default body/UI text |
| `font-manrope` | 25 | Display headings |
| `font-mono` | 15 | Code blocks, technical text |

### Text Scale (by frequency)

| Class         | Count | Typical Use                   |
| ------------- | ----- | ----------------------------- |
| `text-sm` | 60 | Labels, captions, meta text |
| `text-xs` | 34 | Badges, timestamps, tiny text |
| `text-lg` | 27 | Section subheads, card titles |
| `text-[10px]` | 22 | Micro labels, decorative |
| `text-xl` | 13 | Subsection titles |
| `text-4xl` | 9 | Section headings (desktop) |
| `text-base` | 9 | Standard body paragraphs |
| `text-2xl` | 8 | Card headings |
| `text-3xl` | 8 | Section headings (mobile) |
| `text-[11px]` | 6 | Micro labels, decorative |
| `text-5xl` | 3 | Hero subheadings |
| `text-[9px]` | 2 | Tiny UI details |
| `text-6xl` | 2 | Hero headlines |
| `text-[8px]` | 1 | Tiny UI details |
| `text-[17vw]` | 1 | Custom size element |

### Font Weights

| Class           | Count | Usage                    |
| --------------- | ----- | ------------------------ |
| `font-medium` | 58 | Buttons, nav links |
| `font-light` | 13 | Body text, descriptions |
| `font-semibold` | 9 | Section titles, emphasis |
| `font-bold` | 5 | Headlines, CTAs |
---
## Spacing System

### Most-Used Gaps

`gap-3` (22×) · `gap-2` (21×) · `gap-6` (14×) · `gap-1` (9×) · `gap-4` (8×) · `gap-10` (6×) · `gap-x-10` (6×) · `gap-y-10` (6×)

### Most-Used Padding

`py-2` (14×) · `px-2` (13×) · `px-4` (10×) · `px-6` (10×) · `pr-8` (8×) · `py-0.5` (8×) · `px-3` (7×) · `px-8` (7×)

### Most-Used Margins

`mb-6` (21×) · `ml-auto` (14×) · `mr-auto` (10×) · `mb-8` (9×) · `mb-2` (6×) · `mt-2` (6×) · `mt-0.5` (6×) · `mt-4` (6×)
---
## Border Radius

| Class            | Count | Usage                     |
| ---------------- | ----- | ------------------------- |
| `rounded-full` | 52 | Avatars, badges, pills |
| `rounded-xl` | 16 | Cards, modals |
| `rounded-lg` | 13 | Feature cards, containers |
| `rounded-md` | 12 | Buttons, inputs |
| `rounded` | 8 | Default subtle rounding |
| `rounded-[2rem]` | 7 | Large components |
| `rounded-none` | 4 | No rounding, sharp edges |
| `rounded-[24px]` | 4 | Medium cards |
| `rounded-[6px]` | 2 | Custom component radius |
| `rounded-[32px]` | 1 | Premium cards, large pills |
| `rounded-[30px]` | 1 | Medium cards |
| `rounded-r` | 1 | Custom radius |
---
## Gradient Patterns

### Common Directions

- `bg-gradient-to-r` (7×) — Horizontal left-to-right
- `bg-gradient-to-b` (3×) — Vertical top-to-bottom
- `bg-gradient-to-br` (2×) — Diagonal to bottom-right
- `bg-gradient-to-t` (1×) — Vertical bottom-to-top

### Recurring Gradient Combos

```
from-indigo-50 to-transparent (1×)
```

### CSS Gradients

```css
linear-gradient(
          180deg,
          rgba(59, 130, 246, 0.5) 0%,
          rgba(59, 130, 246, 0) 100%
        )
radial-gradient(1px 1px at 20px 30px, #94a3b8, rgba(0, 0, 0, 0)),
          radial-gradient(1px 1px at 40px 70px, #94a3b8, rgba(0, 0, 0, 0)),
          radial-gradient(1px 1px at 50px 160px, #94a3b8, rgba(0, 0, 0, 0)),
          radial-gradient(1.5px 1.5px at 90px 40px, #94a3b8, rgba(0, 0, 0, 0)),
          radial-gradient(1px 1px at 130px 80px, #94a3b8, rgba(0, 0, 0, 0))
linear-gradient(to right, #00000005 1px, transparent 1px),
          linear-gradient(to bottom, #00000005 1px, transparent 1px)
linear-gradient(
          to bottom right,
          var(--tw-gradient-stops)
        )
linear-gradient(to bottom, var(--tw-gradient-stops))
linear-gradient(to right, var(--tw-gradient-stops))
radial-gradient(
          circle,
          rgba(99, 102, 241, 0.2),
          transparent 65%
        )
linear-gradient(to top, var(--tw-gradient-stops))
```
---
## Shadows

| Class        | Count | Usage                                            |
| ------------ | ----- | ------------------------------------------------ |
| `shadow-sm` | 21 | Cards, inputs, subtle depth |
| `shadow-lg` | 9 | Elevated cards, modals |
| `shadow-2xl` | 3 | Hero mockup, premium cards |
| `shadow-xl` | 2 | Feature cards, elevated |
| `shadow-md` | 1 | Moderate elevation |
| `shadow-inner` | 1 | Inset depth (inputs) |
| `shadow-[0_4px_10px_rgba(79,70,229,0.3)]` | 1 | Custom shadow |
| `shadow-[0_4px_15px_rgba(79,70,229,0.25)]` | 1 | Custom shadow |
| `shadow-[0_0_10px_rgba(59,130,246,0.2)]` | 1 | Custom shadow |
| `shadow-[0_20px_60px_-10px_rgba(99,102,241,0.25)]` | 1 | Custom shadow |
| `shadow-[0_10px_40px_-10px_rgba(0,0,0,0.08)]` | 4 | Custom shadow |
| `shadow-[0_0_20px_rgba(79,70,229,0.3)]` | 1 | Custom shadow |

### Custom Box Shadows

```css
box-shadow: 0 10px 40px -10px rgba(59, 130, 246, 0.15),
          0 0 20px rgba(59, 130, 246, 0.05);
box-shadow: none;
box-shadow: var(--tw-ring-offset-shadow, 0 0 #0000),
          var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow);
box-shadow: var(--tw-ring-offset-shadow), var(--tw-ring-shadow),
          var(--tw-shadow, 0 0 #0000);
box-shadow: 0 0 20px rgba(59, 130, 246, 0.1);
box-shadow: 0 0 35px rgba(59, 130, 246, 0.2);
```
---
## Animations & Transitions

### Transition Classes (by frequency)

| Class                  | Count | Purpose                      |
| ---------------------- | ----- | ---------------------------- |
| `transition-colors` | 43 | Color/bg smooth changes |
| `transition-all` | 35 | General all-property animate |
| `transition-transform` | 23 | Scale/translate effects |
| `transition-opacity` | 13 | Fade in/out |
| `transition` | 11 | Default transition |
| `transition-shadow` | 2 | Shadow transitions |

### Duration Scale

`duration-300` (40×) · `duration-500` (21×) · `duration-200` (8×) · `duration-700` (4×) · `duration-1000` (2×)

### Easing

`ease-out` (6×) · `ease-in-out` (4×)

### Custom Keyframes

| Animation      | Effect                                   |
| -------------- | ---------------------------------------- |
| `fadeInUpBlur` | Fade up + blur removal (entry animation) |
| `animationIn` | Fade up + blur (scroll-triggered entry) |
| `ping` | Scale up + fade out (notification dot) |
| `pulse` | Opacity fade (general pulse) |
| `cms-shimmer` | Background position sweep (loading) |
| `orbit-slow` | 360° rotation (orbiting elements) |
| `breathe-glow` | Scale + glow pulse (AI breathing effect) |
| `flowData` | Stroke dash animation (data flow lines) |
| `shimmer-lock` | Opacity + border pulse (locked state) |
| `active-pulse` | Scale + glow pulse (active indicators) |

### Animate Utility Classes

- `animate-entry` (11×)
- `animate-on-scroll` (7×)
- `animate-pulse` (2×)
- `animate-ping` (1×)

### Hover Effects (most used)

```
hover:text-slate-900                     (24×)
hover:bg-slate-50                        (12×)
hover:-translate-y-1                     (7×)
hover:bg-white                           (6×)
hover:border-slate-300                   (5×)
hover:border-indigo-300                  (4×)
hover:shadow-[0_20px_40px_-15px_rgba(79,70,229,0.1)] (4×)
hover:text-white                         (4×)
hover:bg-white/10                        (4×)
hover:border-slate-200                   (3×)
hover:scale-[1.02]                       (2×)
hover:shadow-md                          (2×)
hover:shadow-lg                          (2×)
hover:opacity-80                         (1×)
hover:bg-slate-800                       (1×)
hover:shadow-[0_10px_30px_-5px_rgba(37,99,235,0.4)] (1×)
hover:text-indigo-600                    (1×)
hover:border-indigo-400                  (1×)
hover:brightness-105                     (1×)
hover:rotate-x-0                         (1×)
```
---
## Icon System (None detected)

### Inline SVGs

**2 total inline SVGs** used throughout.
---
## Component Patterns

### Card Pattern

```html
<div         class="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] blur-[100px] rounded-full mix-blend-multiply bg-indigo-100/50"
      ></div>
```
---
## Key Design Principles (from analysis)

1. **Indigo as brand color** — Consistent across CTAs, accents, gradients (`#4f46e5`)
2. **Light-mode first** — Slate scale for backgrounds and text
3. **Typography** — font-sans for display, font-manrope for body
4. **Subtle depth** — `shadow-sm` default, elevated on hover
5. **Motion as signature** — 10 custom keyframes for personality
6. **rounded-full dominant** — Most frequent border radius (52×)
7. **Rich hover interactions** — 20 distinct hover effects
8. **Gradient usage** — 4 gradient directions, 1 recurring combos
9. **Google Fonts** — Manrope, Inter
