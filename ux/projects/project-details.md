# Project Details

- **Route:** /projects/:id
- **Access:** ALL roles can VIEW; only TEAM_LEADER, CO_LEADER can edit/manage
- **Layout:** DashboardLayout

---

## Page Layout

```
┌──────────────────────────────────────────────────────────────────────┐
│  ← Back to Projects                                                  │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │ HEADER                                                         │  │
│  │                                                                │  │
│  │  Website Redesign                     [✏️ Edit] [📋 Archive]   │  │
│  │  Client: ABC Corp          📋 Fiverr: FO-12345                │  │
│  │                                                                │  │
│  │  🟢 Active  🔴 High  🟩 On Track   Phase: Frontend            │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌────────────┐ │
│  │ 💰 Budget     │ │ 📊 Progress   │ │ 📅 Timeline   │ │ 👥 Team    │ │
│  │   ৳150,000   │ │     65%      │ │ Jan–Jun '24  │ │  5 members │ │
│  └──────────────┘ └──────────────┘ └──────────────┘ └────────────┘ │
│                                                                      │
│  ═══════════════ PHASE TRACKER ══════════════════                    │
│                                                                      │
│  ●────●────●────◉────○────○────○                                    │
│  Plan  Des  Front Back  Test  Deploy Maint                           │
│  ✓     ✓    ✓    ←now  ···   ···    ···                             │
│                                                                      │
│  ═══════════════ NEXT MILESTONE ══════════════════                   │
│                                                                      │
│  ┌────────────────────────────────────────────────────────────────┐  │
│  │  ⏭ Backend Development                          🟢 On Track   │  │
│  │  Start: April 15, 2024  →  Delivery: May 30, 2024             │  │
│  │  ████████████████░░░░░░░ 68% (18 of 45 days remaining)        │  │
│  └────────────────────────────────────────────────────────────────┘  │
│                                                                      │
│  ═══════════════ DESCRIPTION ════════════════                        │
│                                                                      │
│  Complete website overhaul with new branding, responsive             │
│  design, and modern tech stack. Includes CMS integration             │
│  and performance optimization.                                       │
│                                                                      │
│  ═══════════════ TEAM MEMBERS (5) ═══════════════  [+ Add Member]   │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │ [Photo] Rahim Uddin     Sr. Developer     E-001    [✕]      │   │
│  │ [Photo] Karim Hasan     UI Designer       E-002    [✕]      │   │
│  │ [Photo] Sadia Akter     QA Lead           E-003    [✕]      │   │
│  │ [Photo] Tanvir Rahman   Intern            E-008    [✕]      │   │
│  │ [Photo] Nila Chowdhury  Project Mgr       E-006    [✕]      │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  ═══════════════ PROJECT TODOS ══════════════════  [+ Add Todo]     │
│                                                                      │
│  ┌──────────────────────────────────────────────────────────────┐   │
│  │ [✓] Setup Vercel deployment                      Yesterday  │   │
│  │ [ ] Fix responsive issues on landing page        Today      │   │
│  │ [ ] API Integration for Dashboard                Tomorrow   │   │
│  └──────────────────────────────────────────────────────────────┘   │
│                                                                      │
│  ═══════════════ DEPLOYMENT STATUS ═════════════════════════════    │
│                                                                      │
│  ┌──────────────────────────────┐ ┌──────────────────────────────┐  │
│  │ FRONTEND                     │ │ BACKEND                      │  │
│  │ Status: 🟢 Live              │ │ Status: 🟢 Live              │  │
│  │ URL: mysite.vercel.app [↗️]  │ │ URL: api.mysite.com [↗️]      │  │
│  │ Last: 2 hours ago            │ │ Last: 5 hours ago            │  │
│  └──────────────────────────────┘ └──────────────────────────────┘  │
│                                                                      │
│  ═══════════════ PROJECT INFO ═══════════════                        │
│                                                                      │
│  Fiverr Order: FO-12345                                              │
│  Created: March 30, 2024                                             │
│  Last Updated: March 28, 2026                                        │
│                                                                      │
└──────────────────────────────────────────────────────────────────────┘
```

---

## UX Flow

### Flow 1: Page Load

```
User navigates to /projects/:id (card click OR direct URL)
  → Show loading skeleton (header + stat cards + phase tracker + member list)
  → API call: GET /api/projects/:id
    → Success (200): Full page populate hoy
    → Error (404): "Project not found" page with [Back to Projects] button
    → Error (500): Error state with [Retry] button
```

### Flow 2: Back Navigation

```
User "← Back to Projects" click kore
  → Navigate to /projects
  → Previous filter/search state preserved (if cached)
```

