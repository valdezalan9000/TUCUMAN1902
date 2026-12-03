# Project Rules

## Stack
- Monorepo con pnpm: `apps/api`, `apps/web`, `packages/shared`
- Frontend: React + TypeScript strict + Vite
- Backend: Node.js + Express + TypeScript + MongoDB/Mongoose
- CSS puro (sin Tailwind, sin Bootstrap)
- React Router para navegación
- React Hook Form + Zod para formularios
- Context API para estado global

## Estructura
- Backend: `apps/api/src/{config,errors,models,repositories,services,useCases,controllers,routes,middleware,jobs,types,scripts}`
- Frontend: `apps/web/src/{app,components,pages,context,hooks,services,types,styles,data}`
- Código compartido: `packages/shared/src`
- Registro de avance: `docs/PROGRESS.md`

## Reglas
- No usar librerías de estilos externas
- Validar datos en frontend y backend
- Usar React Hook Form para formularios
- Usar Context para compartir estado
- Componentes funcionales
- No agregar comentarios en el código
- Los mockups del frontend solo se usan en desarrollo, nunca en producción
- No avanzar de etapa sin confirmación

## Continuidad

Al iniciar una sesión nueva, leer `docs/PROGRESS.md` antes de explicar o modificar el proyecto. No pedir al usuario que repita el contexto ya registrado.

Estado: Etapa 2 completada; esperando confirmación para iniciar Etapa 3.
Sesión con historial completo: `ses_ddb33136dffeAPVLcxDBS9tUI3`.
Retomar desde Git Bash: `alm` o `opencode --session ses_ddb33136dffeAPVLcxDBS9tUI3`.
Si el ID no existe, usar `opencode session list` o `opencode --continue`.
