# skills/accessibility.md — Accesibilidad para FIERRO

Leé este archivo antes de escribir HTML o CSS.

## Principio central
Accesibilidad es para el rider con el sol en la pantalla, con una mano ocupada, con conexión lenta, o con celular viejo. Construir accesible es construir mejor para todos.

## Contraste de colores — ratios mínimos
- Texto normal: ratio 4.5:1
- Texto grande (18px+): ratio 3:1
Combinaciones aprobadas:
- #E8E0D0 sobre #1C1A17 → 12:1 ✅
- #B8722A sobre #1C1A17 → 4.8:1 ✅
- #9A9590 sobre #1C1A17 → 5.2:1 ✅
- #504840 sobre #1C1A17 → 2.1:1 ❌ solo decorativo

## HTML semántico
- Usar header, nav, main, section, article, footer correctamente
- Cards de eventos: usar article
- Botones que ejecutan acciones: button
- Links que navegan: a href
- Nunca div clickeable

## Atributos ARIA esenciales
- Modales: role="dialog" aria-modal="true" aria-labelledby="id-del-titulo"
- Íconos decorativos: aria-hidden="true"
- Selects de filtro: aria-label="Filtrar por tipo de moto"
- Contador de resultados: aria-live="polite"
- Errores de formulario: role="alert" aria-live="assertive"

## Focus y teclado
Nunca eliminar outline sin reemplazarlo:
:focus-visible {
  outline: 2px solid var(--color-accent);
  outline-offset: 2px;
}

Skip link — primer elemento del body:
<a href="#main-content" class="skip-link">Saltar al contenido</a>
.skip-link { position: absolute; top: -100%; }
.skip-link:focus { top: 0; }

## Imágenes — alt text obligatorio
- Imagen informativa: alt="Concentración Triumph en el Club Náutico de San Isidro"
- Imagen decorativa: alt=""
- Foto de perfil: alt="Foto de perfil de Martín Rodríguez"
- El alt describe lo que hay, no empieza con "imagen de..."

## Formularios accesibles
- Siempre label explícito, nunca solo placeholder
- aria-required="true" en campos obligatorios
- aria-describedby apuntando al mensaje de error
- Fieldset + legend para grupos de radio/checkbox

## Modales accesibles
Cuando abre: foco va al modal, queda atrapado adentro
Se cierra con Escape
Al cerrar: foco vuelve al elemento que lo abrió

## Textos
- Tamaño mínimo cuerpo: 16px
- Line-height mínimo: 1.5
- Ancho máximo de línea: 70 caracteres
- Nunca texto justificado

## Checklist
- [ ] Todas las imágenes tienen alt
- [ ] Todos los inputs tienen label visible
- [ ] Contraste pasa 4.5:1
- [ ] Navegable con Tab
- [ ] Modales con focus trap y Escape
- [ ] Errores específicos en el DOM
- [ ] HTML semántico correcto
