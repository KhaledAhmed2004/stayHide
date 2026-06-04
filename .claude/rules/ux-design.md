---
paths:
  - "ux/**/*"
---

# UX Design Rules

## MUST Read First
- `ux/_standards.md` — templates ar API format
- `ux/_index.json` — existing features ar status

## Workflow
ANALYZE → QUESTION (prioritized) → WAIT → DESIGN → REVIEW → FINALIZE

- **NEVER assume. ALWAYS question first.**
- Simple feature = 5-8 questions MAX
- Complex feature = 10-15 questions MAX
- Questions e examples/options dao
- Obvious jinish assume koro + bolo: "ami assume korchi [X]"

## File Structure
```
ux/[feature-name]/
├── _meta.md         ← overview + deps + checklist
└── [screen].md      ← full screen doc
```

## Status Update
Feature create/update korle `ux/_index.json` + `ux/[feature]/_meta.md` update koro.
Status: `planned → designed → frontend_wip → review → done`
