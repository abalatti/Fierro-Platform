# skills/responsive.md — Diseño Responsive para FIERRO

Leé este archivo antes de escribir cualquier CSS o decidir layouts.

## Principio central
Mobile-first. Siempre. El rider consulta FIERRO desde el celular en el garage, no desde una MacBook.

## Breakpoints de FIERRO
Mobile base: 0px a 767px — sin media query
Tablet: @media (min-width: 768px)
Desktop: @media (min-width: 1024px)
Desktop ancho: @media (min-width: 1280px)
Nunca uses breakpoints intermedios raros.

## Layout por breakpoint

### Mobile (base)
- Una sola columna para todo
- Padding horizontal: 16px en cada lado
- Cards: ancho completo
- Nav: logo + botón hamburguesa
- Sidebar en event-detail: va DEBAJO del contenido
- Formularios: campos a ancho completo, uno por línea

### Tablet (768px+)
- Grid de 2 columnas para cards de eventos
- Nav: links visibles si entran

### Desktop (1024px+)
- Grid de 3 columnas para cards
- Layout de 2 columnas en event-detail: contenido izquierda, sidebar derecha
- Max-width del contenido: 1200px centrado

### Desktop ancho (1280px+)
- Más padding, más aire
- Nunca full-width en pantallas muy anchas

## Tipografía fluida
:root {
  --text-display: clamp(2.5rem, 8vw, 5rem);
  --text-section: clamp(1.75rem, 4vw, 2.5rem);
  --text-card: clamp(1.1rem, 2.5vw, 1.5rem);
  --text-body: clamp(0.875rem, 1.5vw, 1rem);
}

## Grid de eventos
.events-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-lg);
}
@media (min-width: 768px) {
  .events-grid { grid-template-columns: repeat(2, 1fr); }
}
@media (min-width: 1024px) {
  .events-grid { grid-template-columns: repeat(3, 1fr); }
}

## Event detail layout
Mobile: columna única, sidebar debajo
Desktop: 60% contenido, 40% sidebar sticky

## Imágenes responsive
Todas usan object-fit: cover y aspect-ratio, nunca height fijo.
- Cards: aspect-ratio 16/9
- Hero: height 100vh
- Avatares: 40x40px, border-radius 50%

## Touch targets
Todo elemento tocable: mínimo 44x44px de área.

## Sticky elements
- Nav: sticky top 0, z-index 100
- Filtros: sticky top 60px (altura del nav), z-index 90
- Sidebar desktop: sticky top 80px

## Scroll
body { overflow-x: hidden; } — nunca scroll horizontal accidental

## Testing obligatorio
Verificar en: 375px, 390px, 768px, 1024px, 1280px, 1440px
Chrome DevTools → ícono de dispositivo → probar cada tamaño

## Lo que nunca hacer
- Nunca width: 100vw dentro del body
- Nunca font-size menor a 16px en mobile
- Nunca tablas sin scroll horizontal en mobile
- Nunca asumir que hover es suficiente en mobile
