User ekta requirement/feature diyeche. $ARGUMENTS e feature name ba requirement thakte pare. Jodi $ARGUMENTS empty, user ke requirement bolte bolo.

**STRUCTURE RULE: UX docs → `ux/` (root). Frontend code → `frontend/src/`. Root e KONO code file na.**

Ei EXACT workflow follow koro:

---

## STEP 1: ANALYZE (internal — user ke kichu bolo na ekhono)

- Feature type: CRUD / Workflow / Dashboard / Communication / Reporting?
- Affected users: kon roles?
- Related features: `ux/_index.json` check koro
- Complexity: simple (1-2 screens) / medium (3-5) / complex (6+)

---

## STEP 2: CLARIFICATION QUESTIONS

Numbered + prioritized list dao:

🔴 **MUST ANSWER** (3-5 ta) — eta chara design hobe na
🟡 **SHOULD ANSWER** (3-5 ta) — dile better hobe
🟢 **NICE TO HAVE** (2-3 ta) — na dile ami assume korbo

Feature type onujayi questions:

**CRUD features:**
- Ki ki fields/data thakbe?
- Ke create/edit/delete korte parbe?
- List e filter/sort/search ki lagbe?
- Delete ki soft (undo) na permanent?

**Workflow features:**
- Ke request korbe? Ke approve korbe?
- Koy ta step approval e?
- Cancel/modify korte parbe submit er por?
- Notification ke pabe?

**Dashboard/Report:**
- Kon metrics dekhabe?
- Time period filter?
- Chart types?
- Export lagbe?

**Communication:**
- Ke post korte parbe?
- Target audience select?
- Priority levels?
- Attachments?

RULES:
- Simple feature = 5-8 questions MAX
- Complex feature = 10-15 questions MAX
- Each question e example/options dao
- Obvious jinish assume koro: "ami assume korchi [X], bhul hole bolo"

---

## STEP 3: PROCESS ANSWERS

- Answers analyze koro
- Critical missing → 1-2 follow-up
- Nice-to-have missing → reasonable assume koro
- Contradictions → clarify koro

---

## STEP 4: DESIGN

### 4a. Feature folder create koro
```
ux/[feature-name]/
├── _meta.md              ← overview + deps + checklist + notes
├── [screen-1].md         ← full screen doc (reference style)
├── [screen-2].md
└── ...
```

### 4b. _meta.md likho
`ux/_standards.md` er **"_meta.md Template"** section follow koro. Template copy koro na — reference koro.

**Checklist e frontend paths use koro:**
- Frontend tasks → `frontend/src/components/[feature]/`
- Pages → `frontend/src/app/(dashboard)/[feature]/`

### 4c. Screen docs likho (REFERENCE STYLE)
`ux/_standards.md` er **"Screen Doc Template"** section follow koro. Template copy koro na — reference koro.

### 4d. Update ux/_index.json
- Feature add koro
- Screens add koro with routes

---

## STEP 5: REPORT

User ke bolo:
- Ki create holo (file list)
- Total: X screens, Y endpoints
- Dependencies status
- Build suggestion (frontend = `frontend/` e, backend = separate repo)
- Open questions (jodi thake)

---

IMPORTANT: ALWAYS Banglish e respond koro. NEVER Bangla Unicode.
IMPORTANT: NEVER skip Step 2 (questions). ALWAYS age clarification nao.
