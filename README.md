# backend-top-2026

Backend de práctica con NestJS + Prisma + PostgreSQL: catálogo de productos y autenticación JWT, con capas claras y config validada al arranque.

## Stack

- **NestJS** + TypeScript
- **Prisma 7** (PostgreSQL + driver adapter `pg`)
- **JWT** (`@nestjs/jwt`) + **bcrypt**
- **Validation** — `class-validator` / `class-transformer` + `ValidationPipe` global
- **Config** — `@nestjs/config` + esquema Joi

## Estructura

```text
backend-top-2026/
├── package.json          # scripts del monorepo (dev / check → api)
└── api/                  # aplicación NestJS
    ├── prisma/           # schema + migrations
    ├── prisma.config.ts
    └── src/
        ├── auth/         # register / login + JWT
        ├── users/        # dominio usuarios (service + repository)
        ├── products/     # CRUD productos (controller → service → repository)
        ├── prisma/       # PrismaModule / PrismaService
        ├── config/       # validación de env
        └── main.ts
```

La app vive en `api/`. Desde la raíz del repo podés levantar todo sin entrar a la carpeta.

## Qué hay hoy

| Área | Estado |
|------|--------|
| CRUD productos | Listo (`POST/GET/PATCH/DELETE /products`) |
| Capas | Controller → Service → Repository |
| Users | Modelo + service (registro vía auth) |
| Auth JWT | `POST /register`, `POST /login` → `{ accessToken, user }` |
| Roles | Enum `USER` / `ADMIN` en schema (guards todavía no) |
| Config / env | Validación al boot (`DATABASE_URL`, `JWT_SECRET`, …) |
| Health | `GET /health` |
| Migrations | Prisma migrations versionadas |

Pendiente / en camino (detalle en [`api/BACKEND-ROADMAP.md`](api/BACKEND-ROADMAP.md)):

- Guards JWT + roles sobre products
- Swagger, tests, logging estructurado
- Health con check de DB, Docker Compose, etc.

## Setup

### Requisitos

- Node.js 22+
- PostgreSQL corriendo
- npm

### 1. Instalar dependencias

```bash
cd api && npm install
```

### 2. Variables de entorno

Creá `api/.env` (no se commitea):

```env
NODE_ENV=development
PORT=3002
DATABASE_URL=postgresql://USER:PASSWORD@localhost:5432/DB_NAME
JWT_SECRET=change-me-to-a-long-secret
JWT_EXPIRES_IN=1d
```

`DATABASE_URL` y `JWT_SECRET` (mín. 16 chars) son obligatorios: si faltan, la app no arranca.

### 3. Base de datos

Desde `api/`:

```bash
npx prisma migrate deploy
# o, en desarrollo:
npx prisma migrate dev
```

### 4. Correr

Desde la raíz del repo:

```bash
npm run dev
```

Equivale a `npm run dev` dentro de `api/`. Por defecto escucha en [http://localhost:3002](http://localhost:3002).

## Endpoints

### Health

```http
GET /health
```

### Auth

```http
POST /register
Content-Type: application/json

{ "email": "user@example.com", "password": "secret123" }
```

```http
POST /login
Content-Type: application/json

{ "email": "user@example.com", "password": "secret123" }
```

Respuesta típica:

```json
{
  "accessToken": "<jwt>",
  "user": { "id": "...", "email": "...", "role": "USER", "createdAt": "..." }
}
```

### Products

```http
POST   /products
GET    /products
GET    /products/:id
PATCH  /products/:id
DELETE /products/:id
```

Body de creación:

```json
{ "name": "Teclado", "price": 120.5, "stock": 10 }
```

> Por ahora el CRUD de products **no** exige JWT. El siguiente paso natural es enganchar `JwtAuthGuard` / `RolesGuard`.

## Scripts

**Raíz**

| Script | Qué hace |
|--------|----------|
| `npm run dev` | Nest en watch (`api/`) |
| `npm run check` | `tsc --noEmit` en `api/` |

**Dentro de `api/`**

| Script | Qué hace |
|--------|----------|
| `npm run dev` | `nest start --watch` |
| `npm run build` | build de producción |
| `npm run check` | typecheck |

## Notas de diseño

- DTOs HTTP en controllers; el repository habla con Prisma, no con DTOs de request.
- Passwords hasheados con bcrypt; el JWT no incluye el hash.
- Login falla con el mismo mensaje si el email o la password están mal (no filtrar cuál falló).
- `ValidationPipe` global: `whitelist` + `forbidNonWhitelisted` + `transform`.

## Roadmap

Checklist de “backend serio” (auth guards, Swagger, tests, Docker, etc.):

→ [`api/BACKEND-ROADMAP.md`](api/BACKEND-ROADMAP.md)
