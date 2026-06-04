---
paths:
  - "frontend/src/components/**/*.tsx"
  - "frontend/src/app/**/*.tsx"
---

# Import Rules

## IMPORTANT: Notun component/hook banar age `.claude/registry.md` check koro.

## Paths
- shadcn: `@/components/ui/[name]`
- API: `@/services/api`
- Types: `@/types` (use `import type`)
- Constants: `@/constants`
- Icons: `lucide-react` ONLY
- Utils: `@/lib/utils` (`cn()`)
- `@/` alias ALWAYS — relative paths na
