# PRD — Product Requirements Document
# Plataforma de eventos motoqueros — v1

## Problema que resuelve
La comunidad motoquera en Argentina está fragmentada: los eventos se coordinan por WhatsApp grupal de cada marca, no hay un lugar único donde un motoquero pueda ver todo lo que está pasando en su ciudad o región. Eventos masivos como el Distinguished Gentleman's Ride o el Choriride tienen su propia web aislada. Las marcas y vendedores de accesorios no tienen un canal centralizado para llegar a esta audiencia.

## Solución
Una plataforma web que actúa como hub central de eventos motoqueros. Cualquier rider puede descubrir eventos. Cualquier organizador puede publicarlos. Las marcas tienen un canal directo a la comunidad.

## Usuarios
- **Rider casual**: quiere saber qué eventos hay este fin de semana cerca suyo
- **Organizador**: quiere publicar su evento y que lo vea la mayor cantidad de gente posible
- **Marca / vendedor**: quiere visibilidad frente a una audiencia de compradores calificados

## Páginas — v1 (lo que se construye ahora)

### `index.html` — Landing page
**Objetivo**: convertir a un visitante nuevo en alguien que entiende qué es la plataforma y quiere explorar eventos.

Secciones obligatorias:
1. **Hero**: headline potente, subheadline, CTA "Ver eventos" que linkea a events.html
2. **Propuesta de valor**: 3 columnas — Descubrí eventos / Sumate a la comunidad / Para marcas
3. **Preview de eventos**: grid o scroll horizontal con los próximos 4-6 eventos (datos de events-data.js)
4. **Footer**: logo, tagline, links a redes sociales (placeholders)

### `events.html` — Listado de eventos
**Objetivo**: que el usuario encuentre rápido el evento que le interesa.

Componentes obligatorios:
1. **Barra de filtros sticky**: keyword search + filtro por tipo de moto + filtro por zona + filtro por fecha
2. **Grid de cards**: 3 cols desktop / 2 tablet / 1 móvil
3. **Card de evento**: imagen, nombre, fecha, lugar, organizador, tag de tipo, botón "Ver más"

Comportamiento:
- Los filtros funcionan en tiempo real, client-side, sin reload
- Si no hay resultados con los filtros aplicados, mostrar estado vacío con mensaje
- El botón "Ver más" muestra un alert por ahora (detalle de evento es v2)

## Datos mock — estructura de cada evento
```javascript
{
  id: 1,
  name: "Nombre del evento",
  date: "2026-08-10",
  location: "Buenos Aires, CABA",
  zone: "Buenos Aires",          // para el filtro
  organizer: "Nombre / Marca",
  motoType: "Clásicas",          // Clásicas | Custom | Adventure | Naked | Mixed
  description: "Descripción corta del evento (2-3 oraciones)",
  image: "https://images.unsplash.com/..."  // foto real de moto de Unsplash
}
```

Mínimo 10 eventos variados: distintas zonas (Buenos Aires, Córdoba, Rosario, Mendoza, Patagonia), distintos tipos de moto, distintas fechas.

## Métricas de éxito para v1
- La página carga en menos de 2 segundos (sin backend, debería ser trivial)
- Los filtros responden en menos de 100ms
- Se ve bien en mobile (375px), tablet (768px) y desktop (1280px+)
- Un rider que entra por primera vez entiende qué es el sitio en menos de 5 segundos
