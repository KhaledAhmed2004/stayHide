Feature er dependencies check koro build korar age.

**STRUCTURE: UX docs → `ux/` (root). Frontend code → `frontend/src/`.**

## Process:
1. Read `ux/_index.json` — shob feature er status
2. Read target feature er `ux/[feature]/_meta.md` — dependencies section
3. Check: shob dependencies ki "done" ba "in_progress"?

## Output:
```
DEPENDENCY CHECK: [feature name]
================================

Required:
  [feature] → [status] → ✅ Ready / ❌ Not ready

Verdict: GO ✅ / BLOCKED ❌
Reason: [ki age build korte hobe]
```

IMPORTANT: Always Banglish e respond koro.
