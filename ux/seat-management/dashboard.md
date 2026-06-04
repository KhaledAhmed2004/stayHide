# Seat Dashboard

- **Route:** /seats
- **Access:** ALL roles can VIEW; only TEAM_LEADER, CO_LEADER can allocate/manage members
- **Layout:** DashboardLayout

---

## Page Layout

```
┌──────────────────────────────────────────────────────────────────┐
│  "Seat Management"       🔍 Search...             [+ Add Member] │
│                                                                  │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│  │  Total: 20   │  │ Occupied: 14 │  │ Available: 6 │           │
│  └──────────────┘  └──────────────┘  └──────────────┘           │
│                                                                  │
│  ═══════════════════ SEAT MAP ═══════════════════════            │
│                                                                  │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐       │
│  │ S-01      🟢   │ │ S-02      ⚪   │ │ S-03      🟢   │       │
│  │   ┌──────┐     │ │                │ │   ┌──────┐     │       │
│  │   │ Photo│     │ │    ┌────┐     │ │   │ Photo│     │       │
│  │   └──────┘     │ │    │ +  │     │ │   └──────┘     │       │
│  │ Rahim Uddin    │ │    └────┘     │ │ Karim Hasan    │       │
│  │ ID: E-001      │ │  Available    │ │ ID: E-002      │       │
│  │ Sr. Developer  │ │               │ │ UI Designer    │       │
│  │ Join: 15 Jan'24│ │  Click to     │ │ Join: 10 Feb'24│       │
│  │                │ │  assign       │ │                │       │
│  │  [✏️] [🗑️] [↩️] │ │               │ │  [✏️] [🗑️] [↩️] │       │
│  └────────────────┘ └────────────────┘ └────────────────┘       │
│                                                                  │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐       │
│  │ S-04      🟢   │ │ S-05      ⚪   │ │ S-06      🟢   │       │
│  │   ┌──────┐     │ │                │ │   ┌──────┐     │       │
│  │   │ Photo│     │ │    ┌────┐     │ │   │ Photo│     │       │
│  │   └──────┘     │ │    │ +  │     │ │   └──────┘     │       │
│  │ Sumi Akter     │ │    └────┘     │ │ Nila Chowdhury │       │
│  │ ID: E-004      │ │  Available    │ │ ID: E-006      │       │
│  │ QA Engineer    │ │               │ │ Project Mgr    │       │
│  │ Join: 05 Mar'24│ │               │ │ Join: 20 Jan'24│       │
│  │                │ │               │ │                │       │
│  │  [✏️] [🗑️] [↩️] │ │               │ │  [✏️] [🗑️] [↩️] │       │
│  └────────────────┘ └────────────────┘ └────────────────┘       │
│                                                                  │
│  ═══════════ UNASSIGNED MEMBERS (3) ════════════════            │
│                                                                  │
│  ┌────────────────┐ ┌────────────────┐ ┌────────────────┐       │
│  │ No Seat   ⚫   │ │ No Seat   ⚫   │ │ No Seat   ⚫   │       │
│  │   ┌──────┐     │ │   ┌──────┐     │ │   ┌──────┐     │       │
│  │   │ Photo│     │ │   │ Photo│     │ │   │ Photo│     │       │
│  │   └──────┘     │ │   └──────┘     │ │   └──────┘     │       │
│  │ Sadia Akter    │ │ Tanvir Rahman  │ │ Nusrat Jahan   │       │
│  │ ID: E-003      │ │ ID: E-008      │ │ ID: E-012      │       │
│  │ QA Lead        │ │ Intern         │ │ HR Officer     │       │
│  │ Join: 01 Mar'24│ │ Join: 15 Mar'26│ │ Join: 10 Jan'25│       │
│  │                │ │                │ │                │       │
│  │    [✏️] [🗑️]    │ │    [✏️] [🗑️]    │ │    [✏️] [🗑️]    │       │
│  └────────────────┘ └────────────────┘ └────────────────┘       │
│                                                                  │
└──────────────────────────────────────────────────────────────────┘
```

