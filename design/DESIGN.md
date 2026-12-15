---
name: "Arko — Tech Retail Design System"
description: "Minimalist, precision-engineered light-first design system for Arko, a curated consumer electronics and audio/computing store in Spain."
---

## Overview

Arko embodies **Crisp Industrial Minimalism**: clean architectural whitespace, sharp 1px structural borders, high-contrast ink typography, and restrained cobalt-blue tech accents. Designed for discerning tech buyers in Spain who value engineering clarity, honest specifications, and effortless shopping over flashy gimmicks.

## Colors

The palette pairs a deep maritime-slate primary (`#00374E` / `#0B4F6C`) with an electric cobalt secondary accent (`#0051D5` / `#316BF3`) on crisp, cool-tinted light surfaces (`#FAF8FF` / `#FFFFFF`). Dark ink (`#131B2E`) anchors headlines and product prices, while muted slate (`#41484D`) carries technical specifications.

- **Primary:** Deep industrial teal-navy for primary actions, brand anchors, and high-trust corporate blocks.
- **Secondary:** Electric cobalt reserved strictly for active filters, promotional highlights, cart badges, and interactive focus states.
- **Surface:** Cool-white architectural canvas with subtle tonal steps (`surface-container-lowest` `#FFFFFF` for product cards against `surface` `#FAF8FF` and `surface-container-low` `#F2F3FF`).

```yaml
colors:
  success: "#15803D"
  on-success: "#FFFFFF"
  warning: "#B45309"
  on-warning: "#FFFFFF"
  light:
    primary: "#00374E"
    on-primary: "#FFFFFF"
    primary-container: "#0B4F6C"
    on-primary-container: "#8AC0E1"
    secondary: "#0051D5"
    on-secondary: "#FFFFFF"
    secondary-container: "#316BF3"
    on-secondary-container: "#FEFCFF"
    tertiary: "#4B2C00"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#684107"
    on-tertiary-container: "#E6AF6D"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FAF8FF"
    on-background: "#131B2E"
    surface: "#FAF8FF"
    surface-dim: "#D2D9F4"
    surface-bright: "#FAF8FF"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F2F3FF"
    surface-container: "#EAEDFF"
    surface-container-high: "#E2E7FF"
    surface-container-highest: "#DAE2FD"
    on-surface: "#131B2E"
    surface-variant: "#DCE3EA"
    on-surface-variant: "#41484D"
    outline: "#71787E"
    outline-variant: "#C0C7CE"
    inverse-surface: "#283044"
    inverse-on-surface: "#EEF0FF"
    inverse-primary: "#97CDEF"
  dark:
    primary: "#97CDEF"
    on-primary: "#00344A"
    primary-container: "#0B4F6C"
    on-primary-container: "#8AC0E1"
    secondary: "#B4C5FF"
    on-secondary: "#002A78"
    secondary-container: "#0053DB"
    on-secondary-container: "#CDD7FF"
    tertiary: "#F5BC79"
    on-tertiary: "#472A00"
    tertiary-container: "#684107"
    on-tertiary-container: "#E6AF6D"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0B1326"
    on-background: "#DAE2FD"
    surface: "#0B1326"
    surface-dim: "#0B1326"
    surface-bright: "#31394D"
    surface-container-lowest: "#060E20"
    surface-container-low: "#131B2E"
    surface-container: "#171F33"
    surface-container-high: "#222A3D"
    surface-container-highest: "#2D3449"
    on-surface: "#DAE2FD"
    surface-variant: "#41484D"
    on-surface-variant: "#C0C7CE"
    outline: "#8A9298"
    outline-variant: "#41484D"
    inverse-surface: "#DAE2FD"
    inverse-on-surface: "#283044"
    inverse-primary: "#2A6482"
```

## Typography

Arko uses **Geist** for display and section headlines to deliver crisp neo-grotesque precision, paired with **Outfit** for body copy, product descriptions, and UI controls, and **Geist Mono** for technical specs, prices, and SKU codes. Every display and headline level above `32px` includes a `-mobile` counterpart for responsive viewports.

