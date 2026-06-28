'use strict';

/* === DATA === */

const EVENTS_DATA = [
  {
    id: 1,
    name: "Distinguished Gentleman's Ride Buenos Aires",
    date: "2026-09-27",
    location: "Palermo, Buenos Aires",
    zone: "Buenos Aires",
    organizer: "DGR Argentina",
    motoType: "Clásicas",
    description: "La edición porteña del ride más elegante del mundo. Café racers, scramblers y clásicas se reúnen para rodar en favor de la salud masculina. Dress code dapper obligatorio — corbata o pañuelo al cuello.",
    image: "https://images.unsplash.com/photo-1459372537964-e38c57a5e86f?w=800&q=80",
    inscriptos: 89,
    meetingPoint: "Av. del Libertador 1200, Palermo, Buenos Aires, Argentina",
    marcaExclusiva: null,
    photos: []
  },
  {
    id: 2,
    name: "Choriride Córdoba",
    date: "2026-07-12",
    location: "Nueva Córdoba, Córdoba",
    zone: "Córdoba",
    organizer: "Comunidad Motoquera CBA",
    motoType: "Mixed",
    description: "El evento más popular de la escena cordobesa. Salida grupal, asado comunitario y buena vibra. Todas las motos y todos los estilos son bienvenidos — lo único obligatorio es el buen humor.",
    image: "https://images.pexels.com/photos/15628577/pexels-photo-15628577.jpeg?w=800&q=80",
    inscriptos: 112,
    meetingPoint: "Parque Sarmiento, Av. Poeta Lugones 600, Córdoba, Argentina",
    marcaExclusiva: null,
    photos: []
  },
  {
    id: 3,
    name: "Salida Grupal Royal Enfield — Ruta 9 Norte",
    date: "2026-06-21",
    location: "Tigre, Buenos Aires",
    zone: "Buenos Aires",
    organizer: "Royal Enfield Argentina",
    motoType: "Clásicas",
    description: "Salida oficial Royal Enfield por la Ruta 9 norte hacia Campana y vuelta por el camino costero. Punto de encuentro: concesionaria Royal Enfield Tigre, 8:00 AM. Brunch incluido.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Royal_Enfield_Bullet_500_-_2002_model.jpg/1280px-Royal_Enfield_Bullet_500_-_2002_model.jpg",
    inscriptos: 34,
    meetingPoint: "Av. Maipú 2800, Tigre, Buenos Aires, Argentina",
    marcaExclusiva: "Royal Enfield",
    photos: []
  },
  {
    id: 4,
    name: "Encuentro de Motos Clásicas Rosario",
    date: "2026-07-05",
    location: "Parque Independencia, Rosario",
    zone: "Rosario",
    organizer: "Club Clásicos del Litoral",
    motoType: "Clásicas",
    description: "Quinta edición del encuentro anual de motos clásicas en el Parque Independencia. Exposición estática, concurso de restauración, y pasada por el centro rosarino. Motos anteriores a 1985.",
    image: "https://images.unsplash.com/photo-1565625078391-42a8daecf4bc?w=800&q=80",
    inscriptos: 67,
    meetingPoint: "Av. Pellegrini 2550, Parque Independencia, Rosario, Argentina",
    marcaExclusiva: null,
    photos: []
  },
  {
    id: 5,
    name: "Enduro del Desierto — Valle de Uco",
    date: "2026-08-15",
    location: "Tunuyán, Mendoza",
    zone: "Mendoza",
    organizer: "Raid Andino",
    motoType: "Adventure",
    description: "Travesía de dos días por el piedemonte mendocino. 280 km de ripio y tierra entre viñedos y cerros. Incluye pernocte en estancia, mecánico de apoyo y GPS track pre-cargado.",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80",
    inscriptos: 23,
    meetingPoint: "Av. San Martín 100, Tunuyán, Mendoza, Argentina",
    marcaExclusiva: null,
    photos: []
  },
  {
    id: 6,
    name: "Café Racer Night — Palermo",
    date: "2026-06-28",
    location: "Palermo Hollywood, Buenos Aires",
    zone: "Buenos Aires",
    organizer: "Buenos Aires Café Racers",
    motoType: "Custom",
    description: "Concentración nocturna de café racers, bobbers y custom bikes en el corazón de Palermo. Cerveza artesanal, música en vivo y la mejor escena custom del país exhibiendo sus máquinas.",
    image: "https://images.pexels.com/photos/5192891/pexels-photo-5192891.jpeg?w=800&q=80",
    inscriptos: 78,
    meetingPoint: "El Salvador 5500, Palermo Hollywood, Buenos Aires, Argentina",
    marcaExclusiva: null,
    photos: []
  },
  {
    id: 7,
    name: "Raid Patagónico — Convocatoria Abierta",
    date: "2026-10-03",
    location: "Bariloche, Patagonia",
    zone: "Patagonia",
    organizer: "Federación Motoquera Patagonia",
    motoType: "Adventure",
    description: "10 días, 2.400 km desde Bariloche hasta Ushuaia por la Ruta 40. Cupos limitados a 30 motos. Travesía autoguiada con puntos de asistencia cada 200 km. La aventura más importante del año.",
    image: "https://images.unsplash.com/photo-1586653202207-c1b691a61aa8?w=800&q=80",
    inscriptos: 18,
    meetingPoint: "Mitre 321, San Carlos de Bariloche, Río Negro, Argentina",
    marcaExclusiva: null,
    photos: []
  },
  {
    id: 8,
    name: "Expo Moto Buenos Aires 2026",
    date: "2026-08-22",
    location: "La Rural, Palermo, Buenos Aires",
    zone: "Buenos Aires",
    organizer: "ACARA / Expo Moto",
    motoType: "Mixed",
    description: "La exposición de motos más grande de Argentina. Más de 80 marcas presentes, lanzamientos exclusivos, test rides y el concurso nacional de motos custom. Entrada libre para acceso general.",
    image: "https://images.unsplash.com/photo-1543499605-27b5abdfeb04?w=800&q=80",
    inscriptos: 120,
    meetingPoint: "Av. Santa Fe 4201, La Rural, Palermo, Buenos Aires, Argentina",
    marcaExclusiva: null,
    photos: []
  },
  {
    id: 9,
    name: "Salida Adventure — Sierras de Córdoba",
    date: "2026-07-19",
    location: "Villa Carlos Paz, Córdoba",
    zone: "Córdoba",
    organizer: "ADV Córdoba",
    motoType: "Adventure",
    description: "Circuito de un día por los caminos serranos de Córdoba. Ruta técnica mixta asfalto-ripio, con parada en La Cumbrecita para almuerzo. Ideal para dual-sport y trail. Dificultad: media.",
    image: "https://images.unsplash.com/photo-1764747995496-463d6286f9f0?w=800&q=80",
    inscriptos: 41,
    meetingPoint: "Plaza San Martín, Villa Carlos Paz, Córdoba, Argentina",
    marcaExclusiva: null,
    photos: []
  },
  {
    id: 10,
    name: "Concentración Triumph — San Isidro",
    date: "2026-06-14",
    location: "San Isidro, Buenos Aires",
    zone: "Buenos Aires",
    organizer: "Triumph Motorcycles Argentina",
    motoType: "Clásicas",
    description: "Encuentro exclusivo de propietarios Triumph en el Club Náutico de San Isidro. Todas las generaciones bienvenidas, de las Bonneville clásicas a las modernas. Concurso de la Triumph más original.",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Triumph_Bonneville_2011_T100.jpg/1280px-Triumph_Bonneville_2011_T100.jpg",
    inscriptos: 56,
    meetingPoint: "Av. del Libertador 1800, San Isidro, Buenos Aires, Argentina",
    marcaExclusiva: "Triumph",
    photos: [
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=800&q=80",
      "https://images.unsplash.com/photo-1563720223809-b2e0af1f6d6b?w=800&q=80",
      "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?w=800&q=80"
    ],
    comments: [
      { autor: "Martín R.", apodo: "El Fierrero", texto: "Una jornada increíble, nos vemos el año que viene!", fecha: "2026-06-15" },
      { autor: "Pablo S.", apodo: "Rueda Libre", texto: "El punto de encuentro estuvo perfecto. Llegamos 40 motos.", fecha: "2026-06-15" },
      { autor: "Laura M.", apodo: "La Patrona", texto: "Primera vez que venía y no fue la última. Comunidad de diez.", fecha: "2026-06-16" }
    ]
  },
  {
    id: 11,
    name: "Café & Motos Mendoza",
    date: "2026-09-05",
    location: "Godoy Cruz, Mendoza",
    zone: "Mendoza",
    organizer: "Mendoza Custom Scene",
    motoType: "Custom",
    description: "Encuentro mensual de la escena custom mendocina. Cada primera sábado del mes en el mismo punto de encuentro. Café de especialidad, cruisers, choppers y motos modificadas.",
    image: "https://images.unsplash.com/photo-1568708167243-438efa1d7697?w=800&q=80",
    inscriptos: 29,
    meetingPoint: "Peatonal Sarmiento 100, Godoy Cruz, Mendoza, Argentina",
    marcaExclusiva: null,
    photos: []
  },
  {
    id: 12,
    name: "Track Day Naked — Autódromo Rosario",
    date: "2026-08-08",
    location: "Autódromo, Rosario",
    zone: "Rosario",
    organizer: "Track Riders Rosario",
    motoType: "Naked",
    description: "Jornada de pista exclusiva para naked bikes. Tres tandas de 20 minutos, cronometraje oficial y instructores disponibles para perfeccionar la técnica. Cupos limitados a 25 motos por tanda.",
    image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80",
    inscriptos: 15,
    meetingPoint: "Circuito Permanente de Rosario, Rosario, Argentina",
    marcaExclusiva: null,
    photos: []
  }
];

