# TUCUMAN1902 — ALMARX STORE

Monorepo de la tienda virtual **ALMARX STORE**, con frontend, backend y código compartido.

## Stack

- **Monorepo:** pnpm workspaces
- **Frontend:** React + TypeScript (strict) + Vite + CSS puro + React Router + React Hook Form + Zod. Estado global con Context API.
- **Backend:** Node.js + Express + TypeScript + MongoDB/Mongoose.
- **Compartido:** esquemas Zod, tipos y constantes en `packages/shared`.

## Estructura

```
apps/
  api/        Backend Express + MongoDB
  web/        Frontend React + Vite
packages/
  shared/     Tipos, constantes y esquemas Zod compartidos
docs/         Documentación y registro de avance (PROGRESS.md)
```

## Requisitos

- Node.js 20+
- pnpm 10+
- MongoDB

## Instalación

```bash
pnpm install
```

## Scripts

Desde la raíz del monorepo:

```bash
pnpm dev          # Ejecuta API y web en paralelo
pnpm dev:api      # Solo la API
pnpm dev:web      # Solo el frontend
pnpm build        # Build de todos los paquetes
pnpm typecheck    # Verificación de tipos
pnpm test         # Ejecuta las pruebas
```

## Variables de entorno

Crea un archivo `.env` en la raíz tomando como base `.env.example`:

```
MONGO_URI=
JWT_KEY=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
MP_ACCESS_TOKEN=
MP_WEBHOOK_SECRET=
GROQ_API_KEY=
GROQ_MODEL=openai/gpt-oss-20b
APP_URL=
FRONTEND_URL=http://localhost:5173
PORT=3001
ADMIN_EMAIL=
ADMIN_PASSWORD=
ADMIN_NAME=
ADMIN_LASTNAME=
```

## Estado del proyecto

El avance por etapas se registra en [`docs/PROGRESS.md`](docs/PROGRESS.md).

## Licencia

Privado.