**Key design decisions:**
- Seat map = ONLY view. Kono separate member table nai.
- Occupied seat card e shob member info thake + action buttons.
- Unassigned members nicher section e dekhay — same card design but "No Seat" label + no unassign button.
- Search bar upore thake — seat map + unassigned section dui tai filter kore.
- Action buttons (edit, delete, unassign) shudhu TEAM_LEADER / CO_LEADER dekhe.

---

## UX Flow

### Flow 1: Page Load

```
User navigates to /seats
  → Show loading skeleton (card grid placeholders)
  → API call: GET /api/seats?include=member
    → Success (200):
      - Stats bar populate hoy (total, occupied, available)
      - Seat map grid render hoy (occupied cards + empty cards)
      - Unassigned members section render hoy (members without seat)
    → Error (500): Full-page error state with [Retry] button
```

### Flow 2: Search / Filter

```
User search bar e type kore (e.g., "Rahim")
  → 300ms debounce
  → Client-side filter (no API call — data already loaded):
    - Seat cards: match by name, ID, designation → matched cards highlight, unmatched cards dim/fade
    - Unassigned cards: same filter apply
    - Empty seats: always visible (dimmed during search)
  → Clear search (✕ button or empty input):
    - Shob cards normal state e fire ashe
  → No results: "No members found for 'search term'" message below search bar
```

### Flow 3: Occupied Seat Card Click (card body)

```
User occupied seat card er body te click kore (not action buttons)
  → Member Profile Modal open hoy:
    ┌──────────────────────────────────────┐
    │  Member Profile                   ✕  │
    │──────────────────────────────────────│
    │          ┌───────────┐               │
    │          │   Photo   │               │
    │          │  (large)  │               │
    │          └───────────┘               │
    │                                      │
    │   Name: Rahim Uddin                  │
    │   ID: E-001                          │
    │   Email: rahim@company.com           │
    │   Phone: +880-1712-345678            │
    │   Role: Developer                    │
    │   Designation: Sr. Developer         │
    │   Join Date: 15 January 2024         │
    │   Seat: S-01                         │
    │                                      │
    │              [Edit] [Close]           │
    └──────────────────────────────────────┘
  → "Edit" click → Member Form Modal open hoy (edit mode)
    (team_leader/co_leader only — otherwise Edit button hidden)
```

### Flow 4: Unassigned Member Card Click (card body)

```
User unassigned member card er body te click kore
  → Same Member Profile Modal open hoy
    → "Seat" field shows: "Not assigned"
    → Extra suggestion (for team_leader/co_leader):
      "Assign to a seat" link → close modal, highlight empty seats
```

### Flow 5: Empty Seat Click

```
User empty seat card e click kore
  → Role check: TEAM_LEADER / CO_LEADER na hole:
    → Toast: "Only team leader or co-leader can assign seats"
    → Return
  → Seat Assign Modal open hoy:
    ┌──────────────────────────────────────┐
    │  Assign to Seat S-02              ✕  │
    │──────────────────────────────────────│
    │                                      │
    │  🔍 Search member...                │
    │  ┌──────────────────────────────┐   │
    │  │ [img] Sadia Akter — E-003    │   │
    │  │ [img] Tanvir Rahman — E-008  │   │
    │  │ [img] Nusrat Jahan — E-012   │   │
    │  └──────────────────────────────┘   │
    │  (Only unassigned members dekhay)    │
    │                                      │
    │  Selected: Sadia Akter (E-003)      │
    │                                      │
    │           [Cancel] [Assign]          │
    └──────────────────────────────────────┘
  → User member select kore + "Assign" click:
    → API call: POST /api/seats/:seatId/assign { "memberId": "mem_003" }
      → Success (200):
        - Modal close
        - Seat card update hoy — empty theke occupied (member info dekhay)
        - Unassigned section theke oi member remove hoy
        - Stats update (occupied +1, available -1)
        - Toast: "Sadia assigned to S-02"
      → Error (409): Toast: "This member is already assigned to another seat"
      → Error (400): Toast: validation error
```

