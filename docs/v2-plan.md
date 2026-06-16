# v2 Plan — Base de datos, Auth y Perfiles

Este documento es la referencia principal para implementar el backend de FIERRO con Supabase. Todas las decisiones de arquitectura están tomadas. Leelo completo antes de escribir una sola línea de código de backend.

---

## Decisiones de arquitectura — resueltas

| # | Pregunta | Decisión |
|---|---|---|
| 1 | ¿Un rider puede ser organizador? | **Sí. No hay rol "organizador".** Cualquier rider puede crear un evento. El creador del evento es su organizador. |
| 2 | ¿Verificación de clubs y marcas? | **Manual por el admin.** En v2 todo arranca con `is_verified = false`. El admin lo activa desde un panel simple. |
| 3 | ¿Username obligatorio? | **No.** Solo nombre, apellido y email son obligatorios. El username es opcional y editable desde el perfil. |
| 4 | ¿Las marcas tienen perfil público? | **Sí.** Logo, descripción, badge "MARCA", eventos patrocinados. Igual que riders y clubs. |
| 5 | ¿Límite de inscriptos por defecto? | **Sin límite.** `max_inscriptos` es nullable. El organizador puede poner un tope al crear el evento. |
| 6 | ¿El organizador puede cancelar inscripciones? | **Sí.** Puede cancelar la inscripción de cualquier rider en su evento. Se registra quién canceló. |
| 7 | ¿Email confirmado para inscribirse? | **No en v2.** El rider puede inscribirse con email sin confirmar. La confirmación de email va en v3 con notificaciones. |
| 8 | ¿Supabase Auth o externo? | **Supabase Auth.** Email/password + Google OAuth. Coherente con el resto de la arquitectura. |

---

## Schema de base de datos

### profiles
Extiende `auth.users` de Supabase. Una fila por cada usuario registrado.

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PRIMARY KEY | FK a `auth.users.id`. Se crea automáticamente con trigger en el registro. |
| username | text UNIQUE | Nullable. Handle público: @fierrero. Si no lo completa, se muestra nombre+apellido. |
| nombre | text NOT NULL | Obligatorio en registro. |
| apellido | text NOT NULL | Obligatorio en registro. |
| apodo | text | Opcional. Onboarding y perfil editable. |
| avatar_url | text | URL en Supabase Storage (bucket: avatars). |
| bio | text | Opcional. Máximo 160 caracteres. |
| localidad | text | Ciudad. |
| provincia | text | Provincia argentina. |
| user_type | enum NOT NULL | `'rider'` / `'brand'` / `'admin'`. No existe 'organizer' — cualquier rider crea eventos. |
| is_verified | boolean DEFAULT false | Solo relevante para brands. El admin lo activa manualmente. |
| instagram_url | text | |
| facebook_url | text | |
| website_url | text | |
| created_at | timestamptz DEFAULT now() | |
| updated_at | timestamptz | Actualizar con trigger `update_updated_at`. |

> **Nota:** No existe tabla `organizer_details`. Al eliminar el rol separado, los datos del organizador son los del propio perfil. Un club o independiente que organiza eventos usa su perfil de rider normalmente.

### rider_details
Datos extra para users con `user_type = 'rider'`. Opcional — se completa en el onboarding.

| Columna | Tipo | Notas |
|---|---|---|
| profile_id | uuid PRIMARY KEY | FK a `profiles.id`. |
| anios_manejando | int | Opcional. |
| km_estimados | text | Rango: `'menos de 10.000'` / `'10.000 a 50.000'` / `'50.000 a 100.000'` / `'más de 100.000'`. |
| estilos | text[] | Array. Valores: `ruta` / `aventura` / `ciudad` / `café racer` / `custom` / `pista`. |

### motorcycles
Un rider puede tener múltiples motos. Sin límite.

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PRIMARY KEY | |
| owner_id | uuid NOT NULL | FK a `profiles.id`. |
| marca | text NOT NULL | |
| modelo | text NOT NULL | |
| anio | int NOT NULL | |
| cilindrada | int | En cc. Opcional. |
| tipo | text | `naked` / `adventure` / `café racer` / `custom` / `scooter` / `sport` / `touring` / `off-road`. |
| apodo | text | Nombre que le puso el rider. Opcional. |
| foto_url | text | Supabase Storage (bucket: moto-photos). |
| es_principal | boolean DEFAULT false | Solo una puede ser principal. Aplicar constraint con trigger o validar en app. |
| created_at | timestamptz DEFAULT now() | |

