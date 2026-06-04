$ARGUMENTS e feature name thakbe (e.g., "members", "projects"). Jodi empty, user ke jiggesh koro.

**STRUCTURE: shob kichhu `frontend/src/` e. Root e KONO code file na.**

## IMPORTANT: Read First
1. `.claude/registry.md` — ki ki component/type already ache
2. `ux/[feature]/` — UX design docs (if exists)
3. `frontend/src/types/index.ts` — existing types
4. `frontend/src/constants/index.ts` — existing constants

## Step 1: Types
`frontend/src/types/index.ts` e add koro:
- Main entity interface (e.g., `Member`)
- Create/Update input types (e.g., `CreateMemberInput`)
- Stats type if needed (e.g., `MemberStats`)
- Status/enum types (e.g., `MemberRole`)

## Step 2: Constants
`frontend/src/constants/index.ts` e add koro:
- Status/role arrays with `{ value, label, color }`
- Validation constants (max lengths, accepted types)
- Page sizes

## Step 3: Hook
`frontend/src/hooks/use-[feature].ts` create koro:
- `use[Feature]()` — fetch list + CRUD operations
- Returns: `{ data, isLoading, error, create, update, remove, refetch }`
- Pattern: `rules/data-fetching.md` follow koro

## Step 4: Components
`frontend/src/components/[feature]/` e create koro:

| File | Component | Purpose |
|---|---|---|
| `[feature]-table.tsx` | `[Feature]Table` | List view with columns, sort, filter |
| `[feature]-form.tsx` | `[Feature]Form` | Create + Edit form (same component) |
| `[feature]-actions.tsx` | `[Feature]Actions` | Row actions (edit, delete, view) |
| `[feature]-filters.tsx` | `[Feature]Filters` | Search + filter controls |
| `index.ts` | — | Barrel exports |

Pattern: `rules/form-patterns.md` follow koro

## Step 5: Page
`frontend/src/app/(dashboard)/[feature]/page.tsx` create koro:
- Header: title + description + "Add" button
- Filter bar
- Table/List
- Add/Edit Dialog
- Delete AlertDialog
- All states: loading (skeleton), empty, error

## Step 6: Verify
- TypeScript check: `cd frontend && npx tsc --noEmit`
- Created files list report koro
- `.claude/registry.md` UPDATE koro notun components diye

IMPORTANT: Always Banglish e respond koro.
