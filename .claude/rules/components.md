---
paths:
  - "frontend/src/components/**/*"
---

# Component Rules

## shadcn-First (MANDATORY)
Build korar age shadcn MCP diye check koro:
- Ache + standard use → auto-use, inform user
- Ache + heavy custom → ask (max 2 options)
- Nai → auto-proceed custom
- Multiple → ekbar e batch check

## Build Standards
- shadcn/ui (`@/components/ui/`) + `cn()` for conditional classes
- `"use client"` ONLY when hooks/events use koro
- PascalCase naming | kebab-case files
- TypeScript strict — all props typed
- 4 states: default, loading, empty, error
- Accessible: semantic HTML, ARIA, keyboard nav
- Responsive: mobile-first
- Tailwind only — no custom CSS | shadcn theme vars
- Toast (Sonner) for success/error feedback
- Constants — no hardcoded strings

## File Locations
- Shared → `frontend/src/components/shared/`
- Feature → `frontend/src/components/[feature]/[component].tsx` + `index.ts`
- shadcn add → `cd frontend && npx shadcn@latest add [name]`