### brand_details
Solo para users con `user_type = 'brand'`. El perfil público de la marca se arma desde `profiles` + esta tabla.

| Columna | Tipo | Notas |
|---|---|---|
| profile_id | uuid PRIMARY KEY | FK a `profiles.id`. |
| nombre_marca | text NOT NULL | Puede diferir del `profiles.nombre` si lo registró una persona del equipo. |
| categoria | enum NOT NULL | `fabricante` / `accesorios` / `indumentaria` / `lubricantes` / `seguros` / `otro`. |
| plan | enum | `basico` / `pro` / `premium`. Null si no tiene plan activo. |
| plan_vence | date | Fecha de vencimiento. Null si no tiene plan. |
| contacto_nombre | text | Nombre de la persona de contacto comercial (interno, no público). |
| contacto_email | text | Email comercial (interno, no público). |

### events

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PRIMARY KEY | |
| slug | text UNIQUE NOT NULL | URL amigable. Ej: `distinguished-gentlemans-ride-buenos-aires-2025`. |
| organizer_id | uuid NOT NULL | FK a `profiles.id`. Cualquier rider puede crear un evento. |
| title | text NOT NULL | |
| description | text | |
| event_date | date NOT NULL | |
| hora_inicio | time | Opcional. |
| location_name | text NOT NULL | Nombre del lugar. |
| location_address | text | Dirección completa. |
| location_lat | float | Para el mapa. |
| location_lng | float | Para el mapa. |
| meeting_point | text | Punto de encuentro / concentración. |
| zona | text | `AMBA` / `Córdoba` / `Rosario` / `Mendoza` / `Neuquén` / `Salta` / `Otra`. |
| moto_type | text | `Todas` / `Café Racer` / `Adventure` / `Custom` / `Naked` / `Sport`. |
| image_url | text | Supabase Storage (bucket: event-images). |
| max_inscriptos | int | Null = sin límite. El organizador lo define al crear el evento. |
| inscriptos_count | int DEFAULT 0 | Desnormalizado. Mantener con trigger en `enrollments`. |
| status | enum DEFAULT 'draft' | `draft` / `published` / `cancelled` / `finished`. |
| brand_exclusive_id | uuid | FK a `brand_details.profile_id`. Nullable. Evento patrocinado exclusivo. |
| created_at | timestamptz DEFAULT now() | |
| updated_at | timestamptz | |

### enrollments

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PRIMARY KEY | |
| event_id | uuid NOT NULL | FK a `events.id`. |
| user_id | uuid NOT NULL | FK a `profiles.id`. |
| enrolled_at | timestamptz DEFAULT now() | |
| status | enum DEFAULT 'confirmed' | `confirmed` / `cancelled`. |
| cancelled_by | enum | `rider` / `organizer`. Nullable. Se rellena solo si `status = 'cancelled'`. |
| UNIQUE | (event_id, user_id) | Un usuario, una inscripción por evento. |

> **Regla:** El email confirmado NO es requisito para inscribirse (v2). El rider puede inscribirse con email sin verificar.

### event_photos

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PRIMARY KEY | |
| event_id | uuid NOT NULL | FK a `events.id`. |
| uploader_id | uuid NOT NULL | FK a `profiles.id`. |
| url | text NOT NULL | Supabase Storage (bucket: event-photos). |
| caption | text | Opcional. |
| is_official | boolean DEFAULT false | Foto subida por el organizador del evento. |
| is_moderated | boolean DEFAULT false | Aprobada por el organizador. Solo las aprobadas son visibles públicamente. |
| created_at | timestamptz DEFAULT now() | |

---

## Tipos de usuario y permisos

No existe rol "organizador". El organizador de un evento es el rider que lo creó.