### Flow 3: Edit Project

```
User "✏️ Edit" button click kore (header e)
  → Role check: TEAM_LEADER / CO_LEADER only (otherwise button hidden)
  → Project Form Modal open hoy (edit mode, pre-filled):
    ┌──────────────────────────────────────────────┐
    │  Edit Project                             ✕  │
    │──────────────────────────────────────────────│
    │                                              │
    │  ── Basic Info ──                            │
    │  Project Name *:   [Website Redesign____]    │
    │  Client Name *:    [ABC Corp____________]    │
    │  Fiverr Order ID:  [FO-12345___________]     │
    │  Description:      [Complete website...]     │
    │                    [____________________]    │
    │                                              │
    │  ── Project Settings ──                      │
    │  Budget *:         [৳ 150,000__________]     │
    │  Priority *:       [▼ High             ]     │
    │  Status *:         [▼ Active           ]     │
    │  Phase *:          [▼ Frontend         ]     │
    │  Progress *:       [========65%===] slider    │
    │                                              │
    │  ── Timeline ──                              │
    │  Start Date *:     [📅 2024-01-15      ]     │
    │  End Date *:       [📅 2024-06-30      ]     │
    │                                              │
    │  ── Next Milestone ──                        │
    │  Milestone Name:   [Backend Development]     │
    │  Milestone Start:  [📅 2024-04-15      ]     │
    │  Delivery Date:    [📅 2024-05-30      ]     │
    │                                              │
    │           [Cancel] [Update Project]          │
    └──────────────────────────────────────────────┘
  → User changes kore + "Update Project" click:
    → Client-side validation (same as create)
    → API call: PATCH /api/projects/:id
      → Success (200): Modal close, page refresh with updated data, toast "Project updated"
      → Error (409): "Project with this name already exists"
      → Error (400): Validation errors inline
```

### Flow 4: Archive Project

```
User "📋 Archive" button click kore
  → Confirm Dialog:
    "Website Redesign ke archive korte chan?
     Project list e default view te dekhabe na. Archived filter e pabe."
    → [Cancel] [Archive]
  → "Archive" click:
    → API call: DELETE /api/projects/:id
      → Success (200):
        - Toast: "Project archived"
        - Redirect to /projects
      → Error: Toast error
```

### Flow 5: Phase Update (Quick Action)

```
User phase tracker e next phase e click kore (e.g., "Backend" click)
  → Role check: TEAM_LEADER / CO_LEADER only
  → Confirm: "Phase 'Backend' e move korte chan?"
    → [Cancel] [Update Phase]
  → API call: PATCH /api/projects/:id { "phase": "backend" }
    → Success (200): Phase tracker update, toast "Phase updated to Backend"
    → Error: Toast error

Phase click rules:
  - Can click any phase (forward or backward)
  - Current phase highlighted with active indicator
  - Completed phases show checkmark
  - Future phases show as pending dots
```

### Flow 6: Add Team Member

```
User "+ Add Member" button click kore (team section e)
  → Role check: TEAM_LEADER / CO_LEADER only (otherwise button hidden)
  → Manage Members Modal open hoy:
    ┌──────────────────────────────────────────┐
    │  Add Team Members                     ✕  │
    │──────────────────────────────────────────│
    │                                          │
    │  🔍 Search members...                   │
    │  ┌──────────────────────────────────┐   │
    │  │ [img] Arif Khan — E-005         │   │
    │  │ [img] Rony Ahmed — E-009        │   │
    │  │ [img] Mitu Begum — E-011        │   │
    │  └──────────────────────────────────┘   │
    │  (Shows only members NOT in project)     │
    │                                          │
    │  Selected: Arif Khan, Rony Ahmed         │
    │                                          │
    │          [Cancel] [Add 2 Members]        │
    └──────────────────────────────────────────┘
  → User members select kore + "Add" click:
    → API call: POST /api/projects/:id/members { "memberIds": ["mem_005", "mem_009"] }
      → Success (200):
        - Modal close
        - Team list refresh — new members appear
        - Stats card update (member count)
        - Toast: "2 members added"
      → Error: Toast error
```

### Flow 7: Remove Team Member

```
User team member list e [✕] button click kore
  → Role check: TEAM_LEADER / CO_LEADER only (otherwise ✕ hidden)
  → Confirm: "Rahim Uddin ke ei project theke remove korte chan?"
    → [Cancel] [Remove]
  → API call: DELETE /api/projects/:id/members/:memberId
    → Success (200):
      - Member row remove hoy (fade-out)
      - Stats card update (member count -1)
      - Toast: "Member removed from project"
    → Error: Toast error
```