### Flow 6: Unassign Button (↩️) on Occupied Seat Card

```
User occupied seat card e ↩️ (unassign) button click kore
  → Role check (button hidden for non-leaders, but safety check)
  → Confirmation dialog:
    "Rahim Uddin ke Seat S-01 theke remove korte chan?"
    → [Cancel] [Unassign]
  → "Unassign" click:
    → API call: POST /api/seats/:seatId/unassign
      → Success (200):
        - Seat card update hoy — occupied theke empty
        - Member unassigned section e move hoy
        - Stats update (occupied -1, available +1)
        - Toast: "Rahim unassigned from S-01"
      → Error (400): Toast error
```

### Flow 7: Edit Button (✏️) on Any Card

```
User kono card e ✏️ (edit) button click kore
  → Member Form Modal open hoy (edit mode, pre-filled):
    ┌──────────────────────────────────────┐
    │  Edit Member                      ✕  │
    │──────────────────────────────────────│
    │                                      │
    │  Photo: [Current Photo] [Change]     │
    │                                      │
    │  Name *:      [Rahim Uddin_____]     │
    │  Email *:     [rahim@company.com]    │
    │  Phone *:     [+880-1712-345678]     │
    │  Role *:      [▼ Developer     ]     │
    │  Designation*:[Sr. Developer___]     │
    │  Join Date *: [📅 2024-01-15   ]     │
    │                                      │
    │         [Cancel] [Update Member]     │
    └──────────────────────────────────────┘
  → User changes kore + "Update Member" click:
    → Client-side validation (same as add)
    → API call: PATCH /api/members/:id
      → Success (200): Modal close, card update hoy with new data, toast "Member updated"
      → Error (409): "Email already exists"
      → Error (400): Validation errors show inline
```

### Flow 8: Delete Button (🗑️) on Any Card

```
User kono card e 🗑️ (delete) button click kore
  → Confirmation dialog:
    "Rahim Uddin ke delete korte chan? Ei action undo kora jabe na."
    (If has seat): "Seat S-01 automatically available hobe."
    → [Cancel] [Delete]
  → "Delete" click:
    → API call: DELETE /api/members/:id
      → Success (200):
        - Card remove hoy (with fade-out animation)
        - If had seat: seat card empty hoy, stats update
        - If unassigned: card just removes
        - Toast: "Member deleted"
      → Error (400): Toast error
```

### Flow 9: Add New Member

```
User "+ Add Member" button click kore (header e)
  → Role check: TEAM_LEADER / CO_LEADER na hole button hidden
  → Member Form Modal open hoy (create mode):
    ┌──────────────────────────────────────┐
    │  Add New Member                   ✕  │
    │──────────────────────────────────────│
    │                                      │
    │  Photo:  [Upload Photo]              │
    │                                      │
    │  Name *:      [________________]     │
    │  Email *:     [________________]     │
    │  Phone *:     [________________]     │
    │  Role *:      [▼ Select Role  ]      │
    │  Designation*: [________________]    │
    │  Join Date *:  [📅 Pick date   ]     │
    │                                      │
    │          [Cancel] [Save Member]      │
    └──────────────────────────────────────┘
  → User form fill kore + "Save Member" click:
    → Client-side validation:
      - Name: required, min 2 chars
      - Email: required, valid format
      - Phone: required, valid BD number
      - Role: required
      - Designation: required
      - Join date: required, not future date
      - Photo: optional, max 2MB, JPG/PNG/WEBP
    → API call: POST /api/members (multipart/form-data)
      → Success (201):
        - Modal close
        - New member card appear in "Unassigned Members" section (with slide-in animation)
        - Toast: "Member added successfully"
      → Error (409): "Email already exists" inline error
      → Error (400): Validation errors show inline under each field
```

---

## API Endpoints (This Screen Uses)

### GET /api/seats?include=member

Returns all seats + all unassigned members in one call.

