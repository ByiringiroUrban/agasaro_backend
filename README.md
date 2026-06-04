# Scalable TypeScript Backend (Prisma + PostgreSQL + Auth + Swagger)

## Stack
- Node.js + Express + TypeScript
- Prisma ORM + PostgreSQL
- JWT Authentication
- Swagger/OpenAPI Documentation
- Zod validation + centralized error handling

## Project Structure
- `src/config`: environment and Swagger configuration
- `src/db`: Prisma client
- `src/middlewares`: auth, validation, and error middlewares
- `src/modules/auth/controllers`: auth controllers
- `src/modules/auth/services`: auth business logic
- `src/modules/auth/schemas`: auth request validation schemas
- `src/modules/auth/routes`: auth routes
- `src/modules/users`: users CRUD module
- `src/modules/categories`: categories CRUD module
- `src/modules/articles`: articles CRUD module
- `src/modules/comments`: comments CRUD module
- `src/modules/subscribers`: subscribers CRUD module
- `src/routes`: grouped API routes
- `src/utils`: reusable helpers and ApiError

## Setup
1. Install dependencies:
   - `npm install`
2. Configure environment variables:
   - Copy `.env.example` into `.env` and update values.
3. Run Prisma migration:
   - `npm run prisma:migrate -- --name init`
4. Generate Prisma client (if needed):
   - `npm run prisma:generate`
5. Seed test data (categories, users, articles, comments, subscribers):
   - `npm run prisma:seed`
   - Or: `npx prisma db seed`

### Seed credentials (testing)

| Email | Role | Password (default) |
|-------|------|--------------------|
| `admin@agasaro.rw` | SUPER_ADMIN | `AgasaroTest2024!` |
| `emily.davis@agasaro.rw` | AUTHOR | same |
| `john.doe@agasaro.rw` | AUTHOR | same |
| `sarah.mitchell@agasaro.rw` | EDITOR | same |

Override with `SEED_DEFAULT_PASSWORD` in `.env`. Set `SEED_RESET=true` to delete existing articles/comments before re-seeding.

Edit article copy in `prisma/seed-data.ts`.

## Run
- Development: `npm run dev`
- Build: `npm run build`
- Production: `npm start`

## API Endpoints
- `GET /` welcome endpoint
- `GET /api/v1/health` health check
- `POST /api/v1/auth/register` register
- `POST /api/v1/auth/login` login
- `GET /api/v1/auth/me` protected current user profile
- `CRUD /api/v1/users`
- `CRUD /api/v1/categories`
- `CRUD /api/v1/articles`
- `CRUD /api/v1/comments`
- `CRUD /api/v1/subscribers`

## Swagger
- URL: `http://localhost:5000/api-docs`
- All auth endpoints are documented with request schemas and bearer auth.
