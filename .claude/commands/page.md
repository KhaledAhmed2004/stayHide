Read `ux/_standards.md` for templates. Read `ux/_index.json` for existing routes.

**STRUCTURE: Shob page `frontend/src/app/` e. Root e KONO code file na.**

## Step 1: Read Before Build
- `ux/[feature]/[screen].md` (if exists)
- `frontend/src/types/index.ts`
- `frontend/src/constants/index.ts`

## Step 2: Build
File locations:
- Dashboard → `frontend/src/app/(dashboard)/[feature]/page.tsx`
- Auth → `frontend/src/app/(auth)/[page]/page.tsx`
- Dynamic → `frontend/src/app/(dashboard)/[feature]/[id]/page.tsx`

## Build Checklist
1. User flow analysis — ki korbe user ei page e?
2. Clear visual hierarchy + primary action
3. All states: loading (skeleton), empty, error, success
4. Responsive (mobile-first)
5. SEO meta tags
6. Accessible: heading structure, landmarks, focus management
7. Performance: lazy load below-fold, code split
8. shadcn/ui components + `cn()` + theme vars
9. `"use client"` only when needed
10. API: `import { api } from "@/services/api"`
11. Toast (Sonner) for feedback
12. Constants — no hardcoded strings
13. Role-based rendering | Client-side validation

## Step 3: Registry Update (MANDATORY)
Build complete hoile `.claude/registry.md` update koro — notun page add koro Pages section e.

Ask the user for page purpose if not provided.
