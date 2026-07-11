# First steps after cloning

Use this checklist when starting a **new project** from this template.

## 1. Create your repository

**Option A — GitHub Template (recommended)**

1. Open this repo on GitHub
2. Click **Use this template** → **Create a new repository**
3. Clone your new repo:
   ```bash
   git clone git@github.com:<you>/<your-project>.git
   cd <your-project>
   ```

**Option B — Clone directly**

```bash
git clone <this-repo-url> my-new-api
cd my-new-api
rm -rf .git
git init
```

## 2. Rename the project

Search and replace `THE_Backend` with your project name in:

| File | What to update |
|------|----------------|
| `package.json` | `"name"` field |
| `src/config/swagger.config.ts` | API title and description |
| `src/entities/example.entity.ts` | Example seed data (optional) |
| `README.md` | Project title and description |

## 3. Install and configure

```bash
npm install
cp .env.example .env
```

Edit `.env` if needed:

```env
PORT=5000
NODE_ENV=development
CORS_ORIGIN=*
SHUTDOWN_TIMEOUT_MS=10000
```

## 4. Verify it runs

```bash
npm run dev
```

Test endpoints:

| URL | Expected |
|-----|----------|
| `http://localhost:7003/api/health` | `{ success: true, ... }` |
| `http://localhost:7003/api/example` | Example scaffold resource |
| `http://localhost:7003/api-docs` | Swagger UI |

## 5. Set up git hooks

Husky installs automatically on `npm install`. If hooks don't run:

```bash
git init          # if not already a git repo
npm run prepare
```

## 6. Replace or remove the example module

The `example` module demonstrates the full architecture. For a real project:

**Remove example** (start fresh):

- Delete files matching `example` under `entities/`, `dto/`, `mappers/`, `repositories/`, `services/`, `controllers/`, `routes/`
- Remove example bindings from `src/config/inversify.config.ts`
- Remove example symbols from `src/constants/types.ts`
- Remove `EXAMPLE` route from `src/constants/app.constants.ts`
- Unmount `example.routes.ts` from `src/routes/index.ts`

**Or keep it** as a reference while building your first real module.

## 7. Add your first real module

Copy the example module pattern. For a module named `product`:

```
src/entities/product.entity.ts
src/dto/product.dto.ts
src/mappers/product.mapper.ts
src/repositories/interfaces/product-repository.interface.ts
src/repositories/implementations/product-repository.ts
src/services/interfaces/product-service.interface.ts
src/services/implementations/product-service.ts
src/controllers/interfaces/product-controller.interface.ts
src/controllers/implementations/product-controller.ts
src/constants/messages/product.messages.ts
src/routes/product.routes.ts
```

Then wire it up:

1. Add DI symbols in `src/constants/types.ts`
2. Bind in `src/config/inversify.config.ts`
3. Mount routes in `src/routes/index.ts`
4. Add route constant in `src/constants/app.constants.ts`

## 8. Add a database (when ready)

1. Install your DB driver (e.g. `mongoose`, `pg`, `prisma`)
2. Create schemas in `src/models/` — see `src/models/README.md`
3. Replace in-memory `BaseRepository` with a DB-backed implementation
4. Add connection config in `src/config/` and env vars in `.env.example`

## 9. Customize commit rules (optional)

Edit `commitlint.config.js` to match your team's scopes and conventions.

## 10. Push and enable CI

```bash
git add .
git commit -m "chore(config): initialize project from scaffold"
git remote add origin git@github.com:<you>/<your-project>.git
git push -u origin main
```

CI runs automatically via `.github/workflows/ci.yml` on push and pull requests.

## Quick reference

| Task | Command |
|------|---------|
| Dev server | `npm run dev` |
| Type check | `npm run lint` |
| Build | `npm run build` |
| Format code | `npm run format` |
| Fix lint issues | `npm run lint:fix` |
