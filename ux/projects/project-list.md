# Project List

- **Route:** /projects
- **Access:** ALL roles can VIEW; only TEAM_LEADER, CO_LEADER can create/edit/delete
- **Layout:** DashboardLayout

---

## Page Layout

```
┌──────────────────────────────────────────────────────────────────────────┐
│  "All Projects"                                       [+ New Project]    │
│                                                                          │
│  ┌───────────────┐  ┌───────────────┐  ┌───────────────┐                │
│  │  📁 Total: 25  │  │  🟢 Active: 12 │  │  ✅ Cycles: 8  │                │
│  └───────────────┘  └───────────────┘  └───────────────┘                │
│                                                                          │
│  🔍 Search projects...                                                   │
│  Filters: [All Status ▼] [All Priority ▼] [All Phase ▼] [Delivery ▼]   │
│  Sort: [Newest ▼]                                                        │
│                                                                          │
│  ┌────────────────────────────────┐ ┌────────────────────────────────┐   │
│  │ 🟢Active 🔴High 🟩On Track  ⋮ │ │ 🟡OnHold 🟠Med  🟧At Risk   ⋮ │   │
│  │                                │ │                                │   │
│  │ Website Redesign               │ │ Mobile App v2                  │   │
│  │ Client: ABC Corp               │ │ Client: XYZ Ltd                │   │
│  │ 📋 FO-12345                    │ │ 📋 FO-12389                    │   │
│  │                                │ │                                │   │
│  │ Phase: Frontend                │ │ Phase: Design                  │   │
│  │ ████████████░░░░░░ 65%         │ │ ████░░░░░░░░░░░░ 30%          │   │
│  │                                │ │                                │   │
│  │ 💰 ৳150,000    📅 Jan–Jun '24  │ │ 💰 ৳80,000     📅 Feb–May '24 │   │
│  │ 👥 [av][av][av] +2            │ │ 👥 [av][av]                    │   │
│  │                                │ │                                │   │
│  │ ⏭ Next: Backend Development   │ │ ⏭ Next: Frontend Setup        │   │
│  │   🟢 Apr 15 → May 30          │ │   🔴 Mar 10 → Apr 20          │   │
│  └────────────────────────────────┘ └────────────────────────────────┘   │
│                                                                          │
│  ┌────────────────────────────────┐ ┌────────────────────────────────┐   │
│  │ ⚪Draft  🟢Low  ⬜Not Started ⋮│ │ 🔵Done  🔴High 🟦Delivered  ⋮ │   │
│  │                                │ │                                │   │
│  │ Internal Tool                  │ │ Landing Page                   │   │
│  │ Client: In-house               │ │ Client: DEF Inc                │   │
│  │ 📋 FO-12401                    │ │ 📋 FO-12100                    │   │
│  │ ...                            │ │ ...                            │   │
│  └────────────────────────────────┘ └────────────────────────────────┘   │
│                                                                          │
│  ── Load More ── (or pagination: < 1 2 3 >)                             │
└──────────────────────────────────────────────────────────────────────────┘
```

**Stats bar explained:**
- **Total** — Shob projects (archived bade)
- **Active** — Currently active projects
- **Cycles** — Completed/delivered project count (full cycles done)

---

## UX Flow

### Flow 1: Page Load

```
User navigates to /projects
  → Show skeleton (stats bar shimmer + card grid placeholders)
  → API call: GET /api/projects?page=1&limit=12&status=!archived
    → Success (200):
      - Stats bar populate hoy (total, active, cycles counts)
      - Project cards render in grid
    → Error (500): Full-page error state with [Retry] button
```

### Flow 2: Search

```
User search bar e type kore (e.g., "Website")
  → 300ms debounce
  → API call: GET /api/projects?search=Website&page=1&limit=12
    → Success (200): Grid filtered results dekhay
    → Empty: Empty state — "No projects found for 'Website'" with [Clear search]
```

### Flow 3: Filter / Sort