```yaml
typography:
  display-lg:
    fontFamily: "Geist"
    fontSize: 52px
    fontWeight: 700
    lineHeight: 58px
    letterSpacing: -1px
  display-lg-mobile:
    fontFamily: "Geist"
    fontSize: 32px
    fontWeight: 700
    lineHeight: 38px
    letterSpacing: -0.5px
  display-md:
    fontFamily: "Geist"
    fontSize: 40px
    fontWeight: 700
    lineHeight: 46px
    letterSpacing: -0.75px
  display-md-mobile:
    fontFamily: "Geist"
    fontSize: 28px
    fontWeight: 700
    lineHeight: 34px
    letterSpacing: -0.5px
  headline-lg:
    fontFamily: "Geist"
    fontSize: 36px
    fontWeight: 600
    lineHeight: 42px
    letterSpacing: -0.5px
  headline-lg-mobile:
    fontFamily: "Geist"
    fontSize: 26px
    fontWeight: 600
    lineHeight: 32px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Geist"
    fontSize: 24px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.25px
  headline-sm:
    fontFamily: "Geist"
    fontSize: 20px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: 0px
  title-lg:
    fontFamily: "Outfit"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Outfit"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Outfit"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 0px
  body-md:
    fontFamily: "Outfit"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 23px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Outfit"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 19px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Outfit"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Outfit"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.25px
  label-sm:
    fontFamily: "Outfit"
    fontSize: 11px
    fontWeight: 600
    lineHeight: 14px
    letterSpacing: 0.4px
  mono-sm:
    fontFamily: "Geist Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
```

## Layout & Spacing

Arko uses a **Fixed-Max-Width 12-Column Grid** (`max-w-7xl`, 1280px) on desktop and laptop, collapsing to a 2-column product grid on tablet (`md:`) and a single-column fluid layout on mobile (`390px`), built on an 8px base rhythm (`4px` micro-step). Section vertical padding stays generous (`64px`–`96px` on desktop, `48px` on mobile) so each section has one clear focal point.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 64px
  page-margin: 24px
```

## Elevation & Depth

Surfaces rely primarily on **tonal layering** and **crisp 1px structural borders** (`outline-variant` `#C0C7CE`), paired with subtle ambient shadows only on hover states or floating overlays (such as the shopping cart drawer, search bar, and product quick-view modal). Cards never stack heavy drop shadows on top of thick borders.

## Shapes

Crisp Industrial geometry with restrained, slightly rounded corners: `4px` on buttons and badges, `8px` on product cards and accordion items, `12px` on hero and modal containers, and `9999px` reserved for category filter pills and slider indicators.

```yaml
rounded:
  sm: 4px
  DEFAULT: 6px
  md: 8px
  lg: 12px
  xl: 16px
  full: 9999px
```

## Motion & Micro-interaction

Motion is crisp, tactile, and hardware-inspired. Button hover states, filter transitions, and card elevations respond within `150ms`–`200ms` using `transform` and `opacity` only. Slider transitions and accordion expansions use smooth deceleration (`cubic-bezier(0.2, 0, 0, 1)`). Respect `prefers-reduced-motion`.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 280ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 180ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Directo, técnico pero cercano, y honesto. Sin exageraciones ni tecnicismos vacíos. Ejemplos: *"Audio espacial sin distorsión"*, *"Envío 24h desde Madrid"*.
- **Capitalisation:** Sentence case en titulares, botones y etiquetas de navegación (*"Añadir al carrito"*, *"Ver especificaciones"*).
- **Terminology:** Español de España (*"Portátiles"*, *"Auriculares"*, *"Carrito"*, *"Envíos a toda España"*). Precios en euros con formato europeo (`1.299 €` o `249 €`, usando `tabular-nums`).
- **Button and action labels:** Verbos de acción claros (*"Explorar catálogo"*, *"Añadir al carrito"*, *"Ver detalles"*).

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Accordion** → `@components/accordion.html` — `accordion-single`, `accordion-group`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Typography** → `@components/typography.html` — `typography-display`, `typography-body`, `typography-label`
