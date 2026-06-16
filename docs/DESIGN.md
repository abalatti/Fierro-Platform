# DESIGN.md — Sistema de diseño
# Plataforma de eventos motoqueros — FIERRO

## Filosofía de diseño
**Rugged digital**: la estética del mundo del café racer y la moto clásica trasladada a una interfaz moderna. Oscuro, industrial, con personalidad. Nada de SaaS genérico, nada de gradientes pastel, nada de rounded corners en todo. Que un tipo que tiene una Royal Enfield o una Triumph Bonneville lo abra y sienta que es su lugar.

Una sola frase para tomar cualquier decisión de diseño: **"¿Esto lo pondría en el tanque de una moto o en una app de delivery?"** Si es lo segundo, descartalo.

## Paleta de colores — variables CSS

```css
:root {
  /* Fondos */
  --color-bg-primary: #0d0d0d;       /* Negro casi puro — fondo principal */
  --color-bg-secondary: #1a1a1a;     /* Charcoal oscuro — cards, nav */
  --color-bg-tertiary: #242424;      /* Charcoal claro — hover de cards, inputs */

  /* Acento principal — usar con moderación */
  --color-accent: #C17B2F;           /* Ámbar oxidado — CTAs, tags, hovers */
  --color-accent-hover: #D4903A;     /* Versión más clara para hover */
  --color-accent-dim: rgba(193, 123, 47, 0.15); /* Para glows y borders sutiles */

  /* Texto */
  --color-text-primary: #F0EDE8;     /* Blanco cálido — titulos y cuerpo principal */
  --color-text-secondary: #9A9590;   /* Gris cálido — fechas, metadata, placeholders */
  --color-text-muted: #5C5955;       /* Gris oscuro — texto deshabilitado */

  /* Bordes */
  --color-border: #2E2E2E;           /* Borde estándar de cards y secciones */
  --color-border-accent: rgba(193, 123, 47, 0.4); /* Borde acento en hover */
}
```

## Tipografía

```css
:root {
  /* Display — para headlines grandes */
  --font-display: 'Bebas Neue', sans-serif;

  /* Headings — para títulos de sección, nombres de eventos en cards */
  --font-heading: 'Barlow Condensed', sans-serif;

  /* Body — para descripciones, metadata, texto corrido */
  --font-body: 'Inter', sans-serif;
}
```

Google Fonts import:
```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@400;600;700&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
```

Escala tipográfica:
```css
:root {
  --text-xs: 0.75rem;      /* 12px */
  --text-sm: 0.875rem;     /* 14px */
  --text-base: 1rem;       /* 16px */
  --text-lg: 1.125rem;     /* 18px */
  --text-xl: 1.5rem;       /* 24px */
  --text-2xl: 2rem;        /* 32px */
  --text-3xl: 3rem;        /* 48px */
  --text-4xl: 4.5rem;      /* 72px */
}
```

## Espaciado

```css
:root {
  --space-xs: 0.25rem;
  --space-sm: 0.5rem;
  --space-md: 1rem;
  --space-lg: 1.5rem;
  --space-xl: 2rem;
  --space-2xl: 3rem;
  --space-3xl: 4.5rem;
  --space-4xl: 6rem;
}
```

## Componentes

### Cards de evento
- Background: `var(--color-bg-secondary)`
- Border: `1px solid var(--color-border)`
- Border-radius: `4px`
- Hover: `border-color var(--color-border-accent)` + `box-shadow: 0 4px 24px rgba(193, 123, 47, 0.12)` + `transform: translateY(-2px)`
- Imagen: `aspect-ratio 16/9`, `object-fit: cover`

### Botones
**Primario**: background accent, color oscuro, font heading 700 uppercase, border-radius 2px
**Secundario**: transparent + border accent, color accent, mismo font

### Tags de tipo de moto
- Background: `var(--color-accent-dim)`
- Border: `1px solid var(--color-border-accent)`
- Color: `var(--color-accent)`
- Font body, xs, uppercase, letter-spacing 0.08em

### Nav
- Background: `rgba(13, 13, 13, 0.95)` + backdrop-filter blur 8px
- Sticky top 0
- Logo: font-display, color accent

### Filtros
- Background: `var(--color-bg-secondary)`
- Sticky debajo del nav
- Inputs: background tertiary, border border, focus accent

## Reglas visuales irrompibles
1. **Nunca fondo blanco o claro**
2. **El acento ámbar se usa para acción, no decoración**
3. **Imágenes siempre con overlay oscuro** si van sobre texto
4. **Border-radius máximo 4px**
5. **Nunca sombras claras**
6. **Espaciado generoso**
