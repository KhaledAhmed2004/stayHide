# Support System — Full Documentation

> **Purpose:** Ei file porle support system kibhabe kaj kore sob bujha jabe — customer side, admin side, data flow, ar future backend implementation.
> **Last updated:** 2026-04-25
> **Status:** Frontend complete (mock-driven). Backend pending.

---

## 1. Bird's-Eye View

Eta ekta **hybrid messaging support system** — Intercom/Zendesk/Crisp era jeita follow kore. Ek line e bolte gele:

> **Customer chat widget e message likhe pathay → backend e ticket banbe → admin dashboard e dekha jay → admin reply dey → customer er kase real-time e dekha jay → customer reply korle same thread e jay → repeat.**

### Architecture (Big Picture)

```
┌──────────────────────────────────────────────────────────────────┐
│                       CUSTOMER SIDE                               │
│                                                                   │
│   /demo-chat  ──  Chat Widget (bottom-right floating bubble)     │
│                   ├─ Identify form (first time)                   │
│                   ├─ Conversations list (returning)               │
│                   └─ Active thread (chat bubbles + input)         │
│                                                                   │
└─────────────────────────────┬─────────────────────────────────────┘
                              │
                              ▼  Messages → tickets
              ┌─────────────────────────────────┐
              │   SHARED DATA LAYER             │
              │   (Mock now → DB later)         │
              │                                 │
              │   ├─ tickets[]                  │
              │   ├─ messages[]                 │
              │   └─ visitor sessions           │
              └─────────────────────────────────┘
                              ▲
                              │  Reads + writes
┌─────────────────────────────┴─────────────────────────────────────┐
│                        ADMIN SIDE                                 │
│                                                                   │
│   /support               ←  Inbox (all tickets, KPIs, filters)   │
│   /support/[id]          ←  Detail (thread + reply form + props) │
│                                                                   │
└──────────────────────────────────────────────────────────────────┘
```

### What's Where (Frontend)

| Path | Purpose |
|---|---|
| `frontend/src/app/demo-chat/page.tsx` | Public customer-facing demo page |
| `frontend/src/components/chat-widget/` | Floating widget (3 components) |
| `frontend/src/app/(dashboard)/support/` | Admin inbox + detail pages |
| `frontend/src/components/support/` | Admin-side widgets (badges, conversation, reply form, properties) |
| `frontend/src/lib/mock/support.ts` | Source of truth — tickets, messages, mutations |
| `frontend/src/lib/mock/chat-widget.ts` | Customer-side helpers (session, presence) |
| `frontend/src/hooks/use-support.ts` | Admin hooks (subscribe to store) |
| `frontend/src/hooks/use-customer-widget.ts` | Customer hooks |
| `frontend/src/types/index.ts` | Ticket, TicketMessage, TicketStats types |

---

## 2. Customer User Journey (Step by Step)

### A. First-time Visitor

```
1. /demo-chat page open kore
2. Bottom-right corner e blue chat bubble dekha jay
3. Bubble e click kore → panel khole jay
4. "Hi there 👋" header + name + email form dekha jay
5. Form fillup kore "Continue"
   → localStorage e session save:
   {
     visitorId: "visitor_xyz123abc",
     name: "Jane Doe",
     email: "jane@example.com",
     company: null
   }
6. Now "Recent conversations" view ashbe (empty)
7. "+ Start a new conversation" button e click
8. Empty thread khole + textarea focus
9. Customer message likhe "Cannot login on Safari" + Enter
   → New ticket banbe:
   {
     id: "tkt_abc123",
     subject: "Cannot login on Safari" (first 60 chars),
     status: "open",
     priority: "medium",
     source: "chat",
     requesterName: "Jane Doe",
     requesterEmail: "jane@example.com",
     customerId: "visitor_xyz123abc",  // visitor session id
     createdAt: now,
     slaDueAt: now + 4h,
     hasUnreadCustomerReply: true,
     ...
   }
   → First message added to messages[]:
   {
     id: "msg_xyz",
     ticketId: "tkt_abc123",
     type: "customer",
     authorName: "Jane Doe",
     body: "Cannot login on Safari",
     createdAt: now
   }
10. Active ticket id localStorage e save (chat_widget_active_ticket)
11. Customer er screen e oi message dekha jay (right side, primary color bubble)
12. Customer wait kore admin reply er jonno
```

### B. Returning Visitor

