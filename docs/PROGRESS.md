# Registro de avance — ALMARX STORE

## Decisiones aprobadas

- Monorepo pnpm: `apps/api`, `apps/web`, `packages/shared`.
- Frontend con React + TypeScript strict + Vite + CSS puro (sin Bootstrap).
- Identidad visual: celeste (inspirado en Atlético Tucumán), negro y blanco.
- Nombre comercial: ALMARX STORE.
- Correo: Resend (a configurar en Etapa 3/5).
- Administrador inicial: script con variables de entorno (Etapa 2/3), nunca desde registro público.
- API versionada `/api/v1` con aliases temporales (Etapa 2).

## Etapa 0 — Planificación y arquitectura

**Estado: completada.** Plan presentado y aprobado: capas, modelos, relaciones, rutas, dependencias, riesgos y etapas 0-9.

## Etapa 1 — Diseño y frontend

**Estado: completada.**

### Entregado

- Monorepo functional: raíz con scripts `dev`, `dev:api`, `dev:web`, `build`, `typecheck`; API migrada de `src/` a `apps/api/src/` sin cambios de comportamiento.
- `AGENTS.md` actualizado al stack real (TypeScript, MongoDB, monorepo, Context, React Hook Form, CSS puro).
- `packages/shared`: constantes, esquemas Zod y tipos comunes.
- Design system en `apps/web/src/styles`: tokens celeste/negro/blanco, reset, layout responsive, componentes y estilos de página.
- Componentes UI: Button, Badge, Price, Rating, Input, Modal, Skeleton, QuantitySelector, toasts e iconos SVG.
- Componentes de producto: ProductCard, ProductGrid, ProductMedia, CategoryCard, HeroCarousel, panel de filtros y orden.
- Layout: navbar sticky con buscador (React Hook Form + Zod), navegación, carrito/favoritos con contadores, panel móvil y footer.
- Contextos: Settings, Toast, Cart y Favorites con persistencia en `localStorage` solo para esta etapa visual.
- Páginas: inicio, catálogo con filtros/orden, ofertas, categorías, detalle de producto, carrito, favoritos, login visual y 404.
- Mocks de catálogo en `apps/web/src/data`; **bloqueados en producción** mediante `import.meta.env.DEV` (`services/catalog.ts`).

### Verificación realizada

- `pnpm install` correcto (esbuild habilitado en `pnpm-workspace.yaml`).
- `pnpm -r typecheck` correcto en api, web y shared.
- `pnpm -r build` correcto (api `tsc`, shared `tsc --noEmit`, web `tsc` + Vite).
- Smoke test del build: `vite preview` respondió `HTTP 200`.

### Cómo comprobarlo

1. `pnpm dev` y abrir `http://localhost:5173`.
2. Probar búsqueda del navbar, filtros del catálogo, orden, carousel, detalle de producto, agregar al carrito, cambiar cantidades, favoritos y responsive en 375/768/1440 px.
3. `pnpm -r typecheck && pnpm -r build` para validar tipos y compilación.
4. `pnpm --filter @almarx/web preview` (el build de producción muestra el catálogo vacío hasta conectar la API en Etapa 2; es intencional para no publicar datos ficticios).

## Etapa 2 — Consolidación backend y tests

**Estado: completada.**

### Entregado

- `config/env.ts`: validación Zod de `MONGO_URI`, `JWT_KEY`, `PORT`, `APP_URL` y `FRONTEND_URL`; `main.ts` usa `loadEnv()` antes de iniciar.
- Errores centralizados: `AppError`, `toAppError`, `sendError`, `notFoundHandler` y `errorHandler`.
- Capa de repositorios para productos, categorías, usuarios y pedidos; los servicios delegan la persistencia.
- CRUD de productos: listado paginado, detalle, creación, actualización parcial validada y borrado seguro (bloquea productos con stock; recomienda desactivarlos).
- CRUD de categorías: alta sin duplicados, edición y borrado bloqueado cuando tienen productos asociados; validadores completos de creación y actualización.
- Usuarios: registro fuerza rol `CLIENT` e inactivo, login con JWT, perfil, administración de roles/estado y desactivación; `seedUsers.ts` usa `ADMIN_*` por entorno y nunca imprime contraseñas.
- API versionada: `/api/v1` con aliases temporales (`/product`, `/category`, `/user`, `/order`, `/payment`, `/chat`); health independiente de la base de datos; 404 y errores centralizados.
- Validaciones reforzadas en modelos: longitudes, rangos de precio/stock, formato de correo y enums de moneda/rol.
- Tests: 25 en API (configuración, errores, casos de uso e HTTP con Supertest) y 5 en web (filtros del catálogo).

