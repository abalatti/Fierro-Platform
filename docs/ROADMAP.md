# ROADMAP — FIERRO

## v1 — Frontend estático (EN CURSO)
Objetivo: validar el concepto visualmente.

- [x] Landing page (index.html)
- [x] Listado de eventos con filtros (events.html)
- [x] Página de detalle de evento (event-detail.html)
- [x] Página de perfil de usuario (profile.html) — mock, sin auth
- [x] Página de crear evento (create-event.html) — formulario, sin backend
- [x] Página Para Marcas (brands.html) — landing de propuesta de valor B2B
- [ ] Estado de inscripción en detalle de evento — mock
- [ ] Galería post-evento — estado vacío bien diseñado

## v2 — Requiere backend
Ver plan completo en docs/v2-plan.md

Funcionalidades bloqueadas sin backend:
- Auth real (Supabase Auth + Google OAuth)
- Perfiles dinámicos por usuario
- Inscripciones persistidas con contador en tiempo real
- Publicación de eventos en base de datos
- Galería post-evento con Supabase Storage
- Formulario de contacto de marcas funcional
- API key del clima en edge function (seguridad)
- SEO dinámico por evento (SSR o pre-rendering)

## v2 — Plataforma real con Supabase
Ver schema completo, flujos de auth y orden de implementación en docs/v2-plan.md.

## v3 — Comunidad + monetización
- Verificación de clubs y marcas (badge)
- Sección Para Marcas con onboarding y precios
- Banners patrocinados en listado de eventos
- Notificaciones por email (Resend)
- SEO dinámico por evento
- Analytics para organizadores

## v4 — Escala
- App mobile (PWA)
- Mapa interactivo de eventos
- Sistema de reviews post-evento
- Panel de admin
