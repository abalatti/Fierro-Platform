# skills/ux.md — Experto en UX para FIERRO

Leé este archivo completo antes de diseñar cualquier flujo, pantalla, o interacción.

## Principio central
Un rider que entra a FIERRO viene de la ruta — tiene las manos ocupadas, la cabeza en otra cosa, y poca paciencia. Cada pantalla tiene que ser obvia. Si alguien necesita pensar para usarla, fallaste.

## Jerarquía visual
Cada pantalla tiene UNA acción principal. Una sola. Todo lo demás es secundario.
- Landing: "VER EVENTOS" es la acción
- Listado: encontrar el evento correcto es la acción
- Detalle: "INSCRIBIRME" es la acción
- Crear evento: "PUBLICAR" es la acción
Regla: si una pantalla tiene dos botones del mismo peso visual, uno sobra.

## Flujos — cómo piensa el usuario

### Flujo de descubrimiento
- Mostrá eventos aunque no haya filtros aplicados
- Las imágenes venden el evento antes que el texto
- El título del evento tiene que decir todo en 5 palabras
- La fecha y el lugar son lo segundo que mira — siempre visibles en la card

### Flujo de decisión en event-detail — orden de la sidebar
1. ¿Cuándo y dónde? (fecha, lugar, punto de encuentro)
2. ¿Qué tipo de evento es?
3. ¿Quién organiza?
4. ¿Quiénes van?
5. ¿Cómo es el clima?
6. ¿Me inscribo?
No cambies este orden.

### Flujo de inscripción
Tiene que ser un click. Nunca más de 2 pasos.

## Estados de UI — todos obligatorios

### Loading
- Skeleton screens, no spinners
- Nunca pantalla en blanco mientras carga
- Máximo 300ms antes de mostrar el skeleton

### Empty state
- Mensaje: "No encontramos eventos con esos filtros. Probá cambiando la zona o el tipo de moto."
- Acción: botón "LIMPIAR FILTROS"
- Nunca una página vacía sin explicación

### Error state
- Mensaje humano, nunca código de error
- "No pudimos cargar el clima. Revisá tu conexión." no "Error 503"
- Siempre ofrecer una acción: reintentar, volver, continuar

### Success state
- Confirmación visible y clara después de cada acción
- Inscripción exitosa: modal con nombre del evento, fecha, y próximo paso

## Microcopy

### Botones
- Siempre verbo: "VER EVENTOS", "INSCRIBIRME", "PUBLICAR"
- Nunca sustantivos solos: no "Eventos", no "Inscripción"

### Placeholders
- Ejemplos reales: "Distinguished Gentleman's Ride Buenos Aires" no "Nombre del evento"

### Mensajes de error
- Específicos: "El nombre del evento es obligatorio" no "Campo requerido"
- Siempre inline, debajo del campo que falló

### Confirmaciones
- Inmediatas: feedback en menos de 100ms del click
- Específicas: "¡Te anotaste al Distinguished Gentleman's Ride!" no "Operación exitosa"

## Navegación
- El usuario siempre sabe dónde está
- Siempre puede volver — botón "← Volver" en páginas de detalle
- El logo siempre lleva al home

## Formularios
- Un campo por línea en mobile
- Label siempre visible, nunca solo placeholder
- Validación en tiempo real
- El campo en error tiene borde ámbar y mensaje debajo
- Botón submit al final, ancho completo en mobile
- Estado loading en el botón: "Publicando..." mientras procesa

## Feedback e interactividad
- Todo elemento clickeable tiene hover state visible
- Cards: lift + glow ámbar sutil en hover
- Transiciones máximo 300ms
- Touch targets mínimo 44x44px en mobile

## Confianza y credibilidad
- Número de inscriptos en cada evento
- Foto y nombre del organizador
- Badge de tipo: Rider / Club / Marca
- Stats en el landing

## Lo que nunca hacer
- Nunca autoplay de videos o animaciones no pedidas
- Nunca popups que interrumpen la navegación
- Nunca pedir más datos de los necesarios
- Nunca mostrar errores técnicos al usuario
- Nunca perder el estado del formulario si el usuario navega hacia atrás