**Response (200):**
```json
{
  "success": true,
  "data": {
    "seats": [
      {
        "id": "seat_01",
        "label": "S-01",
        "row": 1,
        "col": 1,
        "status": "occupied",
        "member": {
          "id": "mem_001",
          "employeeId": "E-001",
          "name": "Rahim Uddin",
          "email": "rahim@company.com",
          "phone": "+880-1712-345678",
          "photo": "/uploads/rahim.jpg",
          "role": "developer",
          "designation": "Sr. Developer",
          "joinDate": "2024-01-15"
        }
      },
      {
        "id": "seat_02",
        "label": "S-02",
        "row": 1,
        "col": 2,
        "status": "available",
        "member": null
      }
    ],
    "unassignedMembers": [
      {
        "id": "mem_003",
        "employeeId": "E-003",
        "name": "Sadia Akter",
        "email": "sadia@company.com",
        "phone": "+880-1712-345679",
        "photo": "/uploads/sadia.jpg",
        "role": "qa_engineer",
        "designation": "QA Lead",
        "joinDate": "2024-03-01"
      }
    ],
    "stats": {
      "totalSeats": 20,
      "occupied": 14,
      "available": 6,
      "totalMembers": 25,
      "unassigned": 3
    }
  }
}
```

---

### POST /api/seats/:seatId/assign

**Request:**
```json
{
  "memberId": "mem_003"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "seat": {
      "id": "seat_02",
      "label": "S-02",
      "status": "occupied",
      "member": {
        "id": "mem_003",
        "name": "Sadia Akter",
        "employeeId": "E-003",
        "photo": "/uploads/sadia.jpg",
        "designation": "QA Lead",
        "joinDate": "2024-03-01"
      }
    }
  },
  "message": "Member assigned to seat successfully"
}
```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 400 | memberId missing | "Member ID is required" |
| 403 | Not team_leader/co_leader | "Only team leader or co-leader can assign seats" |
| 404 | Seat not found | "Seat not found" |
| 404 | Member not found | "Member not found" |
| 409 | Member already has seat | "This member is already assigned to seat S-05" |
| 409 | Seat already occupied | "This seat is already occupied" |

---

### POST /api/seats/:seatId/unassign

**Request:** (no body needed)

**Response (200):**
```json
{
  "success": true,
  "data": {
    "seat": {
      "id": "seat_01",
      "label": "S-01",
      "status": "available",
      "member": null
    }
  },
  "message": "Seat unassigned successfully"
}
```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 403 | Not team_leader/co_leader | "Only team leader or co-leader can unassign seats" |
| 404 | Seat not found | "Seat not found" |
| 400 | Seat already empty | "This seat is not assigned to anyone" |

---

### POST /api/members

**Request (multipart/form-data):**
```json
{
  "name": "Sadia Akter",
  "email": "sadia@company.com",
  "phone": "+880-1712-345679",
  "photo": "(file)",
  "role": "qa_engineer",
  "designation": "QA Lead",
  "joinDate": "2024-03-01"
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "mem_010",
    "employeeId": "E-010",
    "name": "Sadia Akter",
    "email": "sadia@company.com",
    "phone": "+880-1712-345679",
    "photo": "/uploads/sadia.jpg",
    "role": "qa_engineer",
    "designation": "QA Lead",
    "joinDate": "2024-03-01",
    "seat": null
  },
  "message": "Member created successfully"
}
```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 400 | Validation fail | Field-specific errors array |
| 409 | Email duplicate | "A member with this email already exists" |
| 403 | Not team_leader/co_leader | "Only team leader or co-leader can add members" |

---