/* === DATA ACCESS === */

function fetchEvents() {
  return EVENTS_DATA;
}

/* === SECURITY === */

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/* === UTILITIES === */

function formatDate(dateStr) {
  var months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
  var date = new Date(dateStr + 'T00:00:00');
  return date.getDate() + ' ' + months[date.getMonth()] + ' ' + date.getFullYear();
}

function isEventPast(event) {
  var today = new Date();
  today.setHours(0, 0, 0, 0);
  return new Date(event.date + 'T00:00:00') < today;
}

window.isEventPast = isEventPast;

function buildEventCard(event) {
  var isFinished = isEventPast(event);
  return (
    '<a class="event-card' + (isFinished ? ' event-card--finished' : '') + '" href="event-detail.html?id=' + escapeHtml(String(event.id)) + '">' +
      '<div class="event-card__image-wrap">' +
        '<img src="' + escapeHtml(event.image) + '" alt="' + escapeHtml(event.name) + '" class="event-card__image" loading="lazy">' +
        '<div class="event-card__tags">' +
          '<span class="event-card__tag">' + escapeHtml(event.motoType) + '</span>' +
          (event.marcaExclusiva ? '<span class="event-card__tag event-card__tag--brand">SOLO ' + escapeHtml(event.marcaExclusiva.toUpperCase()) + '</span>' : '') +
          (isFinished ? '<span class="event-card__tag event-card__tag--finished">FINALIZADO</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="event-card__body">' +
        '<div class="event-card__meta">' +
          '<span class="event-card__date">' + escapeHtml(formatDate(event.date)) + '</span>' +
          '<span class="event-card__location">' + escapeHtml(event.location) + '</span>' +
        '</div>' +
        '<h3 class="event-card__title">' + escapeHtml(event.name) + '</h3>' +
        '<p class="event-card__organizer">' + escapeHtml(event.organizer) + '</p>' +
        '<p class="event-card__desc">' + escapeHtml(event.description) + '</p>' +
      '</div>' +
    '</a>'
  );
}
