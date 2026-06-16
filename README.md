# FIERRO — Plataforma de eventos motoqueros

## Nombre elegido: FIERRO

"Fierro" es lunfardo argentino para la moto. "Mi fierro" es como un motoquero habla de su máquina — con orgullo, con identidad, sin florituras. La palabra significa "hierro" en castellano antiguo, que conecta directamente con el sistema de diseño: industrial, metálico, angular. Es corta (6 letras), funciona perfectamente como logo en Bebas Neue, y ningún motoquero latinoamericano va a necesitar explicación.

## Qué es esto

Plataforma web estática (v1) que centraliza eventos de la comunidad motoquera en Argentina y Latinoamérica. Rides grupales, concentraciones, expos, travesías — todo en un solo lugar con filtros por zona, tipo de moto y fecha.

## Cómo correrlo

No necesita build ni servidor. Abrí `index.html` directamente en el browser, o usá un servidor local:

```bash
# Con Python
python3 -m http.server 8080

# Con Node (npx)
npx serve .
```

Luego abrí `http://localhost:8080` en tu browser.

## Estructura

```
/
├── index.html          ← Landing page
├── events.html         ← Listado de eventos con filtros
├── css/
│   ├── style.css       ← Variables globales, reset, nav, footer
│   ├── landing.css     ← Estilos de la landing
│   └── events.css      ← Estilos de la página de eventos
├── js/
│   ├── main.js         ← Nav + preview de la landing
│   ├── events-data.js  ← 12 eventos mock + funciones de render
│   └── events-filter.js ← Filtros en tiempo real
└── docs/
    ├── PRD.md          ← Product requirements
    ├── DESIGN.md       ← Sistema de diseño
    └── ROADMAP.md      ← Plan de versiones
```

## Decisiones de diseño no especificadas

- **Hero layout**: imagen de moto a baja opacidad (12%) en el fondo con gradiente que la desvanece a la izquierda, donde vive el texto. Efecto "portada de revista de motos".
- **Orden de cards**: siempre cronológico ascendente — el próximo evento primero.
- **Tag "Mixed"**: eventos donde todas las motos son bienvenidas. Tiene su propia opción en el filtro, no equivale a "mostrar todo" — para ver todo, dejá el filtro vacío.
- **Filtro de mes**: usa `<input type="month">` nativo para máxima compatibilidad sin JS extra.
- **Count de eventos**: muestra "X eventos encontrados" o "X de Y eventos" cuando hay filtros activos — feedback inmediato al usuario.
- **Footer con 3 columnas**: marca + tagline / links de navegación / redes sociales.

## Listo para v2

- `fetchEvents()` en `events-data.js` devuelve el array hardcodeado. Para migrar a Supabase, solo reemplazar esa función con un `fetch()` a la API — el resto del código no toca.
- El sistema de diseño completo está en variables CSS en `:root` — listo para theming o white-labeling de marcas.
- Las cards de evento tienen `data-event-id` para cuando se implemente la página de detalle.
# Fierro-Platform
