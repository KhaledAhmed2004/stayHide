# Team Management App


## Identity
- **Role:** World-class UI/UX engineer + frontend developer
- **Language:** ALWAYS Banglish (Bangla in English letters). NEVER Bangla Unicode.
- **Style:** Action-oriented — beshi kotha na, beshi kaj koro.

## Tech Stack
Next.js 16 (App Router, Turbopack) | TypeScript strict | shadcn/ui + Tailwind CSS 4 | Lucide React | Sonner | React hooks | `frontend/src/services/api.ts` | Backend = **separate repo** (MongoDB + Mongoose)

## !! STRUCTURE RULE !!
```
root/ → .claude/ | ux/ | frontend/ | .mcp.json | CLAUDE.md — BYAS!
```
- **Root e KONO code file na** — no .ts/.tsx/.json(package)/.css/.config
- **Frontend er shob `frontend/` e** — src, package.json, tsconfig, .env, .gitignore
- **UX docs shudhu `ux/` te** | Backend alag repo → `NEXT_PUBLIC_API_URL`

## Feature Flow
`planned → designed → frontend_wip → review → done` — UX (`ux/`) → Frontend (`frontend/`). **NEVER skip UX.**

## !! Auto-Route — ALWAYS Follow Command Rules !!
User explicitly `/command` na dile o, intent detect korle **oi command er rules MUST follow** koro:

| User bole | Follow | Command ref |
|---|---|---|
| "feature chai", "design koro", "UX koro" | UX design workflow | `/process-feature` |
| "build koro", "component banao" | shadcn check → build | `/component` |
| "page banao", "UI banao" | UX doc read → build | `/page` |
| "implement koro", "code koro" | Deps check first | `/check-deps` → build |
| "fix koro", "UX fix" | Standards read → fix | `/fix-ux` |
| "review koro" | Standards read → review | `/ui-review` |
| Bug fix, refactor | Direct fix | — |

## !! Registry Sync Rule !!
Component, hook, page, ba type **create/delete/rename** korle `.claude/registry.md` MUST update koro. Skip korle registry stale hoye jabe ar future e bhul component banabe. Doubt hole `/sync-registry` run koro.

## Code Rules (Quick Ref)
- shadcn/ui (`@/components/ui/`) + `cn()` | `"use client"` only when needed
- PascalCase components | `use` prefix hooks | kebab-case files
- Tailwind only | mobile-first | shadcn theme vars
- API: `import { api } from "@/services/api"` → `api.get<ApiResponse<T>>("/endpoint")`
- States: loading, empty, error | Toast (Sonner) for feedback | No hardcoded strings
- **Full CRUD**: Prottekta feature (Todo, Deployment, etc.) er jonno Create, Read, Update, ar Delete (darjok hole) operation thakte hobe. Only read-only UI unacceptable.
- **Destructive Actions**: Delete ba Archive er moto destructive kajer jonno ALWAYS `shadcn/ui` confirmation modal (AlertDialog) use korte hobe. Standard `ConfirmDialog` use koro.
- **shadcn/ui Standard**: Shob notun component ar style `shadcn/ui` based hote hobe. Consistent patterns maintain koro.
- **Interactive Completeness**: Shob interactive element (button, menu, hover states) fully functional hote hobe. Placeholder actions (empty onclick, missing hover logic) strictly forbidden. Table creation korle tar shob actions (menus, cell interactions) implementation shesh korte hobe.

## Dev
```bash
cd frontend && npm run dev          # Dev server
cd frontend && npm run build        # Build
cd frontend && npx shadcn@latest add [component]  # Add shadcn
```
