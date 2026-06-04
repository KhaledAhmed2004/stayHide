Frontend setup koro `frontend/` folder e. **Root e KONO code file na.**

## Process:

1. Read `.claude/frontend-blueprint.md` — exact template ache okhane
2. Blueprint follow kore step by step setup koro:
   - Step 1: `frontend/` folder e Next.js create
   - Step 2: shadcn/ui init + 16 components install
   - Step 3: Folder structure create
   - Step 4: Template files create (blueprint theke copy kore placeholders replace koro)
   - Step 5: User ke placeholder values jiggesh koro (APP_NAME, MAIN_ROUTE, etc.)
   - Step 6: Build verify

## IMPORTANT RULES:
- **SHOB kichhu `frontend/` folder er bitor.** Root e KONO file na.
- `.gitignore` o `frontend/` er bitor thakbe
- `.env.example` + `.env.local` o `frontend/` er bitor
- package.json, tsconfig, node_modules — shob `frontend/` e
- Blueprint er template EXACTLY follow koro — customize shudhu placeholders

## User ke jiggesh koro:
- App name ki? (sidebar + metadata)
- Main route ki? (root redirect)
- Nav items ki ki lagbe? (sidebar links)
- Backend API URL ki? (env var)

IMPORTANT: Always Banglish e respond koro.