```
User filter dropdown select kore (e.g., Status: Active)
  → API call: GET /api/projects?status=active&page=1&limit=12
    → Success: Grid updates with filtered results
    → Empty: "No active projects found"

Sort options:
  - Newest first (default)
  - Oldest first
  - Priority (High → Low)
  - Name (A → Z)
  - Progress (High → Low)
  - Delivery date (soonest first)

Delivery status filter options:
  - On Track / At Risk / Delayed / Delivered / Not Started

Multiple filters combine: ?status=active&priority=high&phase=frontend&delivery=at_risk
```

### Flow 4: Project Card Click

```
User project card e click kore
  → Navigate to /projects/:id
  → Project Details page load hoy
```

### Flow 5: Create New Project

```
User "+ New Project" button click kore
  → Role check: TEAM_LEADER / CO_LEADER na hole button hidden
  → Project Form Modal open hoy (create mode):
    ┌──────────────────────────────────────────────┐
    │  New Project                              ✕  │
    │──────────────────────────────────────────────│
    │                                              │
    │  ── Basic Info ──                            │
    │  Project Name *:   [____________________]    │
    │  Client Name *:    [____________________]    │
    │  Fiverr Order ID:  [FO-________________]     │
    │  Description:      [____________________]    │
    │                    [____________________]    │
    │                                              │
    │  ── Project Settings ──                      │
    │  Budget *:         [৳ __________________]    │
    │  Priority *:       [▼ Select Priority   ]    │
    │  Status:           [▼ Draft (default)   ]    │
    │  Phase:            [▼ Planning (default)]    │
    │                                              │
    │  ── Timeline ──                              │
    │  Start Date *:     [📅 Pick date        ]    │
    │  End Date *:       [📅 Pick date        ]    │
    │                                              │
    │  ── Next Milestone (optional) ──             │
    │  Milestone Name:   [____________________]    │
    │  Milestone Start:  [📅 Pick date        ]    │
    │  Delivery Date:    [📅 Pick date        ]    │
    │                                              │
    │            [Cancel] [Create Project]         │
    └──────────────────────────────────────────────┘
  → User form fill kore + "Create Project" click:
    → Client-side validation:
      - Project name: required, min 3 chars, max 100
      - Client name: required
      - Fiverr Order ID: optional, format FO-XXXXX
      - Budget: required, positive number
      - Priority: required (Low / Medium / High / Urgent)
      - Start date: required
      - End date: required, must be after start date
      - Description: optional, max 500 chars
      - Milestone name: optional, but if filled then dates required
      - Milestone start: required if milestone name given
      - Delivery date: required if milestone name given, must be after milestone start
    → API call: POST /api/projects
      → Success (201):
        - Modal close
        - New card appear at top of grid (slide-in animation)
        - Toast: "Project created successfully"
      → Error (409): "Project with this name already exists"
      → Error (400): Validation errors inline
```

### Flow 6: Quick Actions — 3-Dot Menu (⋮)

```
3-dot menu ALWAYS visible on card (top-right corner, team_leader/co_leader only)
  → Click menu:
    ┌──────────────┐
    │ ✏️ Edit       │
    │ 📋 Archive    │
    └──────────────┘
  → "Edit" → Project Form Modal (edit mode, pre-filled with all fields including Fiverr ID + milestone)
  → "Archive" → Confirm Dialog → soft delete

Note: 3-dot click e event propagation stop hoy — card navigation trigger hoy na.
```

---

## Project Card Component

### Visual Design