### GET /api/members/:id

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "mem_001",
    "employeeId": "E-001",
    "name": "Rahim Uddin",
    "email": "rahim@company.com",
    "phone": "+880-1712-345678",
    "photo": "/uploads/rahim.jpg",
    "role": "developer",
    "designation": "Sr. Developer",
    "joinDate": "2024-01-15",
    "seat": {
      "id": "seat_01",
      "label": "S-01"
    }
  }
}
```

---

### PATCH /api/members/:id

**Request (multipart/form-data):** (only changed fields)
```json
{
  "designation": "Lead Developer",
  "phone": "+880-1712-000000"
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { "...updated member object..." },
  "message": "Member updated successfully"
}
```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 400 | Validation fail | Field-specific errors |
| 404 | Member not found | "Member not found" |
| 409 | Email duplicate | "A member with this email already exists" |
| 403 | Not authorized | "Only team leader or co-leader can edit members" |

---

### DELETE /api/members/:id

**Response (200):**
```json
{
  "success": true,
  "message": "Member deleted successfully"
}
```

**Side effects:** If member had assigned seat, seat automatically becomes available.

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 404 | Not found | "Member not found" |
| 403 | Not authorized | "Only team leader or co-leader can delete members" |

---

## UI States

| State | Behavior |
|-------|----------|
| **Loading** | Skeleton grid — seat card shaped placeholders with shimmer effect. Stats bar shimmer. |
| **Empty (no seats + no members)** | Centered empty state: "No seats or members yet." with [+ Add Member] CTA. |
| **Empty (seats but no members)** | Seat map shows all empty seats. No unassigned section. Message: "No members added yet." |
| **Empty (search no results)** | All cards dimmed. Message below search bar: "No members found for '[search term]'" with [Clear search] link. |
| **Error (API fail)** | Full-page error card: "Something went wrong." with [Retry] button. |
| **Modal loading** | Modal content area e centered spinner. |

---

## Edge Cases

| Case | Handling |
|------|---------|
| Member deleted who has seat | Seat auto-unassigned. Seat card becomes empty. Stats update. |
| Assign member already assigned | API returns 409. Toast: "Already assigned to S-05. Unassign first." Should not happen in UI — assign modal only shows unassigned members. |
| Two users assign same seat simultaneously | Second request gets 409. Toast error. Seat map auto-refreshes to show current state. |
| Photo upload too large | Client-side check: max 2MB. Error below field: "Photo must be under 2MB" |
| Photo upload wrong format | Client-side: JPG/PNG/WEBP only. Error: "Only JPG, PNG, or WEBP files allowed" |
| Very long member name | Truncate with ellipsis on card (max ~15 chars). Full name in tooltip on hover + full in modal. |
| No permission user clicks empty seat | Toast: "Only team leader or co-leader can assign seats." No modal opens. |
| No permission user views cards | Action buttons (edit, delete, unassign) completely hidden. Card click → profile modal still works (read-only, no Edit button). |
| Session expired during action | 401 response → redirect to login page. |
| Network error during action | Toast: "Network error. Please check your connection." Previous state preserved. |
| Many seats (30+) | Scrollable seat grid. Consider collapsible rows or "Show more" pattern. |
| 0 unassigned members | "Unassigned Members" section hidden completely. |

---

## Seat Card Component

### 3 Visual Variants

```
OCCUPIED:                     AVAILABLE:                   UNASSIGNED:
┌─────────────────┐          ┌─────────────────┐          ┌─────────────────┐
│ S-01        🟢  │          │ S-02        ⚪  │          │ No Seat    ⚫   │
│                 │          │                 │          │                 │
│    ┌───────┐   │          │                 │          │    ┌───────┐   │
│    │ Photo │   │          │     ┌─────┐    │          │    │ Photo │   │
│    │  48px │   │          │     │  +  │    │          │    │  48px │   │
│    └───────┘   │          │     └─────┘    │          │    └───────┘   │
│                 │          │                 │          │                 │
│  Rahim Uddin   │          │   Available     │          │  Sadia Akter   │
│  ID: E-001     │          │                 │          │  ID: E-003     │
│  Sr. Developer │          │   Click to      │          │  QA Lead       │
│  Join: 15 Jan  │          │   assign        │          │  Join: 01 Mar  │
│                 │          │                 │          │                 │
│  [✏️] [🗑️] [↩️]  │          │                 │          │    [✏️] [🗑️]     │
│                 │          │                 │          │                 │
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓ │          │ ░░░░░░░░░░░░░ │          │ ▒▒▒▒▒▒▒▒▒▒▒▒▒ │
└─────────────────┘          └─────────────────┘          └─────────────────┘
  bg: white                    bg: gray-50                   bg: amber-50
  border-bottom:               border-bottom:                border-bottom:
   emerald-500                  gray-300                      amber-400
  hover: shadow-md             hover: shadow-md              hover: shadow-md
