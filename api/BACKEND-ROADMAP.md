# Backend roadmap — NestJS “serio”

Checklist para llevar un CRUD de práctica a un backend presentable.

## Must-have

- [x] **AuthN/AuthZ** — JWT o sessions + roles/permisos (no solo “hay login”)
- [x] **Errores consistentes** — filtro global, códigos claros, sin stack en prod
- [x] **Config** — `@nestjs/config`, validar env al boot (no `as string` a ciegas)
- **Migrations en CI** — `migrate deploy`, no solo `migrate dev`
- [x] **Tests** — e2e de endpoints críticos (auth + products CRUD/authz)
- [x] **Logging** — logger estructurado (request id, user id), no solo `console.log`
- [x]**Health** — `/health` con check de DB (ya hay health; sumarle Prisma)

## Muy recomendable

- [x] **Swagger/OpenAPI** — contratos para frontend/QA
- **Paginación / filtros / orden** en listados
- **DTO ≠ dominio** — y repo sin DTOs HTTP
- [x] **IDs serios** — `cuid` / `uuid` en vez de `Date.now()`
- **Soft delete / auditoría** si el dominio lo pide (`deletedAt`, `createdAt`, `updatedAt`)
- **Rate limiting + helmet/CORS** pensados
- **Dockerfile + compose** (app + postgres)

## Cuando crezca

- Más dominios con **módulos claros** y reglas en services
- **Transacciones** Prisma donde haya operaciones multi-tabla
- Jobs/colas si hay trabajo async
- Observabilidad (métricas/traces) si hay prod real

## Orden práctico

1. ~~Config + env validation~~ ✅
2. ~~Auth + guards en products~~ ✅
3. ~~Swagger~~ ✅
4. ~~Tests e2e del CRUD~~ ✅
5. Timestamps + uuid en el schema ✅
6. Docker compose

Auth + Swagger + tests suelen ser lo que más “presenta” en un portfolio.