```
1. Browser refresh / new tab khulle localStorage theke session restore
2. Bubble click → "Recent conversations" list dekha jay
3. Past conversations clickable, sort by lastUpdated desc
4. Active ticket id thakle direct oi thread khulbe
5. Notun reply ashle bubble e red dot + count
```

### C. Customer Reply on Existing Thread

```
1. Customer thread open kore (or back from Recent list)
2. Admin er reply dekha jay (left side, muted bubble)
3. Customer reply type kore Enter chap
   → addMessage({
       ticketId,
       type: "customer",
       authorName,
       authorEmail,
       body
     })
   → ticket.hasUnreadCustomerReply = true
   → If status was "resolved"/"closed" → reopen to "open"
   → If status was "pending" → move to "in_progress"
   → updatedAt updated
   → store emit() fires → admin side re-renders instantly
4. Customer er screen e oi message right side e dekha jay
5. Tick mark (CheckCheck icon) — "delivered" indicator
```

### D. Customer Sees Admin Reply

```
1. Admin /support/[id] page e reply pathay
2. Mock store emit() fires
3. Customer er widget useSyncExternalStore re-renders
4. Notun message instantly thread e dekha jay (left side, muted bubble)
5. Auto-scroll to bottom
6. Widget closed thakle bubble e red dot show
7. Customer thread khulle markThreadSeen() fires (clears unread flag)
```

### E. Customer Closes Widget

```
1. X button click → panel close, bubble visible
2. localStorage e session ar active ticket persist thake
3. Refresh / new tab korle widget identical state e khule
4. Conversation history fully preserved
```

---

## 3. Admin User Journey (Step by Step)

### A. Admin Logs In, Opens /support

```
1. Sidebar theke "Support" click → /support
2. Top e 4 KPI stat cards:
   - Open: total of open + in_progress + pending
   - Awaiting your reply: customer just replied OR no first response yet
   - SLA breaching: SLA passed without resolution
   - Avg first response: avg minutes/hours
3. Tabs row: All / Awaiting reply / Open / In progress / Pending / Resolved
4. Filter row: Search box / Priority dropdown / Source dropdown
5. Bottom: Tickets table with columns:
   - Checkbox / Subject (with unread blue dot) / Customer / Status / Priority / SLA / Updated
6. Pagination: 12 per page
```

### B. Admin Replies to a Ticket

```
1. Row click → /support/[id] page
2. Layout:
   ┌──────────────────────────┬──────────────────┐
   │ Conversation thread      │ Properties       │
   │  - Customer messages     │  - Status select │
   │  - Agent messages        │  - Priority      │
   │  - Internal notes        │  - Source        │
   │  - System messages       │  - SLA           │
   │                          │  - Tags          │
   │ Reply form               │  - Customer info │
   │  - "Reply / Note" toggle │  - Subscription  │
   │  - Quick templates       │                  │
   │  - Textarea              │                  │
   │  - "After send" status   │                  │
   │  - Send button           │                  │
   └──────────────────────────┴──────────────────┘
3. If ticket.source === "chat":
   - Top right e green pulsing "Customer is live" badge (when presence < 90s)
   - Reply form e Enter-to-send mode (vs Cmd+Enter for email)
4. Admin types reply or picks template
5. "Send" → addMessage({ type: "agent", ... })
   - First reply: ticket.firstResponseAt set
   - Status auto-changes "open" → "in_progress" (if was open)
   - hasUnreadCustomerReply cleared
   - emit() fires → customer side instantly receives
6. Optional: change status (Resolved / Pending / Closed) via dropdown
7. Internal note: type === "internal_note" — only admin sees, NOT sent to customer
```

### C. Admin Inbox Filters & Bulk Actions

```
1. Filter by tab:
   - "Awaiting reply" → tickets with unread customer reply OR no first response
   - "Open" / "In progress" / "Pending" / "Resolved" → status-based
2. Filter by priority/source dropdown
3. Search by subject/customer/email/ticket id/tag
4. Multi-select via checkboxes → bulk actions bar appears:
   - Mark in progress
   - Mark pending
   - Resolve
   - Clear selection
5. Pagination at bottom
```

### D. Admin Resolves Ticket

```
1. Final reply pathay
2. "After send: Mark resolved" select kore
3. Send → message saved + ticket.status = "resolved" + resolvedAt set
4. Customer side: Thread shows "Closed — reply to reopen"
5. Customer reply korle automatic reopen ("open" status)
```

