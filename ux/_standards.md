# Project Standards — API & UX

> **Single Source of Truth** — Shob templates ar API standards ei file e ache.
> Commands ar screen docs ei file reference kore — templates onno kothao duplicate koro na.

Shob screen doc ei standards follow korbe.

---

## API Response Format

**Success:**
```json
{
  "success": true,
  "data": {},
  "message": "Optional message",
  "pagination": { "page": 1, "limit": 20, "total": 100, "totalPages": 5 }
}
```

**Error:**
```json
{
  "success": false,
  "message": "Human-readable error",
  "errors": [
    { "field": "email", "message": "Invalid email format" }
  ]
}
```

## HTTP Status Codes

| Code | Usage |
|------|-------|
| 200 | Success (GET, PATCH, DELETE) |
| 201 | Created (POST) |
| 400 | Validation / Bad request |
| 401 | Not logged in / token expired |
| 403 | No permission |
| 404 | Not found |
| 409 | Duplicate / Conflict |
| 429 | Rate limited |
| 500 | Server error |

## Auth

```
Authorization: Bearer {{accessToken}}
Content-Type: application/json
Content-Type: multipart/form-data (file uploads)
```

## Roles

| Role | Level |
|------|-------|
| SUPER_ADMIN | Full access |
| ADMIN | Manage team, settings |
| TEAM_LEADER | Team manage + seat/project allocation |
| CO_LEADER | Same as team_leader (deputy) |
| MANAGER | Own team manage |
| EMPLOYEE | Self-service only |

**Allocation/Management roles:** TEAM_LEADER + CO_LEADER (seat assign, member CRUD, project manage)

## Screen Doc Template

```markdown
# [Screen Name]

- **Route:** /path
- **Access:** [roles]
- **Layout:** [DashboardLayout / AuthLayout / FullPageForm]

---

## UX Flow

\```
User action kore
  → Screen/page dekhay
  → API call: METHOD /path
    → Success (200): ki hoy
    → Error (4xx): ki hoy
\```

---

## API Endpoints (This Screen Uses)

### METHOD /path

**Request:**
\```json
{ "field": "value" }
\```

**Response (200):**
\```json
{ "success": true, "data": {} }
\```

**Errors:**

| Code | Condition | Message |
|------|-----------|---------|
| 400 | reason | "message" |

---

## UI States

| State | Behavior |
|-------|----------|
| Loading | [ki dekhabe] |
| Empty | [ki dekhabe] |
| Error | [ki dekhabe] |

---

## Edge Cases

| Case | Handling |
|------|---------|
| [scenario] | [ki korbe] |

---

## Components Used

- ComponentName — purpose
```

## _meta.md Template

```markdown
# [Feature Name]

## Status: planned | in_progress | review | done | blocked
## Screens: [count]
## Endpoints: [count]
## Phase: [1-4]

## Overview
[1-2 line description]

## Screens
| Screen | Route | Doc |
|--------|-------|-----|
| [Name] | /path | [link](screen.md) |

## Dependencies
| Feature | Why | Status |
|---------|-----|--------|
| auth | Login required | planned |

## Checklist
### Backend
- [ ] task

### Frontend
- [ ] task

## Notes
- [Decisions, assumptions, open questions]
```
