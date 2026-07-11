# common/helpers/

## Purpose

Shared helper utilities used across the application (not tied to a single module).

## Examples of what goes here

| File | Use case |
|------|----------|
| `require-auth.helper.ts` | Extract authenticated user from JWT/session |
| `hash-password.helper.ts` | Password hashing wrapper |
| `pagination.helper.ts` | Parse query params into pagination options |
| `async-handler.helper.ts` | Alternative to middleware async wrapper |

## How to use

1. Create a helper: `src/common/helpers/my-helper.ts`
2. Export from an `index.ts` if you add multiple helpers
3. Import where needed:
   ```typescript
   import { myHelper } from '../common/helpers/my-helper';
   ```

## Note

`asyncHandler` already lives in `src/middlewares/async.middleware.ts`. Move or duplicate here only if you prefer helpers over middlewares.