---

## 4. Data Model (Types)

### Ticket

```ts
interface Ticket {
  id: string;                    // "tkt_xxx"
  subject: string;               // First 60 chars of initial message OR custom
  status: "open" | "in_progress" | "pending" | "resolved" | "closed";
  priority: "low" | "medium" | "high" | "urgent";
  category: "billing" | "technical" | "account" | "bug" | "feature_request" | "other";
  source: "email" | "chat" | "form" | "api" | "phone";

  // Customer info
  requesterName: string;
  requesterEmail: string;
  requesterCompany: string | null;
  customerId: string | null;     // visitor_xxx for chat, c_xxx for known customers

  tags: string[];

  // Timestamps
  createdAt: string;             // ISO
  updatedAt: string;
  firstResponseAt: string | null;
  resolvedAt: string | null;
  slaDueAt: string | null;       // null = no SLA

  // Counters
  messageCount: number;
  hasUnreadCustomerReply: boolean;
}
```

### TicketMessage

```ts
interface TicketMessage {
  id: string;                                    // "msg_xxx"
  ticketId: string;
  type: "customer" | "agent" | "internal_note" | "system";
  authorName: string;
  authorEmail?: string;
  authorInitials: string;                        // "JD" — for avatar
  body: string;
  createdAt: string;
}
```

### Visitor Session (customer-side, localStorage only)

```ts
interface VisitorSession {
  visitorId: string;             // "visitor_xxx" — generated once
  name: string;
  email: string;
  company: string | null;
}
```

### TicketStats (computed for KPI cards)

```ts
interface TicketStats {
  total: number;
  open: number;
  inProgress: number;
  pending: number;
  resolved: number;
  awaitingReply: number;          // hasUnreadCustomerReply OR !firstResponseAt
  slaBreaching: number;           // slaDueAt < now
  avgFirstResponseMinutes: number;
  avgResolutionHours: number;
}
```

---

## 5. Status Lifecycle (State Machine)

```
              CUSTOMER CREATES
                     │
                     ▼
              ┌─────────────┐
              │    OPEN     │  ← Notun ticket, kew touch korenai
              └──────┬──────┘
                     │ Admin first reply
                     ▼
              ┌──────────────┐
              │ IN_PROGRESS  │  ← Admin actively working
              └──────┬───────┘
                     │
        ┌────────────┼────────────┐
        ▼            ▼            ▼
  ┌──────────┐ ┌─────────┐ ┌──────────┐
  │ PENDING  │ │RESOLVED │ │  CLOSED  │
  │(waiting  │ │(fixed   │ │(final)   │
  │  on cust)│ │ but can │ │          │
  │          │ │ reopen) │ │          │
  └────┬─────┘ └────┬────┘ └──────────┘
       │            │
       │ customer   │ customer reply
       │ reply      │ → reopen to OPEN
       └────────────┴──────►
```

### Auto-Transitions (mock store logic)

| Trigger | From | To |
|---|---|---|
| Admin replies first time | `open` | `in_progress` |
| Customer replies | `resolved` / `closed` | `open` (resolvedAt cleared) |
| Customer replies | `pending` | `in_progress` |
| Admin marks resolved | any | `resolved` (resolvedAt set) |

---

## 6. Reactive Mock Store Pattern

### How it works (Frontend-only)

```
                  ┌────────────────────┐
                  │ tickets[] (array)  │ ← Module-scoped, mutable
                  │ messages[] (array) │
                  └─────────┬──────────┘
                            │
                ┌───────────┼────────────┐
                │           │            │
                ▼           ▼            ▼
         ┌──────────┐ ┌──────────┐ ┌──────────┐
         │ Customer │ │  Admin   │ │  Stats   │
         │ Widget   │ │  Inbox   │ │ Computed │
         └────┬─────┘ └────┬─────┘ └────┬─────┘
              │            │            │
              └─── useSyncExternalStore ┘
                       (subscribe/emit)
```

### Subscribe/Emit Pattern

```ts
// In support.ts
const listeners = new Set<() => void>();

export function subscribeSupport(fn: () => void) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

function emit() {
  listeners.forEach((fn) => fn());
}

// Mutations (e.g., addMessage) → call emit() at end
// React components useSyncExternalStore(subscribeSupport, getSnapshot)
// emit() fires → all subscribers re-render
```

