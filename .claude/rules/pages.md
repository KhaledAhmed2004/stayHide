---
paths:
  - "frontend/src/app/**/*"
---

# Page Rules

## Before Build
- `ux/[feature]/[screen].md` read koro (if exists)
- `ux/_index.json` e existing routes check koro

## Build Standards
- User flow analysis — ki korbe user ei page e?
- Clear visual hierarchy + primary action
- All states: loading (skeleton), empty, error, success
- Responsive: mobile-first
- SEO meta tags
- Accessible: heading structure, landmarks, focus management
- Performance: lazy load below-fold, code split
- shadcn/ui + `cn()` + theme vars
- `"use client"` ONLY when needed
- API: `import { api } from "@/services/api"`
- Toast (Sonner) for feedback
- Constants — no hardcoded strings

## File Locations
- Dashboard → `frontend/src/app/(dashboard)/[feature]/page.tsx`
- Auth → `frontend/src/app/(auth)/[page]/page.tsx`
- Dynamic → `frontend/src/app/(dashboard)/[feature]/[id]/page.tsx`
