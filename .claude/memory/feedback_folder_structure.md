---
name: Folder Structure Rule
description: ABSOLUTE rule - root e shudhu .claude/, ux/, frontend/, CLAUDE.md thakbe. Code files NEVER at root. Frontend er shob kichhu frontend/ er bitor.
type: feedback
---

Root e KONO code file rakhba na. Shob code `frontend/` er bitor.

**Why:** User explicitly wants clean separation — `.claude/` (config), `ux/` (design), `frontend/` (code) alada alada. Root e code files mixed thakle structure messy hoy.

**How to apply:**
- Frontend setup korte bolle → `frontend/` folder e koro
- Component/page create korte bolle → `frontend/src/` e koro
- package.json, tsconfig, .env, node_modules — shob `frontend/` e
- Root e thake SHUDHU: `.claude/`, `ux/`, `frontend/`, `CLAUDE.md`
- `.gitignore` o `frontend/` er bitor
- Jodi future e backend add hoy → `backend/` alada folder e, root e na
- NEVER root e `.ts`, `.tsx`, `.json` (package), `.css`, `.config` files create koro
