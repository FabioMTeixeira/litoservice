# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Litoservice Ar condicionado e Elétrica
**Generated:** 2026-12-03 15:34:13
**Category:** Home Services (Plumber/Electrician)

---

## Global Rules

### Color Palette

> **Sobrescrito pelo Contrato Soberano (`LAYOUT_BRIEF.md` — `pal-terracotta-warm`):**

| Role | Hex | CSS Variable |
|------|-----|--------------|
| Primary | `#1C1917` | `--color-primary` |
| On Primary | `#FFFDF9` | `--color-on-primary` |
| Secondary | `#EAE4D7` | `--color-secondary` |
| On Secondary | `#1C1917` | `--color-on-secondary` |
| Accent/CTA | `#A34722` | `--color-accent` |
| On Accent/CTA | `#FFFDF9` | `--color-on-accent` |
| Background | `#F5F2EB` | `--color-background` |
| Foreground | `#1C1917` | `--color-foreground` |
| Card | `#FFFDF9` | `--color-card` |
| Card Foreground | `#1C1917` | `--color-card-foreground` |
| Muted | `#EAE4D7` | `--color-muted` |
| Muted Foreground | `#57534E` | `--color-muted-foreground` |
| Border | `#D6CFC2` | `--color-border` |
| Destructive | `#DC2626` | `--color-destructive` |
| On Destructive | `#FFFFFF` | `--color-on-destructive` |
| Ring | `#B4532A` | `--color-ring` |

**Color Notes:** Claro Linho & Terracota Solar (`pal-terracotta-warm`), contraste editorial de alto padrão para o Litoral Norte.

### Typography

- **Heading Font:** Instrument Serif (normal e *italic*)
- **Body Font:** Figtree
- **Handwriting / Eyebrows:** `Petricor` (`Petricor.woff2`, `wght 300-600`) em eyebrows, numeração `01–04` e legendas
- **Signature Calligraphy:** `PetricorCaligrafia` (`PetricorCaligrafia.woff2`, `font-feature-settings: "calt" 1, "kern" 1`) exclusivamente na assinatura do Ataíde no selo de compromisso
- **Mood:** coastal architectural editorial, warm linen, terracotta precision, calm authority
- **Google Fonts:** [Instrument Serif + Plus Jakarta Sans](https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap)

**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Open+Sans:wght@300;400;500;600;700&family=Poppins:wght@400;500;600;700&display=swap');
```

### Spacing Variables

| Token | Value | Usage |
|-------|-------|-------|
| `--space-xs` | `4px` / `0.25rem` | Tight gaps |
| `--space-sm` | `8px` / `0.5rem` | Icon gaps, inline spacing |
| `--space-md` | `16px` / `1rem` | Standard padding |
| `--space-lg` | `24px` / `1.5rem` | Section padding |
| `--space-xl` | `32px` / `2rem` | Large gaps |
| `--space-2xl` | `48px` / `3rem` | Section margins |
| `--space-3xl` | `64px` / `4rem` | Hero padding |

### Shadow Depths

| Level | Value | Usage |
|-------|-------|-------|
| `--shadow-sm` | `0 1px 2px rgba(0,0,0,0.05)` | Subtle lift |
| `--shadow-md` | `0 4px 6px rgba(0,0,0,0.1)` | Cards, buttons |
| `--shadow-lg` | `0 10px 15px rgba(0,0,0,0.1)` | Modals, dropdowns |
| `--shadow-xl` | `0 20px 25px rgba(0,0,0,0.15)` | Hero images, featured cards |

---

## Component Specs

### Buttons

```css
/* Primary Button */
.btn-primary {
  background: #EA580C;
  color: white;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}

.btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

/* Secondary Button */
.btn-secondary {
  background: transparent;
  color: #1E40AF;
  border: 2px solid #1E40AF;
  padding: 12px 24px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 200ms ease;
  cursor: pointer;
}
```

### Cards

```css
.card {
  background: #EFF6FF;
  border-radius: 12px;
  padding: 24px;
  box-shadow: var(--shadow-md);
  transition: all 200ms ease;
  cursor: pointer;
}

