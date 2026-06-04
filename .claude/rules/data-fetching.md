---
paths:
  - "frontend/src/hooks/**/*.ts"
  - "frontend/src/services/**/*.ts"
---

# Data Fetching Pattern

API: `import { api } from "@/services/api"` — Methods: `.get<T>()` `.post<T>()` `.patch<T>()` `.delete<T>()`

## Hook: `{ data, isLoading, error, refetch }` return koro
```typescript
const res = await api.get<ApiResponse<Item[]>>("/items");
if (res.success) setData(res.data);
```

## Mutation: Toast + refetch
```typescript
const res = await api.post<ApiResponse<Item>>("/items", formData);
toast.success(res.message || "Created!");
refetch();
// catch: toast.error((err as ApiError).message)
```

## Rules
- NEVER raw `fetch()` — always `api` wrapper
- Hook return: `{ data, isLoading, error }` — always
- Component: 3 states handle koro — loading (Skeleton), error, empty
- Mutations: Toast success + error — always
- Type: `api.get<ApiResponse<T>>()` — never `any`