### Why this works for "real-time"

Customer widget AND admin inbox **same `tickets[]` array consume kore**. Customer message pathay → `tickets[]` mutate hoy → emit() fires → admin component re-renders instantly. **No polling, no WebSocket needed for mock.**

Browser refresh holey shob reset hoye jay (in-memory). Production e backend e DB save hobe.

---

## 7. localStorage Keys (Customer-side persistence)

| Key | Value | Purpose |
|---|---|---|
| `chat_widget_session` | `VisitorSession` JSON | Customer identity (name, email, visitorId) |
| `chat_widget_active_ticket` | ticket id string | Currently open thread |
| `chat_widget_presence` | `WidgetPresence` JSON | Last activity timestamp + active ticket — for admin "Live" badge |

**Note:** Cross-tab sync handled via `storage` event listener. Same-window updates via in-memory `presenceListeners` Set.

---

## 8. SLA Tracking

### Frontend (mock)

- `slaDueAt` field in Ticket — set when ticket created
- `SlaIndicator` component shows:
  - 🟢 Green: > 1h remaining or resolved within SLA
  - 🟡 Amber: < 1h remaining
  - 🔴 Red: breached (slaDueAt < now and not resolved)
  - ⚪ Muted: no SLA / closed

### Backend (future)

- Cron job every 5 min:
  ```ts
  for ticket in openTickets():
    if ticket.slaDueAt < now and not ticket.firstResponseAt:
      sendEscalationEmail(ticket)
      markBreaching(ticket)
  ```
- Optional: Slack alert / push notification to admin

---

## 9. Backend Implementation Guide

Frontend mock se shob ready. Backend lagbe just data persist kora ar real-time delivery.

### A. Database Schema (MongoDB / Mongoose)

```ts
// Ticket Schema
{
  _id: ObjectId,
  subject: String,
  status: { type: String, enum: ["open", "in_progress", "pending", "resolved", "closed"] },
  priority: { type: String, enum: ["low", "medium", "high", "urgent"] },
  category: { type: String, enum: [...] },
  source: { type: String, enum: ["email", "chat", "form", "api", "phone"] },

  requester: {
    name: String,
    email: String,
    company: String,
    visitorId: String,         // for chat widget customers
    customerId: ObjectId,      // for known/billing customers
  },

  tags: [String],
  messageCount: Number,
  hasUnreadCustomerReply: Boolean,

  firstResponseAt: Date,
  resolvedAt: Date,
  slaDueAt: Date,

  createdAt: Date,
  updatedAt: Date,
}

// Message Schema (separate collection — tickets can have many)
{
  _id: ObjectId,
  ticketId: ObjectId,           // ref Ticket
  type: { type: String, enum: ["customer", "agent", "internal_note", "system"] },
  authorName: String,
  authorEmail: String,
  body: String,
  createdAt: Date,
}

// Index suggestions:
// tickets: { status, updatedAt }, { "requester.visitorId" }, { source }
// messages: { ticketId, createdAt }
```

### B. REST API Endpoints

#### Customer-facing (public)

```
POST   /api/chat/session                  Create or restore visitor session (cookie-based)
       Body: { name, email, company? }
       Response: { visitorId, ... }

POST   /api/chat/tickets                  Customer creates new ticket from widget
       Body: { initialMessage }
       Response: { ticket, firstMessage }

GET    /api/chat/tickets                  Customer's own tickets
       Auth: visitor session cookie
       Response: { tickets: [...] }

GET    /api/chat/tickets/:id              Customer's single ticket + messages
       Response: { ticket, messages: [...] }

POST   /api/chat/tickets/:id/messages     Customer reply
       Body: { body }
       Response: { message }

POST   /api/chat/tickets/:id/seen         Mark thread seen (clears unread)
```

#### Admin

```
GET    /api/support/tickets               Admin inbox (paginated, filtered)
       Query: ?status=open&source=chat&search=x&priority=high&page=1&limit=12
       Response: { tickets: [...], total, page, totalPages }

GET    /api/support/tickets/:id           Single ticket full
       Response: { ticket, messages: [...] }

PATCH  /api/support/tickets/:id           Update ticket (status/priority/tags)
       Body: { status?, priority?, tags? }
       Response: { ticket }

POST   /api/support/tickets/:id/messages  Admin reply or internal note
       Body: { type: "agent" | "internal_note", body }
       Response: { message }

POST   /api/support/tickets/bulk          Bulk update (multiple ids)
       Body: { ids: [...], action: "resolve" | "in_progress" | "pending" }
       Response: { updated: number }

GET    /api/support/stats                 KPI computed stats
       Response: { total, open, awaitingReply, slaBreaching, avgFirstResponseMinutes, ... }
```

