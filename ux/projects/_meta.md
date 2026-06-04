# All Projects

## Status: planned
## Screens: 2 (+ 3 modals)
## Endpoints: 9
## Phase: 1

## Overview

Client project management system. Shob projects card grid e dekhabe, click korle detailed view e jabe. Project e team members assign kora jabe, phase tracking thakbe, budget + priority + progress dekhabe. Soft delete (archive) system.

## Screens

| Screen | Route | Doc |
|--------|-------|-----|
| Project List | /projects | [project-list.md](project-list.md) |
| Project Details | /projects/:id | [project-details.md](project-details.md) |

## Modals (route nai, parent screen e render hoy)

| Modal | Trigger | Purpose |
|-------|---------|---------|
| Project Form Modal | Create/Edit button | Project create/update form |
| Manage Members Modal | "Manage Team" button (details page) | Add/remove members from project |
| Confirm Dialog | Delete/Archive button | Confirmation before destructive actions |

## Dependencies

| Feature | Why | Status |
|---------|-----|--------|
| auth | Login + role-based access required | planned |
| seat-management | Member data needed for team assignment | designed |

## Checklist

### Backend
- [ ] Project model (name, description, client, fiverrOrderId, budget, priority, status, phase, progress, deliveryStatus, dates, nextMilestone)
- [ ] GET /api/projects (list with filters + search + pagination)
- [ ] POST /api/projects (create)
- [ ] GET /api/projects/:id (details with members)
- [ ] PATCH /api/projects/:id (update)
- [ ] DELETE /api/projects/:id (soft delete / archive)
- [ ] POST /api/projects/:id/members (add members)
- [ ] DELETE /api/projects/:id/members/:memberId (remove member)
- [ ] PATCH /api/projects/:id/phase (update phase)
- [ ] Role-based middleware (team_leader, co_leader guard)

### Frontend
- [ ] ProjectCard component
- [ ] Project list grid with filters + search
- [ ] Project Details page (multi-section layout)
- [ ] PhaseTracker component (visual stepper)
- [ ] Project Form Modal (create/edit)
- [ ] Manage Members Modal (search + add/remove)
- [ ] Confirm Dialog (archive)
- [ ] Responsive grid (3 → 2 → 1 cols)

## Notes

- Soft delete = archive (recoverable, filtered from default list)
- Phases: Planning → Design → Frontend → Backend → Testing → Deployment → Maintenance
- Status flow: Draft → Active → On Hold → Completed → Archived
- Priority: Low / Medium / High / Urgent
- Progress can be manual (user sets %) or calculated from phase completion
- Fiverr Order ID (optional) — links project to Fiverr order, searchable
- Delivery status auto-calculated: Not Started → On Track → At Risk → Delayed → Delivered
- Next milestone on each project: name + start date + delivery date
- Stats bar: Total projects, Active count, Completed cycles
- 3-dot menu always visible on cards (not hover-only)
- Card view chosen over table for better visual overview of project health at a glance
- All roles can VIEW; only TEAM_LEADER + CO_LEADER can create/edit/delete/manage members