```

### Card Data by Variant

| Field | Occupied | Available | Unassigned |
|-------|----------|-----------|------------|
| Top label | Seat label (S-01) | Seat label (S-02) | "No Seat" |
| Status dot | 🟢 green | ⚪ gray | ⚫ amber |
| Avatar | Member photo / initials | "+" icon (40px circle) | Member photo / initials |
| Name | Member name (truncated) | "Available" | Member name (truncated) |
| Line 2 | Employee ID | — | Employee ID |
| Line 3 | Designation | "Click to assign" | Designation |
| Line 4 | Join date (short format) | — | Join date (short format) |
| Actions | ✏️ Edit, 🗑️ Delete, ↩️ Unassign | — | ✏️ Edit, 🗑️ Delete |
| Bottom bar | emerald-500 | gray-300 | amber-400 |
| Card click | Member Profile Modal | Seat Assign Modal | Member Profile Modal |

### Action Button Behavior

| Button | Icon | Tooltip | Click Action | Visibility |
|--------|------|---------|-------------|------------|
| Edit | ✏️ | "Edit member" | Opens Member Form Modal (edit mode) | TEAM_LEADER, CO_LEADER only |
| Delete | 🗑️ | "Delete member" | Opens Confirm Dialog | TEAM_LEADER, CO_LEADER only |
| Unassign | ↩️ | "Remove from seat" | Opens Confirm Dialog | TEAM_LEADER, CO_LEADER only; occupied cards only |

Action buttons e click hole card body click (profile modal) fire kore na — event propagation stop hoy.

---

## Components Used

- **SeatMap** — Grid container, renders seat cards in rows/columns from API data
- **SeatCard** — Single card component with 3 variants: `occupied` | `available` | `unassigned`
- **UnassignedSection** — Collapsible section below seat map, renders unassigned member cards
- **MemberProfileModal** — Full member details (click card body e open hoy)
- **SeatAssignModal** — Searchable member dropdown for assigning to empty seat
- **MemberFormModal** — Shared add/edit form with photo upload
- **ConfirmDialog** — Reusable for delete + unassign confirmations
- **StatsBar** — Total seats / Occupied / Available counters
- **SearchInput** — Debounced search, filters cards client-side
- **Toast** — Success/error notification popups
- **Skeleton** — Card-shaped loading placeholders

---

## Responsive Behavior

| Breakpoint | Cards per Row | Adjustments |
|------------|---------------|-------------|
| Desktop (>1280px) | 5 per row | Full card with all info visible |
| Large tablet (1024-1280px) | 4 per row | Same card content |
| Tablet (768-1024px) | 3 per row | Slightly smaller cards, same info |
| Mobile (480-768px) | 2 per row | Compact cards — hide join date, shorter name truncation |
| Small mobile (<480px) | 1 per row | Full-width cards, all info visible |

---

## Keyboard & Accessibility

| Action | Key/Behavior |
|--------|-------------|
| Navigate cards | Tab through seat cards sequentially |
| Open card (profile/assign) | Enter / Space on focused card |
| Action buttons | Tab into action area, Enter to trigger |
| Close modal | Escape |
| Search focus | Ctrl+K or / (slash) |
| Screen reader labels | Occupied: "Seat S-01, Rahim Uddin, Sr. Developer" |
| | Available: "Seat S-02, available, click to assign" |
| | Unassigned: "Sadia Akter, QA Lead, no seat assigned" |
| Focus trap | Modals trap focus inside until closed |
| Reduced motion | Animations respect `prefers-reduced-motion` |
