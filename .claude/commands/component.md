Read `ux/_standards.md` for this project's API format and UI state standards.

**STRUCTURE: Shob component `frontend/src/components/` e. Root e KONO code file na.**

## Step 1: shadcn Check (MANDATORY)
Component build korar age **ALWAYS** shadcn MCP diye batch check koro:

| Case | Action |
|---|---|
| shadcn e ache + standard use (Button, Card, Dialog, Table, Input, Select, Badge, Avatar, Tooltip, Sheet, Dropdown, etc.) | **Auto-use** — inform: "X, Y, Z shadcn theke nicchi" |
| shadcn e ache but heavy customization lagbe | **Ask:** shadcn vs hybrid (max 2 options) |
| shadcn e NAI | **Auto-proceed** — "shadcn e nai, custom banacchi" |
| Multiple components | **Ekbar e full list** diye batch decision — bar bar ask NA |

- Obvious = auto-decide + inform (user er time nosto koro na)
- Ambiguous = ask (concise — max 2 options)
- User er choice ALWAYS final

## Step 2: Read Before Build
- `ux/[feature]/[screen].md` (if exists)
- `frontend/src/types/index.ts`
- `frontend/src/constants/index.ts`
- `frontend/src/components/ui/` (existing shadcn components)

## Step 3: Build
File locations:
- Shared/reusable → `frontend/src/components/shared/`
- Feature-specific → `frontend/src/components/[feature]/[component].tsx` + `index.ts`
- Hooks → `frontend/src/hooks/use-[name].ts`
- Types → `frontend/src/types/index.ts`
- shadcn add → `cd frontend && npx shadcn@latest add [name]`

## Build Checklist
1. TypeScript types/interfaces for all props
2. All 4 states: default, loading, empty, error
3. Responsive (mobile-first)
4. Accessible: semantic HTML, ARIA, keyboard
5. Hover, focus, active, disabled styles
6. shadcn/ui + `cn()` for conditional classes
7. `"use client"` only when needed
8. Tailwind only — no custom CSS | shadcn theme vars
9. API: `import { api } from "@/services/api"`
10. Toast (Sonner) for success/error
11. Constants — no hardcoded strings
12. Role-based rendering | Client-side validation

## Step 4: Registry Update (MANDATORY)
Build complete hoile `.claude/registry.md` update koro — notun component add koro correct section e.

Ask the user for component name and purpose if not provided.