| Acción | Visitante | Rider | Marca | Admin |
|---|---|---|---|---|
| Ver listado de eventos | ✅ | ✅ | ✅ | ✅ |
| Ver detalle de evento | ✅ | ✅ | ✅ | ✅ |
| Ver perfiles públicos | ✅ | ✅ | ✅ | ✅ |
| Inscribirse a evento | ❌ | ✅ | ❌ | ✅ |
| Crear evento | ❌ | ✅ | ❌ | ✅ |
| Editar evento propio | ❌ | ✅ (propio) | ❌ | ✅ |
| Cancelar evento propio | ❌ | ✅ (propio) | ❌ | ✅ |
| Ver lista de inscriptos | ❌ | ✅ (propio evento) | ❌ | ✅ |
| Cancelar inscripción de rider | ❌ | ✅ (propio evento) | ❌ | ✅ |
| Subir fotos post-evento | ❌ | ✅ (si inscripto o es org.) | ❌ | ✅ |
| Moderar fotos | ❌ | ✅ (propio evento) | ❌ | ✅ |
| Ver analytics de evento | ❌ | ✅ (propio evento) | ❌ | ✅ |
| Patrocinar evento | ❌ | ❌ | ✅ | ✅ |
| Acceso panel B2B | ❌ | ❌ | ✅ | ✅ |
| Verificar cuentas | ❌ | ❌ | ❌ | ✅ |
| Gestión total | ❌ | ❌ | ❌ | ✅ |

---

## Flujos de autenticación

### Registro con email
1. Usuario completa: nombre, apellido, email, contraseña, tipo de cuenta (rider / brand)
2. Supabase Auth crea el usuario en `auth.users`
3. Trigger `on_auth_user_created` crea la fila en `profiles` con nombre, apellido y user_type
4. Redirigir a `onboarding.html` para completar el perfil

### Login con email
1. Usuario ingresa email + contraseña
2. Supabase Auth valida
3. Redirigir a la página donde estaba, o al home

### Google OAuth
1. Supabase maneja el OAuth
2. Si es cuenta nueva: mostrar selector de tipo → trigger crea profile → onboarding
3. Si es cuenta existente: redirigir a la página anterior

### Onboarding (obligatorio al registrarse por primera vez)
El usuario completa los campos extra de su perfil según el tipo:

**Rider** (campos obligatorios marcados con *):
- Foto de perfil (opcional)
- Apodo o nickname (opcional)
- Ciudad y provincia (opcional)
- Bio corta — máximo 160 caracteres (opcional)
- Primera moto: marca*, modelo*, año* — puede agregar más desde el perfil

**Marca** (campos obligatorios marcados con *):
- Logo (opcional)
- Nombre de la marca*
- Categoría*
- Website (opcional)
- Nombre y email del contacto comercial (opcional, para uso interno)

### Reset de contraseña
1. Usuario ingresa email → Supabase envía magic link
2. Usuario hace click en el link → puede ingresar nueva contraseña
3. Redirigir al home

---

## Trigger necesario: on_auth_user_created

```sql
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, nombre, apellido, user_type)
  values (
    new.id,
    new.raw_user_meta_data->>'nombre',
    new.raw_user_meta_data->>'apellido',
    (new.raw_user_meta_data->>'user_type')::user_type_enum
  );
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
```

Los campos `nombre`, `apellido` y `user_type` se pasan en `options.data` al llamar a `supabase.auth.signUp()`.

---

## Trigger necesario: inscriptos_count

```sql
create or replace function public.update_inscriptos_count()
returns trigger as $$
begin
  if TG_OP = 'INSERT' and NEW.status = 'confirmed' then
    update events set inscriptos_count = inscriptos_count + 1 where id = NEW.event_id;
  elsif TG_OP = 'UPDATE' then
    if OLD.status = 'confirmed' and NEW.status = 'cancelled' then
      update events set inscriptos_count = inscriptos_count - 1 where id = NEW.event_id;
    elsif OLD.status = 'cancelled' and NEW.status = 'confirmed' then
      update events set inscriptos_count = inscriptos_count + 1 where id = NEW.event_id;
    end if;
  elsif TG_OP = 'DELETE' and OLD.status = 'confirmed' then
    update events set inscriptos_count = inscriptos_count - 1 where id = OLD.event_id;
  end if;
  return NEW;
end;
$$ language plpgsql security definer;

create trigger on_enrollment_change
  after insert or update or delete on enrollments
  for each row execute procedure public.update_inscriptos_count();
```

---

## Row Level Security (RLS)

Activar RLS en todas las tablas. Políticas principales:

