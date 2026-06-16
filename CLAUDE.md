# CLAUDE.md — Instrucciones para Claude Code

## Nombre
FIERRO — Plataforma de eventos motoqueros, Argentina y Latinoamérica.

## Estado actual
v1 frontend estático. Páginas construidas: index.html, events.html, event-detail.html, profile.html, create-event.html, brands.html.
Sin backend, sin auth, datos mock en events-data.js.

## Stack v1
- HTML5 semántico
- CSS3 puro desde cero (sin frameworks)
- JavaScript vanilla, modo estricto
- Google Fonts: Bebas Neue, Barlow Condensed, Inter
- Sin librerías externas

## Stack v2 (no implementar ahora)
- Supabase: base de datos, auth, storage
- La función fetchEvents() en events-data.js está preparada para reemplazar el array mock por un fetch a Supabase

## Actores del sistema
- Visitante: solo lectura
- Rider: cuenta, perfil, inscripciones, crear eventos
- Organizador (rider/club/marca): panel de evento, lista de inscriptos, moderar fotos
- Admin: solo el dueño de la plataforma

## Estructura de carpetas
```
moto-platform/
├── index.html
├── events.html
├── event-detail.html
├── profile.html
├── create-event.html
├── brands.html
├── css/
│   ├── style.css         ← variables globales, reset, nav, footer, cards, modal
│   ├── landing.css       ← hero video, stats bar, value props, CTA band
│   ├── events.css        ← page header, filter bar, events section, empty state
│   ├── event-detail.css  ← hero, two-column layout, sidebar, map, toast, 404
│   ├── profile.css       ← perfil de rider, motos, stats
│   ├── create-event.css  ← formulario de creación, validación, toggle
│   └── brands.css        ← landing B2B, paquetes, formulario de contacto
├── js/
│   ├── main.js           ← initNav(), initPreview()
│   ├── events-data.js    ← 12 eventos mock, fetchEvents(), buildEventCard()
│   ├── events-filter.js  ← filtros client-side, renderEventsGrid()
│   ├── event-detail.js   ← populatePage(), enroll modal, share, toast
│   ├── profile.js        ← mockProfile, populate, render event grids
│   ├── create-event.js   ← file input, validation, success modal
│   └── brands.js         ← contact form, success modal
└── docs/
    ├── PRD.md
    ├── DESIGN.md
    └── ROADMAP.md
```

## Reglas de código
1. Solo clases en CSS, nunca IDs para estilos
2. Todos los colores y tipografías via variables CSS definidas en :root de style.css
3. JS en modo estricto ('use strict')
4. Datos mock de eventos únicamente en events-data.js
5. Mobile-first: CSS base para móvil, media queries para desktop
6. Sin animaciones pesadas — transiciones máximo 300ms
7. Dark mode obligatorio, nunca fondos claros

## Nav consistente (todas las páginas)
Logo | Eventos | Crear evento | Para Marcas | [INGRESAR]

## Footer consistente (todas las páginas)
Plataforma: Eventos / Crear evento / Para Marcas
Legal: Términos de uso / Privacidad / Contacto
Copyright: © 2025 FIERRO. Todos los derechos reservados.

## Skills — leer antes de construir
Antes de escribir cualquier HTML, CSS o JS, leé los skills relevantes:
- skills/product.md — decisiones de producto y priorización
- skills/ux.md — experiencia de usuario y flujos
- skills/responsive.md — diseño responsive y layouts
- skills/accessibility.md — accesibilidad y HTML semántico
- skills/performance.md — velocidad y optimización