### C. Real-Time Delivery (3 options)

#### Option 1: WebSocket (Socket.io) — Recommended for chat

```
Server:
- /socket.io endpoint
- Rooms: `ticket:${ticketId}` (per-ticket) and `admin:inbox` (admin global)

Customer side:
- Connect on widget mount
- Join room `ticket:${activeTicketId}` when thread open
- Listen "message:new" → append to UI
- Emit "presence:ping" every 30s

Admin side:
- Connect on dashboard mount
- Join `admin:inbox` room → live ticket count updates
- When viewing ticket detail, join `ticket:${id}` → live message + presence
- Listen "presence:update" → show "Customer is live" badge

Server emits:
- on new customer message → emit to "ticket:${id}" (admin listens) + "admin:inbox" (count)
- on admin reply → emit to "ticket:${id}" (customer listens)
- on presence ping → emit to "ticket:${id}"
```

#### Option 2: SSE (Server-Sent Events) — Simpler, server → client only

```
GET /api/chat/tickets/:id/stream → text/event-stream
GET /api/support/inbox/stream → text/event-stream

For chat where mostly server pushes, SSE is enough. Cheaper than WebSocket.
```

#### Option 3: Polling — Fallback / MVP

```
Customer widget: Poll GET /api/chat/tickets/:id every 10s when active
Admin inbox: Poll GET /api/support/stats every 30s

Cheap and simple. Acceptable for low-volume support.
```

### D. Email Pipeline (For Email-source Tickets)

```
Customer pathay → support@yourapp.com
       │
       ▼
Mail server (SendGrid/Mailgun Inbound Parse)
       │
       ▼
Webhook → POST /api/inbound-email
       │
       ▼
Parse:
  - From: customer email
  - Subject: "Re: Ticket #tkt_xxx" → existing thread
            or new subject → new ticket
  - Body: HTML/text
       │
       ▼
DB write:
  - If existing → addMessage to ticket
  - If new → createTicket (source: "email")
       │
       ▼
Notify admin (websocket emit / push notif)

ADMIN REPLY:
- Server SMTP: send email to customer
- From: support@yourapp.com
- Reply-To: ticket-${ticketId}@yourapp.com  ← Magic Reply-To
- Body: agent message
- Customer email reply → hits Reply-To address → re-routes to /api/inbound-email → threaded automatically
```

### E. Notifications

