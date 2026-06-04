`.claude/registry.md` ke current codebase er shathe sync koro.

## Process:

### 1. Scan Current State
Ei folders scan koro (Glob use koro, Explore agent NA):
- `frontend/src/components/ui/*.tsx` → shadcn components
- `frontend/src/components/**/*.tsx` (ui/ baad e) → custom components
- `frontend/src/hooks/*.ts` → hooks
- `frontend/src/app/**/*.tsx` → pages
- `frontend/src/types/index.ts` → exported types
- `frontend/src/constants/index.ts` → exported constants

### 2. Compare & Update
- `.claude/registry.md` porho
- Compare: ki notun add hoyeche? Ki delete hoyeche? Ki rename hoyeche?
- Registry update koro — add notun, remove deleted, rename changed

### 3. Report
User ke bolo:
```
REGISTRY SYNC
=============
➕ Added: [list]
➖ Removed: [list]
✏️ Renamed: [list]
✅ No changes (already in sync)
```

## IMPORTANT
- Registry er format EXACTLY same rakhho (tables, sections)
- Component er Purpose column meaningful rakhho
- Shob section update koro: shadcn, layout, dashboard, hooks, pages, types, constants

IMPORTANT: Always Banglish e respond koro.