### Verificación realizada

- `pnpm install` correcto tras agregar Vitest, Supertest y Testing Library.
- `pnpm test`: 30 pruebas aprobadas (25 API + 5 web).
- `pnpm -r typecheck` y `pnpm -r build` correctos.
- Smoke manual: `vite dev` respondió `HTTP 200` en `http://localhost:5173`.
- `bcrypt` verificado: `bcrypt.hash` devolvió un hash de 60 caracteres con la configuración actual de `pnpm-workspace.yaml`.

### Errores encontrados y corregidos

- `req.params.id` se tipa como `string | string[]` en Express 5: se normalizó en `controllers/params.ts`.
- El test de error interno esperaba `INTERNAL`; se ajustó al código real `INTERNAL-ERROR`.
- El test de producto usaba `"ARS"` como literal; se cambió a `CURRENCY.ARS`.

### Cómo comprobarlo

1. `pnpm test`.
2. `pnpm -r typecheck && pnpm -r build`.
3. `pnpm dev` y abrir `http://localhost:5173`.
4. Para la API: configurar `.env` con `MONGO_URI`, `JWT_KEY` y las variables `ADMIN_*`; ejecutar `pnpm --filter @almarx/api seed-users` y `pnpm --filter @almarx/api dev`; probar `/api/v1/health`, `/api/v1/product` y `/api/v1/category`.

## Etapa 3 — Autenticación (en curso)

**Estado: parcial.** Registro y login locales funcionales.

### Entregado

- Registro con email normalizado, rol `CLIENT` y cuenta activa (la verificación por correo queda pendiente).
- Login con JWT; `/user/login` y `/user/register` devuelven `{ token, user }`; `/user/me` devuelve el perfil normalizado.
- Validadores de registro y login (email, contraseña y campos obligatorios).
- Backend listo para autenticar con JWT; el frontend todavía no lo consume.
- Frontend: `AuthContext` con persistencia en `localStorage`, `LoginPage` y `RegisterPage` con React Hook Form + Zod, navbar con nombre y cierre de sesión.
- Autenticación local temporal: los usuarios registrados se guardan en `localStorage` (`almarx:auth-users`) con contraseña hasheada y el login valida contra ese almacenamiento.
- Menú de cuenta en el navbar (desktop y móvil) con acceso a Mi perfil, Mis compras, Mis favoritos, Mi carrito, Seguridad y Cerrar sesión.
- Páginas protegidas `/cuenta/perfil`, `/cuenta/compras` y `/cuenta/seguridad`: edición de datos personales, historial vacío con CTA y cambio de contraseña local.
- Tests de casos de uso y rutas de autenticación.

### Pendiente de Etapa 3

- Verificación de correo con Resend y activación por email.
- Recuperación de contraseña y alertas de inicio de sesión.

## Pendiente

- Etapa 3 (resto): verificación de correo con Resend, recuperación de contraseña y alertas de login.
- Etapa 4: carrito/favoritos en MongoDB, checkout, pagos y webhooks.
- Etapa 5: entrega manual y correos.
- Etapa 6: panel administrativo.
- Etapa 7: puntos, reseñas y soporte.
- Etapa 8: internacionalización.
- Etapa 9: pruebas y publicación.
- La API no se inició en esta sesión porque no hay `MONGO_URI` ni `JWT_KEY` configurados; el frontend quedó corriendo en `http://localhost:5173`.

## Continuidad

- Sesión con historial completo: `ses_ddb33136dffeAPVLcxDBS9tUI3`.
- Retomar desde Git Bash: `alm`.
- Alternativas: `opencode --session ses_ddb33136dffeAPVLcxDBS9tUI3` o `opencode --continue`.
- Si el ID no existe: `opencode session list` y `/sessions` dentro del TUI.
- Estado: Etapa 2 completada; Etapa 3 parcial (registro/login locales funcionales).

No se avanza a la siguiente etapa sin confirmación explícita.