```
┌──────────────────────────────────────────┐
│ 🟢 Active  🔴 High  🟩 On Track      ⋮  │ ← Status + Priority + Delivery + 3-dot
│                                          │
│ Website Redesign                         │ ← Project name (bold, 16px)
│ Client: ABC Corp                         │ ← Client name (muted, 14px)
│ 📋 FO-12345                              │ ← Fiverr Order ID (mono, 12px, muted)
│                                          │
│ Phase: Frontend                          │ ← Current phase chip
│ ████████████░░░░░░░ 65%                  │ ← Progress bar + percentage
│                                          │
│ 💰 ৳150,000           📅 Jan–Jun '24     │ ← Budget + date range
│ 👥 [img][img][img] +2                   │ ← Team avatars (max 3 + overflow)
│                                          │
│ ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄ │ ← Subtle divider
│ ⏭ Next: Backend Development             │ ← Next milestone name
│   🟢 Apr 15 → May 30                    │ ← Milestone start → delivery date
└──────────────────────────────────────────┘
  bg: white
  border-radius: 12px
  border-left: 4px solid [delivery status color]
  shadow: sm → md on hover
  cursor: pointer
  transition: shadow 200ms, transform 200ms
  hover: slight lift (translateY -2px)
```

### Card Data Fields

| Field | Display | Position |
|-------|---------|----------|
| Status badge | Colored chip (Active/Draft/etc) | Top-left row |
| Priority badge | Colored chip (High/Low/etc) | Top-left row |
| Delivery badge | Colored chip (On Track/At Risk/etc) | Top-left row |
| 3-dot menu (⋮) | Always visible for leaders | Top-right |
| Project name | Bold, 16px, line-clamp: 2 | Main area |
| Client name | Muted, 14px | Below name |
| Fiverr Order ID | Monospace, 12px, muted | Below client |
| Phase chip | Current phase label | Mid area |
| Progress bar | Colored bar + percentage | Below phase |
| Budget | ৳ formatted number | Bottom-left |
| Date range | Start — End (short format) | Bottom-right |
| Team avatars | Max 3 photos + overflow count | Below budget |
| Next milestone | Name + start → delivery date | Footer section |

### Status Badge Colors

| Status | Color | Badge Style |
|--------|-------|-------------|
| Draft | gray-500 | bg-gray-100 text-gray-600 |
| Active | emerald-500 | bg-emerald-100 text-emerald-700 |
| On Hold | amber-500 | bg-amber-100 text-amber-700 |
| Completed | blue-500 | bg-blue-100 text-blue-700 |
| Archived | slate-400 | bg-slate-100 text-slate-500 |

### Priority Badge Colors

| Priority | Color | Badge Style |
|----------|-------|-------------|
| Low | green-500 | bg-green-100 text-green-700 |
| Medium | orange-500 | bg-orange-100 text-orange-700 |
| High | red-500 | bg-red-100 text-red-700 |
| Urgent | purple-600 | bg-purple-100 text-purple-700, pulse animation |

### Delivery Status Badge Colors

| Delivery Status | Color | Badge Style | Border-left Color |
|----------------|-------|-------------|-------------------|
| Not Started | gray-400 | bg-gray-100 text-gray-500 | gray-300 |
| On Track | emerald-500 | bg-emerald-50 text-emerald-700 | emerald-500 |
| At Risk | amber-500 | bg-amber-50 text-amber-700 | amber-500 |
| Delayed | red-500 | bg-red-50 text-red-700 | red-500 |
| Delivered | blue-600 | bg-blue-50 text-blue-700 | blue-500 |

**Auto-calculated delivery status logic:**
- **Not Started** — project status = draft, no milestone set
- **On Track** — current date < milestone delivery date AND progress on schedule
- **At Risk** — delivery date within 7 days AND progress < 80%
- **Delayed** — current date > milestone delivery date AND not delivered
- **Delivered** — project status = completed

### Progress Bar Colors

| Range | Color |
|-------|-------|
| 0-25% | red-400 |
| 26-50% | orange-400 |
| 51-75% | amber-400 |
| 76-99% | blue-400 |
| 100% | emerald-500 |

### Next Milestone Section (Card Footer)

```
No milestone set:          Has milestone (on time):     Has milestone (overdue):
┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄      ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄       ┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄┄
No upcoming milestone      ⏭ Next: Backend Dev         ⏭ Next: Testing
(muted italic text)        🟢 Apr 15 → May 30          🔴 Mar 01 → Mar 25
                            (green = on time)             (red = overdue)
```

---

## API Endpoints (This Screen Uses)

### GET /api/projects?search=X&status=X&priority=X&phase=X&delivery=X&sort=X&page=1&limit=12