### Flow 8: Progress Update (from Edit Modal)

```
Progress update shudhu Edit modal theke hoy (Flow 3)
  → Slider / input field e percentage set kore (0-100)
  → Save korle progress bar + stat card update hoy

Progress bar color dynamically change hoy:
  0-25%: red    |  26-50%: orange
  51-75%: amber |  76-100%: emerald

### Flow 9: Add / Toggle Todo

```
User [+ Add Todo] click kore
  → Mini form niche open hoy
  → Input title + ENTER
  → API call: POST /api/projects/:id/todos
User Checkbox e click kore
  → API call: PATCH /api/projects/:id/todos/:todoId { "completed": true }
```

### Flow 10: Update Deployment Info

```
Leader "Edit" icon e click kore (deployment section e)
  → Deployment Modal open hoy
  → Input: Frontend URL, Backend URL
  → API call: PATCH /api/projects/:id/deployment
```
```

---

## Phase Tracker Component

### Visual Design

```
Completed        Current          Upcoming
   ✓       ✓       ✓       ◉       ○       ○       ○
   ●───────●───────●───────●╌╌╌╌╌╌○╌╌╌╌╌╌○╌╌╌╌╌╌○
  Plan    Design  Front   Back    Test   Deploy  Maint

  ● (filled, green) = completed phase
  ◉ (filled, blue, pulse) = current phase
  ○ (hollow, gray) = upcoming phase
  ─── (solid green line) = completed connection
  ╌╌╌ (dashed gray line) = upcoming connection
```

### Phase Data

| Phase | Key | Order |
|-------|-----|-------|
| Planning | planning | 1 |
| Design | design | 2 |
| Frontend | frontend | 3 |
| Backend | backend | 4 |
| Testing | testing | 5 |
| Deployment | deployment | 6 |
| Maintenance | maintenance | 7 |

### Phase Tracker Interaction

| User Role | Can Click Phases? | Behavior |
|-----------|------------------|----------|
| TEAM_LEADER, CO_LEADER | Yes | Click phase → confirm → update |
| Others | No | View only, hover shows phase name tooltip |

---

## Stat Cards Row

4 ta stat card header er niche, equal width:

| Card | Icon | Value | Sub-text |
|------|------|-------|----------|
| Budget | 💰 | ৳150,000 | "Budget" label |
| Progress | 📊 | 65% | Progress bar inside card |
| Timeline | 📅 | Jan 15 — Jun 30 | Days remaining: "92 days left" or "Overdue by 5 days" (red) |
| Team | 👥 | 5 members | Avatar stack (3 max + overflow) |

### Timeline Card Special States

| State | Display |
|-------|---------|
| On track | "X days left" (normal text) |
| Ending soon (< 7 days) | "X days left" (amber warning) |
| Overdue | "Overdue by X days" (red text, alert icon) |
| No end date | "No deadline set" (muted) |
| Completed | "Completed on [date]" (green) |

---

## Team Members Section

### Member Row Design

```
┌──────────────────────────────────────────────────────────────────┐
│  [Photo/48px]  Rahim Uddin          Sr. Developer     E-001  [✕]│
│                └ role badge                                      │
└──────────────────────────────────────────────────────────────────┘
  hover: bg-gray-50
  [✕] button: visible only for TEAM_LEADER/CO_LEADER
  Click row body: could open member profile modal (if member data exists)
```

### Member Row Data

| Field | Display |
|-------|---------|
| Photo | 48px circle, fallback to initials |
| Name | Bold, primary text |
| Designation | Muted text |
| Employee ID | Monospace, muted |
| Remove (✕) | Right-aligned, leaders only |

---

## API Endpoints (This Screen Uses)

### GET /api/projects/:id

**Response (200):**
```json
{
  "success": true,
  "data": {
    "id": "proj_001",
    "name": "Website Redesign",
    "client": "ABC Corp",
    "description": "Complete website overhaul with new branding, responsive design, and modern tech stack.",
    "budget": 150000,
    "fiverrOrderId": "FO-12345",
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
      {
        "id": "mem_001",
        "employeeId": "E-001",
        "name": "Rahim Uddin",
        "photo": "/uploads/rahim.jpg",
        "designation": "Sr. Developer",
        "role": "developer"
      },
      {
        "id": "mem_002",
        "employeeId": "E-002",
        "name": "Karim Hasan",
        "photo": "/uploads/karim.jpg",
        "designation": "UI Designer",
        "role": "designer"
      }
    ],
    "memberCount": 5,
    "createdAt": "2024-01-10T10:00:00Z",
    "updatedAt": "2026-03-28T14:30:00Z"
  }
}
```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 404 | Not found | "Project not found" |

