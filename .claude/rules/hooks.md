---
paths:
  - "frontend/src/hooks/**/*"
---

# Hook Rules

- File naming: `use-[name].ts` (kebab-case)
- Export naming: `use[Name]` (camelCase, `use` prefix mandatory)
- TypeScript strict — return type explicitly define koro
- API calls: `import { api } from "@/services/api"` use koro
- Loading/error state always return koro: `{ data, isLoading, error }`
- Cleanup: useEffect e cleanup function rakhte hobe
- No hardcoded URLs/strings — constants use koro

## File Location
- `frontend/src/hooks/use-[name].ts`