| Trigger | Admin gets | Customer gets |
|---|---|---|
| New ticket created | Push + in-app bell | (customer's own action) |
| Customer replies | Push + bell + sound | — |
| Admin replies | — | Email (if widget closed) + widget update (if open) |
| SLA breach approaching (5 min) | Slack alert + bell | — |
| SLA breached | Email + Slack + bell | — |
| Ticket resolved | — | Email + CSAT survey |

---

## 10. Frontend ↔ Backend Migration Plan

When backend ready, frontend e shudhu ei jaiga gulo replace:

| Mock function | Replace with |
|---|---|
| `listTickets()` | `api.get<ApiResponse<Ticket[]>>("/support/tickets")` |
| `getTicket(id)` | `api.get<ApiResponse<Ticket>>(\`/support/tickets/\${id}\`)` |
| `addMessage(input)` | `api.post<ApiResponse<TicketMessage>>(\`/support/tickets/\${id}/messages\`, body)` |
| `updateTicket(id, patch)` | `api.patch<ApiResponse<Ticket>>(\`/support/tickets/\${id}\`, patch)` |
| `bulkUpdateStatus(ids, status)` | `api.post<ApiResponse<{updated: number}>>("/support/tickets/bulk", body)` |
| `subscribeSupport()` | `socket.io` listener on `ticket:${id}` + `admin:inbox` rooms |
| `createChatTicket()` | `api.post<ApiResponse<Ticket>>("/chat/tickets", body)` |
| `sendCustomerReply()` | `api.post<ApiResponse<TicketMessage>>(\`/chat/tickets/\${id}/messages\`, body)` |

**Hooks shob unchanged thakbe** — `useSyncExternalStore` pattern websocket events e o kaj kore (just store ke websocket message diye update korbe).

---

## 11. UX Decisions (Why we did what we did)

| Decision | Reason |
|---|---|
| Single-admin model (no assignee) | Tomar app: 1 admin shob ticket dekhe. Multi-agent assign UI clutter — removed. |
| "Awaiting reply" tab over "Unassigned" | Industry standard for solo support. Tells admin what NEEDS reply. |
| Chat widget identifies first | Need email to follow up if customer leaves. Industry standard (Intercom/Crisp). |
| Persistent thread (not session-based) | Modern messaging > old live chat. Customer ashe-jay, history thake. |
| Customer reply auto-reopens resolved | Industry standard — customer says "still broken" should re-engage admin. |
| Admin first reply auto → in_progress | Avoids extra click. Common Zendesk/Intercom default. |
| Internal notes hidden from customer | Standard team-coordination feature. |
| Source filter on inbox | Lets admin batch-process by channel (e.g., all chats first, then emails). |
| "Customer is live" badge | Encourages real-time reply when customer actively waiting. |
| Enter-to-send on chat tickets | Chat UX expectation. Email tickets keep Cmd+Enter (longer compositions). |

---

## 12. Future Enhancements (Not Built Yet)

- [ ] File/image attachments in chat
- [ ] Typing indicator (real-time, requires WebSocket)
- [ ] Read receipts (admin can see when customer read reply)
- [ ] Knowledge base integration (auto-suggest articles in chat)
- [ ] AI auto-reply / triage (Intercom Fin equivalent)
- [ ] CSAT survey after resolution
- [ ] Saved replies (canned responses) management
- [ ] Tag management & autocomplete
- [ ] Ticket merge / split
- [ ] Customer side authentication (vs visitor session)
- [ ] Email pipeline (inbound parsing + outbound SMTP)
- [ ] Ticket export (CSV/JSON)
- [ ] Analytics page (resolution times, volume trends, channel breakdown)

---

## 13. Testing Checklist (How to verify it works)

### Frontend (mock-driven)

```
[ ] /demo-chat opens, bubble bottom-right visible
[ ] Click bubble → identify form (first time)
[ ] Submit name+email → conversations list (empty)
[ ] Start new chat → input → Enter → ticket created
[ ] Open /support in another tab → ticket visible at top with chat icon
[ ] Click ticket in admin → detail page → "Customer is live" badge (if widget open)
[ ] Type reply in admin → Enter (chat-source uses Enter-to-send) → message sent
[ ] Switch to /demo-chat tab → admin reply appears instantly in customer thread
[ ] Customer types reply → Enter → admin tab updates without refresh
[ ] Admin "After send: Mark resolved" → customer thread shows "Closed — reply to reopen"
[ ] Customer replies → ticket auto-reopens to "open"
[ ] Refresh customer tab → conversation list still shows the thread (localStorage)
[ ] Filter admin inbox by source: chat → only chat tickets visible
[ ] Bulk select tickets → "Resolve" button → multiple tickets updated
```

### Backend (when implemented)

```
[ ] POST /api/chat/tickets creates ticket + first message in DB
[ ] WebSocket: customer message arrives at admin instantly
[ ] WebSocket: admin reply arrives at customer instantly
[ ] Inbound email webhook creates email-source ticket
[ ] Admin reply via dashboard sends email with Reply-To: ticket-${id}@app.com
[ ] Customer email reply re-threads correctly into existing ticket
[ ] SLA cron marks breached tickets after slaDueAt
[ ] Cross-tab sync: open widget in two tabs → both update on message
```

---

## Glossary

| Term | Meaning |
|---|---|
| **Ticket** | A support conversation (regardless of channel) |
| **Thread** | Same as ticket — conversation with messages |
| **Message** | Individual chat bubble / email reply |
| **Source** | Where the ticket originated (email, chat, form, API, phone) |
| **SLA** | Service Level Agreement — promised first-response time |
| **First response time** | Minutes between ticket creation and admin's first reply |
| **Resolution time** | Hours between creation and resolved status |
| **Awaiting reply** | Tickets where customer has spoken last (admin needs to reply) |
| **Internal note** | Admin-only message, customer doesn't see |
| **Visitor session** | Anonymous customer identity (localStorage-based, frontend-only) |
| **Presence ping** | Heartbeat from customer widget — keeps "Live" badge accurate |