---

### POST /api/projects/:id/members

**Request:**
```json
{
  "memberIds": ["mem_005", "mem_009"]
}
```

**Response (200):**
```json
{
  "success": true,
  "data": {
    "added": [
      { "id": "mem_005", "name": "Arif Khan" },
      { "id": "mem_009", "name": "Rony Ahmed" }
    ],
    "memberCount": 7
  },
  "message": "2 members added to project"
}
```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 400 | Empty memberIds | "At least one member ID required" |
| 403 | Not authorized | "Only team leader or co-leader can add members" |
| 404 | Project not found | "Project not found" |
| 409 | Already in project | "Rahim Uddin is already in this project" |

---

### DELETE /api/projects/:id/members/:memberId

**Response (200):**
```json
{
  "success": true,
  "data": {
    "removed": { "id": "mem_001", "name": "Rahim Uddin" },
    "memberCount": 4
  },
  "message": "Member removed from project"
}
```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 403 | Not authorized | "Only team leader or co-leader can remove members" |
| 404 | Project or member not found | "Not found" |
| 400 | Member not in project | "This member is not in this project" |

---

## UI States

| State | Behavior |
|-------|----------|
| **Loading** | Skeleton layout — header block, 4 stat cards shimmer, phase dots shimmer, member rows shimmer |
| **Not found (404)** | Centered: "Project not found" illustration + [Back to Projects] button |
| **Error (API fail)** | Error card with [Retry] button |
| **No description** | Description section hidden |
| **No members** | Member section shows: "No team members yet" + [+ Add Member] CTA |
| **Archived project** | Yellow info bar at top: "This project is archived." Restore button for leaders. |

---

## Edge Cases

| Case | Handling |
|------|---------|
| Project archived while viewing | Show archived banner. Actions disabled except "Restore". |
| Member removed from system | Auto-remove from project member list. |
| Phase moved backward | Allowed — phases ahead become "upcoming" again. |
| All phases completed | Phase tracker fully green. Suggest changing status to "Completed". |
| End date passed, not completed | Timeline stat card shows red "Overdue by X days". |
| Budget = 0 | Stat card shows "No budget" |
| Very long description | Full display (no truncation). Max 500 chars from API. |
| 20+ team members | Scrollable member list (max-height with overflow). |
| Direct URL with invalid ID | 404 page |
| Edit while someone else editing | Last save wins. Updated data reflected on next fetch. |

---

## Components Used

- **PhaseTracker** — Interactive stepper with 7 phases
- **StatCard** — Icon + value + label mini card (4 in a row)
- **MemberRow** — Photo + name + designation + ID + remove button
- **ManageMembersModal** — Multi-select member search + add
- **ProjectFormModal** — (shared with list page) create/edit form
- **ConfirmDialog** — Archive + remove member confirmations
- **StatusBadge** — Colored status chip (shared)
- **PriorityBadge** — Colored priority chip (shared)
- **PhaseBadge** — Phase label chip (shared)
- **ProgressBar** — Colored bar (shared)
- **Toast** — Notifications
- **Skeleton** — Section-level loading placeholders

---

## Responsive Behavior

| Breakpoint | Stat Cards | Phase Tracker | Members |
|------------|-----------|---------------|---------|
| Desktop (>1024px) | 4 in a row | Horizontal, full labels | Full rows |
| Tablet (768-1024px) | 2x2 grid | Horizontal, abbreviated labels | Full rows |
| Mobile (<768px) | 2x2 grid or stacked | Vertical/scrollable | Compact cards instead of rows |

### Mobile Phase Tracker

```
On mobile, horizontal scroll OR vertical stepper:
  ✓ Planning
  ✓ Design
  ✓ Frontend
  ◉ Backend     ← current
  ○ Testing
  ○ Deployment
  ○ Maintenance
```

---

## Keyboard & Accessibility

| Action | Key/Behavior |
|--------|-------------|
| Back button | Escape (when not in modal) |
| Edit project | E key shortcut |
| Tab through sections | Logical tab order: header → stats → phase → description → members |
| Phase click | Enter/Space on focused phase node |
| Remove member | Enter on focused ✕ button |
| Close modal | Escape |
| Screen reader | Phase tracker: "Phase 4 of 7: Backend, current phase" |
| | Stat cards: "Budget: 150,000 taka" "Progress: 65 percent" |
| | Members: "5 team members. Rahim Uddin, Senior Developer" |
