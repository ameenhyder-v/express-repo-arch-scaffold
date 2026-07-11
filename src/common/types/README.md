# common/types/

## Purpose

Shared TypeScript types used across multiple layers (not tied to a single module).

## What's here

| File | Use case |
|------|----------|
| `pagination.types.ts` | `PaginationOptions` and `PaginatedResult<T>` for list endpoints |

## How to use

Import from the barrel export:

```typescript
import { PaginationOptions, PaginatedResult } from '../common/types';
```

Use in repository/service interfaces when you add paginated `findAll` methods.

## Adding new types

1. Create `src/common/types/<name>.types.ts`
2. Export from `src/common/types/index.ts`
