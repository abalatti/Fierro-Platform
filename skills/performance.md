# skills/performance.md — Performance para FIERRO

Leé este archivo antes de agregar imágenes, scripts, o recursos externos.

## Principio central
FIERRO tiene que cargar en menos de 3 segundos en un celular con 4G en Argentina. Cada kilobyte cuenta.

## Métricas objetivo
- First Contentful Paint: menos de 1.5s
- Largest Contentful Paint: menos de 2.5s
- Layout Shift: menos de 0.1
- Time to Interactive: menos de 3.5s
Medición: Chrome DevTools → Lighthouse → Mobile

## Imágenes — el mayor impacto

### Tamaños correctos en Unsplash/Pexels
- Cards: ?w=800&q=80
- Hero: ?w=1600&q=80
- Avatares: ?w=200&q=80

### Lazy loading
- Hero y primer viewport: loading="eager"
- Todo lo demás: loading="lazy"

### Dimensiones explícitas — evitar layout shift
<img src="..." alt="..." width="800" height="450" loading="lazy" style="width:100%;height:auto;">

## CSS
- Máximo 3 archivos CSS por página: style.css + el específico de la página
- Nunca @import dentro de CSS
- Estilos del nav y hero: inline en head para render inmediato

## JavaScript
- Siempre defer: <script src="js/main.js" defer></script>
- Orden: events-data.js → main.js → JS específico de la página
- Nunca scripts en head sin defer

## Scroll performance
Nunca ejecutar trabajo pesado en cada pixel de scroll:
let ticking = false;
window.addEventListener('scroll', () => {
  if (!ticking) {
    requestAnimationFrame(() => { updateNav(); ticking = false; });
    ticking = true;
  }
});

## Google Fonts optimizado
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="...&display=swap" rel="stylesheet">
display=swap es crítico — sin esto el texto es invisible mientras carga.

## Cache de API del clima
const key = `weather_${city}_${date}`;
const cached = sessionStorage.getItem(key);
if (cached) return JSON.parse(cached);
// si no hay cache, llamar la API y guardar:
sessionStorage.setItem(key, JSON.stringify(data));

## Animaciones — solo propiedades baratas
Animar solo: transform y opacity
Nunca animar: width, height, top, left, margin, padding

Respetar preferencias:
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}

## Checklist
- [ ] Imágenes con loading="lazy" excepto viewport inicial
- [ ] Imágenes con width y height explícitos
- [ ] Scripts con defer
- [ ] Google Fonts con preconnect y display=swap
- [ ] Máximo 3 CSS por página
- [ ] Parallax con requestAnimationFrame
- [ ] Clima con cache en sessionStorage
- [ ] Lighthouse mobile más de 70 en Performance
