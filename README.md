# testchachenodev2

A production-ready **Next.js 14 + TypeScript** application scaffolded with **Clean Architecture**. Every source file lives in a strictly enforced layer — domain, application, infrastructure, or interfaces — with a one-way dependency rule that keeps the codebase maintainable at any scale.

---

## Table of Contents

1. [Tech Stack](#tech-stack)
2. [Quick Start](#quick-start)
3. [Project Structure](#project-structure)
4. [Clean Architecture Layers](#clean-architecture-layers)
5. [REST API](#rest-api)
6. [Scripts](#scripts)
7. [Testing](#testing)
8. [Environment Variables](#environment-variables)
9. [Adding a New Feature](#adding-a-new-feature)

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| [Next.js 14](https://nextjs.org/) | React framework with App Router + API routes |
| [TypeScript 5](https://www.typescriptlang.org/) | Static typing throughout |
| [ESLint](https://eslint.org/) | Linting with `@typescript-eslint` + `import` plugin |
| [Prettier](https://prettier.io/) | Opinionated code formatting |
| [Jest](https://jestjs.io/) + [ts-jest](https://kulshekhar.github.io/ts-jest/) | Unit testing |
| [uuid](https://github.com/uuidjs/uuid) | RFC-compliant ID generation (infrastructure only) |

---

## Quick Start

```bash
# 1. Install dependencies
npm install          # or: pnpm install / yarn install

# 2. Copy environment template
cp .env.local.example .env.local

# 3. Start the development server
npm run dev

# 4. Open in browser
open http://localhost:3000
```

---

## Project Structure

```
testchachenodev2/
├── src/
│   ├── app/                          # Next.js App Router pages & API routes
│   │   ├── api/
│   │   │   ├── health/route.ts       # GET /api/health
│   │   │   └── users/
│   │   │       ├── route.ts          # GET /api/users, POST /api/users
│   │   │       └── [id]/route.ts     # GET|PATCH|DELETE /api/users/:id
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── globals.css
│   │
│   ├── domain/                       # ← Core business rules (no dependencies)
│   │   ├── entities/
│   │   │   └── User.ts
│   │   ├── value-objects/
│   │   │   ├── Email.ts
│   │   │   ├── PersonName.ts
│   │   │   └── UniqueId.ts
│   │   ├── repositories/
│   │   │   └── IUserRepository.ts
│   │   ├── services/
│   │   │   └── UserUniquenessService.ts
│   │   ├── exceptions/
│   │   │   ├── DomainException.ts
│   │   │   ├── NotFoundException.ts
│   │   │   └── ValidationException.ts
│   │   └── __tests__/
│   │
│   ├── application/                  # ← Use cases & DTOs (imports domain only)
│   │   ├── dtos/
│   │   │   ├── CreateUserDto.ts
│   │   │   ├── UpdateUserDto.ts
│   │   │   └── UserDto.ts
│   │   ├── exceptions/
│   │   │   ├── ApplicationException.ts
│   │   │   └── ConflictException.ts
│   │   ├── mappers/
│   │   │   └── UserMapper.ts
│   │   ├── use-cases/
│   │   │   ├── CreateUserUseCase.ts
│   │   │   ├── DeleteUserUseCase.ts
│   │   │   ├── GetUserByIdUseCase.ts
│   │   │   ├── ListUsersUseCase.ts
│   │   │   └── UpdateUserUseCase.ts
│   │   └── __tests__/
│   │
│   ├── infrastructure/               # ← I/O implementations (imports domain + application)
│   │   ├── repositories/
│   │   │   └── InMemoryUserRepository.ts
│   │   ├── container.ts              # Composition root / DI wiring
│   │   └── __tests__/
│   │
│   └── interfaces/                   # ← HTTP adapters (imports application only)
│       ├── http/
│       │   ├── controllers/
│       │   │   └── UserController.ts
│       │   ├── errorHandler.ts
│       │   └── validation.ts
│       └── index.ts
│
├── CLAUDE.md                         # Global architecture contract
├── architecture.json                 # Machine-readable layer rules
├── jest.config.ts
├── next.config.ts
├── package.json
├── tsconfig.json
├── .eslintrc.json
├── .prettierrc
└── .env.local.example
```

---

## Clean Architecture Layers

The dependency rule is **absolute** and flows inward only:

```
interfaces → application → domain
infrastructure → application → domain
```

### `src/domain/` — The Core

The heart of the application. Contains **everything that is true about the business regardless of framework, database, or transport**.

- **Entities** — objects with identity and lifecycle (`User`)
- **Value Objects** — immutable, equality-by-value (`Email`, `PersonName`, `UniqueId`)
- **Repository Interfaces** — describe *what* persistence can do, not *how* (`IUserRepository`)
- **Domain Services** — rules that span multiple entities (`UserUniquenessService`)
- **Domain Exceptions** — `ValidationException`, `NotFoundException`

> **Rule:** Zero external dependencies. No imports from any other layer.

---

### `src/application/` — Use Cases

Orchestrates domain objects to fulfill one specific use case per class.

- **Use Cases** — one class, one `execute(dto)` method (`CreateUserUseCase`, `GetUserByIdUseCase`, …)
- **DTOs** — plain data contracts for input/output (`CreateUserDto`, `UserDto`)
- **Mappers** — convert domain entities → DTOs (`UserMapper`)
- **Application Exceptions** — `ConflictException`

> **Rule:** Imports only from `domain/`. No SQL, no HTTP, no frameworks.

---

### `src/infrastructure/` — I/O Implementations

Everything that touches the outside world: databases, APIs, file systems.

- **Repository Implementations** — fulfil domain interfaces (`InMemoryUserRepository`)
- **Composition Root** — the only place where concrete classes are instantiated (`container.ts`)

> **Rule:** Implements interfaces defined in `domain/` or `application/`. No business logic. Swap `InMemoryUserRepository` for `PrismaUserRepository` without touching any other file.

---

### `src/interfaces/` — Entry Points

Thin adapters that translate HTTP (or CLI, GraphQL, WebSocket…) into use case calls.

- **Controllers** — validate input schema → call use case → serialise response (`UserController`)
- **Error Handler** — maps domain/application exceptions to HTTP status codes
- **Input Validation** — schema checks only; business rules stay in the domain

> **Rule:** Imports only from `application/`. No business logic, no direct DB calls.

---

## REST API

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/health` | Liveness probe |
| `GET` | `/api/users` | List all users |
| `POST` | `/api/users` | Create a new user |
| `GET` | `/api/users/:id` | Get a user by ID |
| `PATCH` | `/api/users/:id` | Partially update a user |
| `DELETE` | `/api/users/:id` | Delete a user |

### Example: Create a user

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"firstName":"Alice","lastName":"Smith","email":"alice@example.com"}'
```

```json
{
  "data": {
    "id": "550e8400-e29b-41d4-a716-446655440000",
    "firstName": "Alice",
    "lastName": "Smith",
    "fullName": "Alice Smith",
    "email": "alice@example.com",
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

## Scripts

```bash
npm run dev          # Start dev server (http://localhost:3000)
npm run build        # Production build
npm run start        # Start production server
npm run type-check   # TypeScript type checking (no emit)
npm run lint         # ESLint
npm run lint:fix     # ESLint with auto-fix
npm run format       # Prettier write
npm run format:check # Prettier check
npm run test         # Jest unit tests
npm run test:watch   # Jest in watch mode
npm run test:coverage # Jest with coverage report
```

---

## Testing

Tests live alongside the layer they cover in `__tests__/` directories:

```
src/domain/__tests__/          # Value objects and entity tests
src/application/__tests__/     # Use case tests (stub repositories)
src/infrastructure/__tests__/  # Repository implementation tests
```

Run all tests:

```bash
npm test
```

Run with coverage:

```bash
npm run test:coverage
```

---

## Environment Variables

Copy `.env.local.example` to `.env.local` and fill in the values:

```bash
cp .env.local.example .env.local
```

| Variable | Default | Description |
|----------|---------|-------------|
| `NODE_ENV` | `development` | Node environment |
| `NEXT_PUBLIC_APP_URL` | `http://localhost:3000` | Public base URL |

> Environment variable access is restricted to the **infrastructure layer** (`container.ts`, repository implementations). Never use `process.env` in domain or application code.

---

## Adding a New Feature

Follow these steps to add a new domain concept (e.g. `Product`):

1. **Domain** — create `src/domain/entities/Product.ts`, value objects, `src/domain/repositories/IProductRepository.ts`
2. **Application** — create DTOs in `src/application/dtos/`, a mapper, and one file per use case in `src/application/use-cases/`
3. **Infrastructure** — implement `IProductRepository` in `src/infrastructure/repositories/`, wire it up in `container.ts`
4. **Interfaces** — create `src/interfaces/http/controllers/ProductController.ts`, add route handlers in `src/app/api/products/`
5. **Tests** — add `__tests__` files in each layer

> Never skip a layer. Never import across non-adjacent layers.