**Query Params:**

| Param | Type | Default | Values |
|-------|------|---------|--------|
| search | string | — | Name, client name, or Fiverr order ID match |
| status | string | `!archived` | draft, active, on_hold, completed, archived, !archived (all except archived) |
| priority | string | — | low, medium, high, urgent |
| phase | string | — | planning, design, frontend, backend, testing, deployment, maintenance |
| delivery | string | — | not_started, on_track, at_risk, delayed, delivered |
| sort | string | `newest` | newest, oldest, priority, name, progress, delivery_date |
| page | number | 1 | — |
| limit | number | 12 | — |

**Response (200):**
```json
{
  "success": true,
  "data": [
    {
      "id": "proj_001",
      "name": "Website Redesign",
      "client": "ABC Corp",
      "fiverrOrderId": "FO-12345",
      "description": "Complete website overhaul with new branding",
      "budget": 150000,
      "priority": "high",
      "status": "active",
      "phase": "frontend",
      "progress": 65,
      "deliveryStatus": "on_track",
      "startDate": "2024-01-15",
      "endDate": "2024-06-30",
      "nextMilestone": {
        "name": "Backend Development",
        "startDate": "2024-04-15",
        "deliveryDate": "2024-05-30"
      },
      "members": [
        { "id": "mem_001", "name": "Rahim Uddin", "photo": "/uploads/rahim.jpg" },
        { "id": "mem_002", "name": "Karim Hasan", "photo": "/uploads/karim.jpg" },
        { "id": "mem_003", "name": "Sadia Akter", "photo": "/uploads/sadia.jpg" }
      ],
      "memberCount": 5,
      "createdAt": "2024-01-10T10:00:00Z"
    }
  ],
  "stats": {
    "total": 25,
    "active": 12,
    "cycles": 8
  },
  "pagination": {
    "page": 1,
    "limit": 12,
    "total": 25,
    "totalPages": 3
  }
}
```

---

### POST /api/projects

**Request:**
```json
{
  "name": "Website Redesign",
  "client": "ABC Corp",
  "fiverrOrderId": "FO-12345",
  "description": "Complete website overhaul with new branding",
  "budget": 150000,
  "priority": "high",
  "status": "draft",
  "phase": "planning",
  "startDate": "2024-01-15",
  "endDate": "2024-06-30",
  "nextMilestone": {
    "name": "UI Design Completion",
    "startDate": "2024-01-20",
    "deliveryDate": "2024-02-15"
  }
}
```

**Response (201):**
```json
{
  "success": true,
  "data": {
    "id": "proj_010",
    "name": "Website Redesign",
    "client": "ABC Corp",
    "fiverrOrderId": "FO-12345",
    "description": "Complete website overhaul with new branding",
    "budget": 150000,
    "priority": "high",
    "status": "draft",
    "phase": "planning",
    "progress": 0,
    "deliveryStatus": "not_started",
    "startDate": "2024-01-15",
    "endDate": "2024-06-30",
    "nextMilestone": {
      "name": "UI Design Completion",
      "startDate": "2024-01-20",
      "deliveryDate": "2024-02-15"
    },
    "members": [],
    "memberCount": 0,
    "createdAt": "2024-03-30T10:00:00Z"
  },
  "message": "Project created successfully"
}
```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 400 | Validation fail | Field-specific errors |
| 403 | Not team_leader/co_leader | "Only team leader or co-leader can create projects" |
| 409 | Duplicate name | "A project with this name already exists" |

---

### PATCH /api/projects/:id

**Request:** (only changed fields)
```json
{
  "priority": "urgent",
  "phase": "backend",
  "progress": 50
}
```

**Response (200):**
```json
{
  "success": true,
  "data": { "...updated project object..." },
  "message": "Project updated successfully"
}
```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 400 | Validation fail | Field-specific errors |
| 403 | Not authorized | "Only team leader or co-leader can edit projects" |
| 404 | Not found | "Project not found" |
| 409 | Duplicate name | "A project with this name already exists" |

