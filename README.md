# THE_Backend

A **repository-based Node.js backend scaffold** — no database included. Clone this, add your persistence layer, and grow from the example module.


## What's included

- **Repository pattern** with `interfaces/` + `implementations/`
- **Inversify** dependency injection
- **Express 5** + TypeScript
- **Zod** validation (env + request schemas)
- **Swagger** API docs at `/api-docs`
- **Helmet**, **CORS**, **compression**, **Winston** logging
- **Rate limiting** via [req-guard-lite](https://www.npmjs.com/package/req-guard-lite) (in-memory, configurable)
- **Husky** + **Commitlint** git hooks

## What's NOT included (by design)

- No MongoDB, SQL, or any database
- No auth/JWT implementation (placeholder messages only)
- No `models/` files — see `src/models/README.md`

## Architecture

```
Request → Routes → Controller → Service → Repository → (your DB later)
                              ↓
                            DTO / Mapper / Entity
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Server health (uptime, timestamp) |
| GET | `/api/example` | Example resource through full layer stack |
| GET | `/api-docs` | Swagger documentation |

## Folder structure

```
src/
├── common/
│   ├── errors/          # HTTP error classes
│   ├── helpers/         # Shared utilities (see README inside)
│   ├── http/            # API response helpers
│   └── types/           # Shared TypeScript types
├── config/              # Env, CORS, Swagger, Inversify DI
├── constants/           # Routes, HTTP status, messages, DI symbols
├── controllers/         # interfaces/ + implementations/
├── dto/                 # Request/response shapes
├── entities/            # Domain entity interfaces
├── mappers/             # Entity ↔ DTO mapping
├── middlewares/         # Async, validation, error, logging
├── models/              # DB schemas placeholder (see README inside)
├── repositories/        # interfaces/ + implementations/
├── routes/
├── services/            # interfaces/ + implementations/
├── utils/               # Logger
└── validators/          # Zod schemas
```

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

**Starting a new project from this template?** See [SCAFFOLD.md](./SCAFFOLD.md) for the full post-clone checklist.

## CI

GitHub Actions runs on every push and pull request to `main`/`master`:

- TypeScript type check
- ESLint
- Prettier check
- Production build

Workflow: [`.github/workflows/ci.yml`](./.github/workflows/ci.yml)

## License

[MIT](./LICENSE)

## Adding a new module

Copy the **example** module as a template:

1. `entities/<name>.entity.ts`
2. `dto/<name>.dto.ts`
3. `mappers/<name>.mapper.ts`
4. `repositories/interfaces/<name>-repository.interface.ts`
5. `repositories/implementations/<name>-repository.ts`
6. `services/interfaces/` + `implementations/`
7. `controllers/interfaces/` + `implementations/`
8. `constants/messages/<name>.messages.ts`
9. `routes/<name>.routes.ts` → mount in `routes/index.ts`
10. Register in `config/inversify.config.ts` + `constants/types.ts`

When you add a database, create schemas in `models/` and replace the in-memory repository.

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Compile to `dist/` |
| `npm start` | Run production build |
| `npm run lint` | TypeScript check |
| `npm run lint:fix` | ESLint auto-fix |
| `npm run format` | Prettier format |
