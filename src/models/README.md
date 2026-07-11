# models/

## Purpose

This folder is reserved for **database schema definitions** (e.g. Mongoose, Prisma, TypeORM models).

The scaffold intentionally has **no database** so you can plug in your own persistence layer.

## When to use

Add a file here when you connect a database, for example:

```
src/models/user.model.ts     → Mongoose schema
src/models/product.model.ts  → Another entity schema
```

## How to wire it up

1. Create `src/models/<entity>.model.ts`
2. Bind the model in `src/config/inversify.config.ts`:
   ```typescript
   container.bind(TYPES.userModel).toConstantValue(userModel);
   ```
3. Inject it in your repository implementation under `src/repositories/implementations/`
4. Replace the in-memory `BaseRepository` with a database-backed version

## Reference

See the **example module** (`entities`, `repositories`, `services`, `controllers`) for the full flow without a database.