---

### DELETE /api/projects/:id

Soft delete — status changes to "archived". Does NOT permanently remove.

**Response (200):**
```json
{
  "success": true,
  "message": "Project archived successfully"
}
```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 403 | Not authorized | "Only team leader or co-leader can archive projects" |
| 404 | Not found | "Project not found" |

---

## UI States

| State | Behavior |
|-------|----------|
| **Loading** | Skeleton card grid — 6 card-shaped placeholders with shimmer |
| **Empty (no projects)** | Centered illustration: "No projects yet." + [+ New Project] CTA (for leaders) |
| **Empty (filtered, no results)** | "No projects match your filters." + [Clear filters] link |
| **Empty (search, no results)** | "No projects found for '[term]'" + [Clear search] link |
| **Error (API fail)** | Error card: "Couldn't load projects." + [Retry] button |

---

## Edge Cases

| Case | Handling |
|------|---------|
| Very long project name | Truncate with ellipsis at 2 lines (line-clamp: 2). Full name on hover tooltip. |
| Very long client name | Single line truncate. Full name on hover. |
| 0 team members | Avatar area shows "No members" text in muted style. |
| Budget = 0 | Show "No budget set" instead of ৳0. |
| No end date | Show "No deadline" with caution icon. |
| No Fiverr Order ID | Hide 📋 line entirely from card. |
| No milestone set | Card footer shows "No upcoming milestone" in muted italic. |
| Milestone overdue | Delivery date text turns red. Delivery status auto → "Delayed". |
| Fiverr ID search | Can search by "FO-12345" — matches fiverrOrderId field. |
| Archived project in filters | Only visible when status filter = "Archived". Not in default view. |
| 100+ projects | Pagination (12 per page). Consider infinite scroll as alternative. |
| No permission user | "+ New Project" button hidden. Card menu (⋮) hidden. Cards still clickable for view. |
| Stale data after edit | After modal close, re-fetch current page to get fresh data. |

---

## Components Used

- **ProjectCard** — Single project summary card (with milestone footer)
- **ProjectFormModal** — Create/edit project form (with Fiverr ID + milestone fields)
- **StatsBar** — Total / Active / Cycles counters
- **FilterBar** — Status + Priority + Phase + Delivery Status dropdowns + Sort
- **SearchInput** — Debounced search (matches name, client, Fiverr ID)
- **StatusBadge** — Colored project status chip
- **PriorityBadge** — Colored priority chip
- **DeliveryBadge** — Colored delivery status chip (On Track / At Risk / Delayed / Delivered)
- **PhaseBadge** — Current phase indicator
- **ProgressBar** — Colored progress bar with percentage
- **MilestoneFooter** — Next milestone name + start → delivery date with color indicator
- **AvatarGroup** — Stacked member photos (max 3 + overflow count)
- **ThreeDotMenu** — Always visible ⋮ menu for leaders (Edit / Archive)
- **ConfirmDialog** — Archive confirmation
- **Toast** — Notifications
- **Skeleton** — Card-shaped loading placeholders
- **EmptyState** — Illustration + CTA for empty views

---

## Responsive Behavior

| Breakpoint | Cards per Row | Adjustments |
|------------|---------------|-------------|
| Desktop (>1280px) | 3 per row | Full card, all info |
| Large tablet (1024-1280px) | 3 per row | Slightly compact |
| Tablet (768-1024px) | 2 per row | Same card layout |
| Mobile (<768px) | 1 per row | Full-width cards |
| Filter bar (mobile) | Collapsed into "Filters" button → dropdown/bottom sheet |

---

## Keyboard & Accessibility

| Action | Key/Behavior |
|--------|-------------|
| Navigate cards | Tab through cards |
| Open project | Enter / Space on focused card |
| Search focus | Ctrl+K or / |
| Close modal | Escape |
| Screen reader | Cards: "Website Redesign, ABC Corp, Active, High priority, 65% complete, Frontend phase" |
| Focus visible | Clear focus ring on cards and interactive elements |