```
profiles
  SELECT: para todos (anónimos y autenticados)
  INSERT: solo el trigger handle_new_user (security definer)
  UPDATE: solo auth.uid() = id

motorcycles
  SELECT: para todos
  INSERT / UPDATE / DELETE: solo auth.uid() = owner_id

rider_details
  SELECT: para todos
  INSERT / UPDATE: solo auth.uid() = profile_id

brand_details
  SELECT: campos públicos para todos / campos internos (contacto_nombre, contacto_email) solo para auth.uid() = profile_id o admin
  INSERT / UPDATE: solo auth.uid() = profile_id

events
  SELECT: status = 'published' para anónimos / todos los propios para el organizer
  INSERT: solo user_type = 'rider' o 'admin'
  UPDATE / DELETE: solo auth.uid() = organizer_id o admin

enrollments
  SELECT: auth.uid() = user_id OR auth.uid() = (select organizer_id from events where id = event_id)
  INSERT: user_type = 'rider' (email confirmado no requerido en v2)
  UPDATE: auth.uid() = user_id OR auth.uid() = (select organizer_id from events where id = event_id)

event_photos
  SELECT: is_moderated = true para anónimos / todas las propias para el uploader / todas del evento para el organizer
  INSERT: auth.uid() en enrollments del evento, o auth.uid() = organizer_id
  DELETE: auth.uid() = uploader_id OR auth.uid() = organizer_id del evento
```

---

## Supabase Storage

| Bucket | Acceso | Uso |
|---|---|---|
| `avatars` | Público | Fotos de perfil de riders y marcas |
| `event-images` | Público | Foto principal de cada evento |
| `event-photos` | Público | Fotos post-evento subidas por riders |
| `moto-photos` | Público | Fotos de motos en el garage |

Políticas de Storage: solo el owner del recurso puede subir y borrar. Lectura pública en todos.

---

## Orden de implementación — Sprint por Sprint

### Sprint 1 — Auth y profiles (empezar acá)
1. Crear proyecto en Supabase
2. Crear enum `user_type_enum` con valores `rider`, `brand`, `admin`
3. Crear tabla `profiles` con todas las columnas
4. Crear trigger `on_auth_user_created`
5. Activar RLS en `profiles`
6. Configurar Google OAuth en Supabase Dashboard
7. Instalar `@supabase/supabase-js` en el proyecto
8. Conectar botón "Ingresar" → modal → `supabase.auth.signUp()` y `signInWithPassword()`
9. Verificar que al registrarse se crea la fila en `profiles`

### Sprint 2 — Onboarding y perfiles
1. Crear tabla `rider_details`
2. Crear tabla `brand_details`
3. Crear tabla `motorcycles`
4. Activar RLS en las tres tablas
5. Conectar `onboarding.html` para guardar datos reales en Supabase
6. Hacer `profile.html` dinámico: leer `?id=username` y hacer SELECT a profiles + rider_details + motorcycles
7. Editar perfil propio (verificando que `auth.uid() = profile.id`)

### Sprint 3 — Eventos reales
1. Crear enum `event_status_enum`
2. Crear tabla `events`
3. Activar RLS
4. Crear trigger `update_updated_at`
5. Conectar `create-event.html` para hacer INSERT real
6. Hacer `events.html` dinámico: fetchEvents() llama a Supabase en lugar del array mock
7. Hacer `event-detail.html` dinámico: leer por slug o id desde Supabase

### Sprint 4 — Inscripciones
1. Crear tabla `enrollments`
2. Crear trigger `on_enrollment_change` para mantener `inscriptos_count`
3. Activar RLS
4. Conectar botón "INSCRIBIRME" → INSERT en enrollments
5. Activar Supabase Realtime en `events.inscriptos_count`
6. Panel del organizador: SELECT inscriptos de su evento + botón cancelar inscripción

### Sprint 5 — Galería y fotos
1. Crear tabla `event_photos`
2. Configurar los 4 Storage buckets con sus políticas
3. Subida de foto de perfil en onboarding y editar perfil
4. Subida de imagen principal al crear evento
5. Subida de fotos post-evento por riders inscriptos
6. Moderación: el organizador aprueba/rechaza cada foto

### Sprint 6 — Marcas
1. Panel de admin simple: lista de marcas pendientes de verificar, toggle `is_verified`
2. Perfil público de marca (usa profile.html con lógica por user_type)
3. Sistema de planes (manual por ahora: el admin asigna plan y fecha de vencimiento)
4. Patrocinio de eventos: el organizador puede marcar un evento como patrocinado por una marca
