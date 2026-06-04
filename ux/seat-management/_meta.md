# Seat Management

## Status: designed
## Screens: 1 (+ 3 modals + 1 dialog)
## Endpoints: 7
## Phase: 1

## Overview

Physical office desk/chair allocation system. Ekta unified visual seat map e shob kichhu — seat dekhabe, member info dekhabe, seat assign/unassign korbe, member add/edit/delete korbe. Kono separate table nai — seat cards e shob info + actions thake. Only team leader ar co-leader management korte parbe.

## Screens

| Screen | Route | Doc |
|--------|-------|-----|
| Seat Dashboard | /seats | [dashboard.md](dashboard.md) |

## Modals (route nai, parent screen e render hoy)

| Modal | Trigger | Purpose |
|-------|---------|---------|
| Member Profile Modal | Card body click (occupied/unassigned) | Full member details view |
| Seat Assign Modal | Empty seat card click | Search + select unassigned member to assign |
| Member Form Modal | Add/Edit button | Member create/update form with photo upload |
| Confirm Dialog | Delete/Unassign button | Confirmation before destructive actions |

## Dependencies

| Feature | Why | Status |
|---------|-----|--------|
| auth | Login + role-based access required | planned |

## Checklist

### Backend
- [ ] Seat model + seed data (grid layout)
- [ ] GET /api/seats?include=member (seats + unassigned members + stats)
- [ ] POST /api/seats/:id/assign
- [ ] POST /api/seats/:id/unassign
- [ ] POST /api/members (create)
- [ ] PATCH /api/members/:id (update)
- [ ] DELETE /api/members/:id
- [ ] Role-based middleware (team_leader, co_leader guard)

### Frontend
- [ ] SeatMap grid component
- [ ] SeatCard component (3 variants: occupied / available / unassigned)
- [ ] UnassignedSection (collapsible, below seat map)
- [ ] Member Profile Modal
- [ ] Seat Assign Modal (searchable member list)
- [ ] Member Form Modal (add/edit with photo upload)
- [ ] Confirm Dialog (delete + unassign)
- [ ] StatsBar (total / occupied / available)
- [ ] SearchInput (client-side filter, debounced)
- [ ] Responsive grid (5 → 4 → 3 → 2 → 1 cols)

## Notes

- Allocation history NOT needed (user confirmed)
- NO separate member table — seat map IS the member view
- "team_leader" ar "co_leader" roles standard roles e map korte hobe
- Visual seat map interactive grid — floor plan configuration future enhancement
- Search is client-side (data already loaded with seats API) — no separate search API needed
- Unassigned members section hides when 0 unassigned