.card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}
```

### Inputs

```css
.input {
  padding: 12px 16px;
  border: 1px solid #E2E8F0;
  border-radius: 8px;
  font-size: 16px;
  transition: border-color 200ms ease;
}

.input:focus {
  border-color: #1E40AF;
  outline: none;
  box-shadow: 0 0 0 3px #1E40AF20;
}
```

### Modals

```css
.modal-overlay {
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
}

.modal {
  background: white;
  border-radius: 16px;
  padding: 32px;
  box-shadow: var(--shadow-xl);
  max-width: 500px;
  width: 90%;
}
```

---

## Style Guidelines

**Style:** Flat Design

**Keywords:** 2D, minimalist, bold colors, no shadows, clean lines, simple shapes, typography-focused, modern, icon-heavy

**Best For:** Web apps, mobile apps, cross-platform, startup MVPs, user-friendly, SaaS, dashboards, corporate

**Key Effects:** No gradients/shadows, simple hover (color/opacity shift), fast loading, clean transitions (150-200ms ease), minimal icons

### Page Pattern

**Pattern Name:** Trust & Authority + Conversion

- **Conversion Strategy:** Security badges. Case studies. Transparent pricing. Low-friction form. Provide pause/stop and stop the logo carousel on focus, hover, and reduced motion. Previous/next controls provide the keyboard equivalent; pause offscreen/hidden and render a static logo set under reduced motion.
- **CTA Placement:** Contact Sales / Get Quote (primary) + Nav
- **Section Order (Soberano — `LAYOUT_BRIEF.md`):**
  1. `Header` (`header-minimal`)
  2. `Hero` (`hero-bento` com `GrainGradient` + `text-highlighter` + Bento 3 peças)
  3. `Especialidades & Vitrine` (`parallax-floating` de serviços reais e marcas credenciadas)
  4. `Proteção Costeira & Método` (`Water` / `img-water-lens` + assinatura `PetricorCaligrafia` do Ataíde + `elastic-line` + `timeline-processo` `01 → 04`)
  5. `Avaliações Reais` (`reviews-masonry` com as 5 avaliações verificadas do Google Maps)
  6. `Cobertura Litoral Norte & Dúvidas` (`faq-cobertura` para São Sebastião, Ilhabela, Caraguatatuba e Ubatuba)
  7. `CTA Final` (`cta-dark-band` com `SimplesAgenda`, `(12) 98810-1488` e link Google Maps)
  8. `Footer`

---

## Anti-Patterns (Do NOT Use)

- ❌ Hidden contact info
- ❌ No certifications

### Additional Forbidden Patterns

- ❌ **Emojis as icons** — Use SVG icons (Heroicons, Lucide, Simple Icons)
- ❌ **Missing cursor:pointer** — All clickable elements must have cursor:pointer
- ❌ **Layout-shifting hovers** — Avoid scale transforms that shift layout
- ❌ **Low contrast text** — Maintain 4.5:1 minimum contrast ratio
- ❌ **Instant state changes** — Always use transitions (150-300ms)
- ❌ **Invisible focus states** — Focus states must be visible for a11y

---

## Pre-Delivery Checklist

Before delivering any UI code, verify:

- [ ] No emojis used as icons (use SVG instead)
- [ ] All icons from consistent icon set (Heroicons/Lucide)
- [ ] `cursor-pointer` on all clickable elements
- [ ] Hover states with smooth transitions (150-300ms)
- [ ] Light mode: text contrast 4.5:1 minimum
- [ ] Focus states visible for keyboard navigation
- [ ] `prefers-reduced-motion` respected
- [ ] Responsive: 375px, 768px, 1024px, 1440px
- [ ] No content hidden behind fixed navbars
- [ ] No horizontal scroll on mobile
