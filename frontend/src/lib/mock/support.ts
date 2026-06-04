import type {
  Ticket,
  TicketCategory,
  TicketMessage,
  TicketPriority,
  TicketSource,
  TicketStats,
  TicketStatus,
} from "@/types";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

function hoursAgo(h: number): string {
  return new Date(Date.now() - h * HOUR).toISOString();
}
function daysAgo(d: number): string {
  return new Date(Date.now() - d * DAY).toISOString();
}
function hoursAhead(h: number): string {
  return new Date(Date.now() + h * HOUR).toISOString();
}
function uid(prefix: string): string {
  return `${prefix}_${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-4)}`;
}

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

/* ── Seeded tickets ── */
type TicketSeed = {
  id: string;
  subject: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  source: TicketSource;
  requesterName: string;
  requesterEmail: string;
  requesterCompany: string | null;
  customerId: string | null;
  tags: string[];
  createdHoursAgo: number;
  updatedHoursAgo: number;
  firstResponseHoursAgo: number | null;
  resolvedHoursAgo: number | null;
  slaInHours: number | null; // null = no SLA, negative = breached
  hasUnreadCustomerReply: boolean;
};

const ticketSeeds: TicketSeed[] = [
  {
    id: "tkt_001",
    subject: "Cannot access account after Enterprise upgrade",
    status: "open",
    priority: "urgent",
    category: "account",
    source: "email",
    requesterName: "Alice Johnson",
    requesterEmail: "alice@acmeinc.com",
    requesterCompany: "Acme Inc.",
    customerId: "c_0001",
    tags: ["enterprise", "blocker"],
    createdHoursAgo: 2,
    updatedHoursAgo: 2,
    firstResponseHoursAgo: null,
    resolvedHoursAgo: null,
    slaInHours: 1, // 1 hour left to first response
    hasUnreadCustomerReply: true,
  },
  {
    id: "tkt_002",
    subject: "Refund request for double charge on March 15",
    status: "in_progress",
    priority: "high",
    category: "billing",
    source: "form",
    requesterName: "David Brown",
    requesterEmail: "david@craftstudio.com",
    requesterCompany: "Craft Studio",
    customerId: "c_0004",
    tags: ["refund"],
    createdHoursAgo: 8,
    updatedHoursAgo: 1,
    firstResponseHoursAgo: 6,
    resolvedHoursAgo: null,
    slaInHours: 16,
    hasUnreadCustomerReply: false,
  },
  {
    id: "tkt_003",
    subject: "Bug: Calendar sync stopped working after 1.4.2 update",
    status: "in_progress",
    priority: "high",
    category: "bug",
    source: "chat",
    requesterName: "Carol Williams",
    requesterEmail: "carol@nova.dev",
    requesterCompany: "Nova Labs",
    customerId: "c_0003",
    tags: ["calendar", "integration"],
    createdHoursAgo: 14,
    updatedHoursAgo: 3,
    firstResponseHoursAgo: 13,
    resolvedHoursAgo: null,
    slaInHours: -2, // breaching!
    hasUnreadCustomerReply: true,
  },
  {
    id: "tkt_004",
    subject: "How do I export all team activity logs?",
    status: "pending",
    priority: "low",
    category: "technical",
    source: "email",
    requesterName: "Bob Smith",
    requesterEmail: "bob@techflow.io",
    requesterCompany: "TechFlow",
    customerId: "c_0002",
    tags: ["export", "docs"],
    createdHoursAgo: 30,
    updatedHoursAgo: 24,
    firstResponseHoursAgo: 28,
    resolvedHoursAgo: null,
    slaInHours: null,
    hasUnreadCustomerReply: false,
  },
  {
    id: "tkt_005",
    subject: "Feature request: SAML SSO with Okta",
    status: "open",
    priority: "medium",
    category: "feature_request",
    source: "form",
    requesterName: "Karen White",
    requesterEmail: "karen@atlasretail.com",
    requesterCompany: "Atlas Retail",
    customerId: "c_0011",
    tags: ["sso", "enterprise"],
    createdHoursAgo: 36,
    updatedHoursAgo: 36,
    firstResponseHoursAgo: null,
    resolvedHoursAgo: null,
    slaInHours: 4,
    hasUnreadCustomerReply: false,
  },
  {
    id: "tkt_006",
    subject: "Login keeps failing on Safari 17",
    status: "in_progress",
    priority: "high",
    category: "bug",
    source: "email",
    requesterName: "Maya Patel",
    requesterEmail: "maya@inkwell.com",
    requesterCompany: "Inkwell Co.",
    customerId: "c_0013",
    tags: ["safari", "auth"],
    createdHoursAgo: 4,
    updatedHoursAgo: 1,
    firstResponseHoursAgo: 3,
    resolvedHoursAgo: null,
    slaInHours: 5,
    hasUnreadCustomerReply: false,
  },
  {
    id: "tkt_007",
    subject: "Question about volume discount for 100+ seats",
    status: "open",
    priority: "medium",
    category: "billing",
    source: "email",
    requesterName: "Peter Ahmed",
    requesterEmail: "peter@ironbridge.com",
    requesterCompany: "Ironbridge",
    customerId: "c_0016",
    tags: ["sales", "enterprise"],
    createdHoursAgo: 6,
    updatedHoursAgo: 6,
    firstResponseHoursAgo: null,
    resolvedHoursAgo: null,
    slaInHours: 2,
    hasUnreadCustomerReply: false,
  },
  {
    id: "tkt_008",
    subject: "Cannot invite new team member — invite link expired",
    status: "resolved",
    priority: "medium",
    category: "technical",
    source: "chat",
    requesterName: "Henry Davis",
    requesterEmail: "henry@davislaw.com",
    requesterCompany: "Davis Law Firm",
    customerId: "c_0008",
    tags: ["invites"],
    createdHoursAgo: 72,
    updatedHoursAgo: 50,
    firstResponseHoursAgo: 70,
    resolvedHoursAgo: 50,
    slaInHours: null,
    hasUnreadCustomerReply: false,
  },
  {
    id: "tkt_009",
    subject: "Storage quota exceeded — what's included in upgrade?",
    status: "pending",
    priority: "low",
    category: "billing",
    source: "form",
    requesterName: "Wei Lin",
    requesterEmail: "wei@highline.io",
    requesterCompany: "Highline",
    customerId: "c_0023",
    tags: ["storage", "upgrade"],
    createdHoursAgo: 48,
    updatedHoursAgo: 12,
    firstResponseHoursAgo: 46,
    resolvedHoursAgo: null,
    slaInHours: null,
    hasUnreadCustomerReply: false,
  },
  {
    id: "tkt_010",
    subject: "Trial extension — evaluating for purchase",
    status: "in_progress",
    priority: "medium",
    category: "account",
    source: "email",
    requesterName: "Eva Martinez",
    requesterEmail: "eva@brightpath.co",
    requesterCompany: "Brightpath",
    customerId: "c_0005",
    tags: ["trial", "sales"],
    createdHoursAgo: 5,
    updatedHoursAgo: 2,
    firstResponseHoursAgo: 4,
    resolvedHoursAgo: null,
    slaInHours: 19,
    hasUnreadCustomerReply: false,
  },
  {
    id: "tkt_011",
    subject: "API rate limit being hit — what tier covers higher limits?",
    status: "open",
    priority: "medium",
    category: "technical",
    source: "api",
    requesterName: "Noah Kim",
    requesterEmail: "noah@zentry.io",
    requesterCompany: "Zentry",
    customerId: "c_0014",
    tags: ["api", "rate-limit"],
    createdHoursAgo: 10,
    updatedHoursAgo: 10,
    firstResponseHoursAgo: null,
    resolvedHoursAgo: null,
    slaInHours: 6,
    hasUnreadCustomerReply: false,
  },
  {
    id: "tkt_012",
    subject: "Dashboard widget colors hard to read in dark mode",
    status: "open",
    priority: "low",
    category: "feature_request",
    source: "form",
    requesterName: "Olivia Rahman",
    requesterEmail: "olivia@seaglass.design",
    requesterCompany: "Seaglass Design",
    customerId: "c_0015",
    tags: ["a11y", "dark-mode"],
    createdHoursAgo: 96,
    updatedHoursAgo: 96,
    firstResponseHoursAgo: null,
    resolvedHoursAgo: null,
    slaInHours: null,
    hasUnreadCustomerReply: false,
  },
  {
    id: "tkt_013",
    subject: "Account suspended unexpectedly",
    status: "closed",
    priority: "urgent",
    category: "account",
    source: "phone",
    requesterName: "Iris Taylor",
    requesterEmail: "iris@quickship.co",
    requesterCompany: "QuickShip",
    customerId: "c_0009",
    tags: ["suspended"],
    createdHoursAgo: 240,
    updatedHoursAgo: 220,
    firstResponseHoursAgo: 239,
    resolvedHoursAgo: 220,
    slaInHours: null,
    hasUnreadCustomerReply: false,
  },
];

function buildSlaDueAt(seed: TicketSeed): string | null {
  if (seed.slaInHours === null) return null;
  return hoursAhead(seed.slaInHours);
}

let tickets: Ticket[] = ticketSeeds.map((seed) => ({
  id: seed.id,
  subject: seed.subject,
  status: seed.status,
  priority: seed.priority,
  category: seed.category,
  source: seed.source,
  requesterName: seed.requesterName,
  requesterEmail: seed.requesterEmail,
  requesterCompany: seed.requesterCompany,
  customerId: seed.customerId,
  tags: seed.tags,
  createdAt: hoursAgo(seed.createdHoursAgo),
  updatedAt: hoursAgo(seed.updatedHoursAgo),
  firstResponseAt:
    seed.firstResponseHoursAgo === null
      ? null
      : hoursAgo(seed.firstResponseHoursAgo),
  resolvedAt:
    seed.resolvedHoursAgo === null ? null : hoursAgo(seed.resolvedHoursAgo),
  slaDueAt: buildSlaDueAt(seed),
  messageCount: 0, // computed below
  hasUnreadCustomerReply: seed.hasUnreadCustomerReply,
}));

/* ── Seeded messages ── */
type MessageSeed = {
  ticketId: string;
  type: "customer" | "agent" | "internal_note" | "system";
  authorName: string;
  authorEmail?: string;
  body: string;
  hoursAgo: number;
};

const messageSeeds: MessageSeed[] = [
  // tkt_001 — Alice / urgent / unread reply
  {
    ticketId: "tkt_001",
    type: "customer",
    authorName: "Alice Johnson",
    authorEmail: "alice@acmeinc.com",
    body: "Hi team — we just upgraded to Enterprise and now my account is locked out. Getting a 'permission denied' error on the dashboard. This is blocking 48 users. Please help ASAP.",
    hoursAgo: 2,
  },

  // tkt_002 — Craft Studio refund
  {
    ticketId: "tkt_002",
    type: "customer",
    authorName: "David Brown",
    authorEmail: "david@craftstudio.com",
    body: "I see two charges on March 15 — INV-2026-00410 and a duplicate. Can you refund the duplicate? Card ending in 4242.",
    hoursAgo: 8,
  },
  {
    ticketId: "tkt_002",
    type: "agent",
    authorName: "Admin User",
    body: "Hi David, I see the duplicate. Looks like a payment retry that succeeded twice on our side. I'm processing the refund now — should hit your card in 5-10 business days. Apologies for the confusion.",
    hoursAgo: 6,
  },
  {
    ticketId: "tkt_002",
    type: "internal_note",
    authorName: "Admin User",
    body: "Refund issued: ref_xyz. Investigating why retry hit twice — checking dunning config.",
    hoursAgo: 5,
  },
  {
    ticketId: "tkt_002",
    type: "customer",
    authorName: "David Brown",
    authorEmail: "david@craftstudio.com",
    body: "Got the refund confirmation email. Thanks for the quick turnaround!",
    hoursAgo: 1,
  },

  // tkt_003 — Calendar sync bug, breaching SLA
  {
    ticketId: "tkt_003",
    type: "customer",
    authorName: "Carol Williams",
    authorEmail: "carol@nova.dev",
    body: "Calendar sync stopped working after the 1.4.2 update yesterday. None of my team can see Google Calendar events in the project view. Tested on Chrome and Firefox.",
    hoursAgo: 14,
  },
  {
    ticketId: "tkt_003",
    type: "agent",
    authorName: "Admin User",
    body: "Hi Carol, thanks for reporting. Reproducing on our end. Looks related to the OAuth scope change in 1.4.2. Checking with the integrations team — will update you within 4h.",
    hoursAgo: 13,
  },
  {
    ticketId: "tkt_003",
    type: "internal_note",
    authorName: "Admin User",
    body: "Engineering confirmed bug. Hotfix 1.4.3 in progress — ETA 6 hours. Affects ~12% of users on Pro tier.",
    hoursAgo: 8,
  },
  {
    ticketId: "tkt_003",
    type: "customer",
    authorName: "Carol Williams",
    authorEmail: "carol@nova.dev",
    body: "Any update? My team has been waiting all day on this.",
    hoursAgo: 3,
  },

  // tkt_004 — Bob export question
  {
    ticketId: "tkt_004",
    type: "customer",
    authorName: "Bob Smith",
    authorEmail: "bob@techflow.io",
    body: "Looking for a way to export all team activity logs from the last 6 months for compliance. Is there a built-in export?",
    hoursAgo: 30,
  },
  {
    ticketId: "tkt_004",
    type: "agent",
    authorName: "Admin User",
    body: "Hi Bob, you can export from Settings → Audit Logs → Export CSV. Date range picker supports up to 1 year. Let me know if that works for your compliance needs.",
    hoursAgo: 28,
  },
  {
    ticketId: "tkt_004",
    type: "system",
    authorName: "System",
    body: "Marked as Pending — waiting on customer reply.",
    hoursAgo: 24,
  },

  // tkt_005 — SSO request
  {
    ticketId: "tkt_005",
    type: "customer",
    authorName: "Karen White",
    authorEmail: "karen@atlasretail.com",
    body: "We're evaluating Team Manager for our 120 employees. Need SAML SSO with Okta. What's the timeline / which plan supports it?",
    hoursAgo: 36,
  },

  // tkt_006 — Safari login bug
  {
    ticketId: "tkt_006",
    type: "customer",
    authorName: "Maya Patel",
    authorEmail: "maya@inkwell.com",
    body: "Login keeps failing on Safari 17 — works fine on Chrome. Getting redirected back to the login page after entering credentials.",
    hoursAgo: 4,
  },
  {
    ticketId: "tkt_006",
    type: "agent",
    authorName: "Admin User",
    body: "Hi Maya, can you try clearing Safari cookies for our domain? Looks like a third-party cookie issue specific to Safari's ITP. We're working on a fix.",
    hoursAgo: 3,
  },

  // tkt_008 — resolved
  {
    ticketId: "tkt_008",
    type: "customer",
    authorName: "Henry Davis",
    authorEmail: "henry@davislaw.com",
    body: "The invite link I sent yesterday is showing 'expired'. How do I extend it?",
    hoursAgo: 72,
  },
  {
    ticketId: "tkt_008",
    type: "agent",
    authorName: "Admin User",
    body: "Hi Henry, invite links expire after 48h. I've extended yours by 7 days and resent. Check your team member's inbox.",
    hoursAgo: 70,
  },
  {
    ticketId: "tkt_008",
    type: "system",
    authorName: "System",
    body: "Ticket marked Resolved.",
    hoursAgo: 50,
  },
];

let messages: TicketMessage[] = messageSeeds.map((seed) => ({
  id: uid("msg"),
  ticketId: seed.ticketId,
  type: seed.type,
  authorName: seed.authorName,
  authorEmail: seed.authorEmail,
  authorInitials: getInitials(seed.authorName),
  body: seed.body,
  createdAt: hoursAgo(seed.hoursAgo),
}));

// Backfill messageCount on tickets
tickets = tickets.map((t) => ({
  ...t,
  messageCount: messages.filter((m) => m.ticketId === t.id).length,
}));

/* ── reactive store ── */
const listeners = new Set<() => void>();
function emit() {
  listeners.forEach((fn) => fn());
}

export function subscribeSupport(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

/* ── queries ── */
export function listTickets(): Ticket[] {
  return tickets;
}

export function getTicket(id: string): Ticket | undefined {
  return tickets.find((t) => t.id === id);
}

const messagesCache = new Map<
  string,
  { key: TicketMessage[]; value: TicketMessage[] }
>();
const EMPTY_MESSAGES: TicketMessage[] = [];

export function listMessagesForTicket(ticketId: string): TicketMessage[] {
  if (!ticketId) return EMPTY_MESSAGES;
  const cached = messagesCache.get(ticketId);
  if (cached && cached.key === messages) return cached.value;
  const value = messages
    .filter((m) => m.ticketId === ticketId)
    .sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  messagesCache.set(ticketId, { key: messages, value });
  return value;
}

let cachedStats: { key: Ticket[]; value: TicketStats } | null = null;
export function computeTicketStats(): TicketStats {
  if (cachedStats && cachedStats.key === tickets) return cachedStats.value;

  const open = tickets.filter((t) => t.status === "open").length;
  const inProgress = tickets.filter((t) => t.status === "in_progress").length;
  const pending = tickets.filter((t) => t.status === "pending").length;
  const resolved = tickets.filter(
    (t) => t.status === "resolved" || t.status === "closed"
  ).length;
  const awaitingReply = tickets.filter(
    (t) =>
      t.status !== "resolved" &&
      t.status !== "closed" &&
      (t.hasUnreadCustomerReply || t.firstResponseAt === null)
  ).length;
  const slaBreaching = tickets.filter(
    (t) =>
      t.slaDueAt !== null &&
      new Date(t.slaDueAt).getTime() < Date.now() &&
      t.status !== "resolved" &&
      t.status !== "closed"
  ).length;

  // Avg first response time (only tickets that have responded)
  const responded = tickets.filter((t) => t.firstResponseAt !== null);
  const avgFirstResponseMinutes =
    responded.length > 0
      ? Math.round(
          responded.reduce(
            (sum, t) =>
              sum +
              (new Date(t.firstResponseAt!).getTime() -
                new Date(t.createdAt).getTime()) /
                (60 * 1000),
            0
          ) / responded.length
        )
      : 0;

  // Avg resolution time
  const resolvedT = tickets.filter((t) => t.resolvedAt !== null);
  const avgResolutionHours =
    resolvedT.length > 0
      ? Math.round(
          (resolvedT.reduce(
            (sum, t) =>
              sum +
              (new Date(t.resolvedAt!).getTime() -
                new Date(t.createdAt).getTime()) /
                HOUR,
            0
          ) /
            resolvedT.length) *
            10
        ) / 10
      : 0;

  const value: TicketStats = {
    total: tickets.length,
    open,
    inProgress,
    pending,
    resolved,
    awaitingReply,
    slaBreaching,
    avgFirstResponseMinutes,
    avgResolutionHours,
  };
  cachedStats = { key: tickets, value };
  return value;
}

/* ── mutations ── */
export function updateTicket(
  id: string,
  patch: Partial<Pick<Ticket, "status" | "priority" | "tags">>
): Ticket {
  const idx = tickets.findIndex((t) => t.id === id);
  if (idx === -1) throw new Error("Ticket not found");
  const updated: Ticket = {
    ...tickets[idx],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  if (patch.status === "resolved" && !updated.resolvedAt) {
    updated.resolvedAt = new Date().toISOString();
  }
  if (patch.status && patch.status !== "resolved" && patch.status !== "closed") {
    updated.resolvedAt = null;
  }
  tickets = tickets.map((t, i) => (i === idx ? updated : t));
  emit();
  return updated;
}

export interface AddMessageInput {
  ticketId: string;
  type: "agent" | "internal_note" | "customer";
  authorName: string;
  authorEmail?: string;
  body: string;
}

export function addMessage(input: AddMessageInput): TicketMessage {
  const ticket = getTicket(input.ticketId);
  if (!ticket) throw new Error("Ticket not found");

  const message: TicketMessage = {
    id: uid("msg"),
    ticketId: input.ticketId,
    type: input.type,
    authorName: input.authorName,
    authorEmail: input.authorEmail,
    authorInitials: getInitials(input.authorName),
    body: input.body.trim(),
    createdAt: new Date().toISOString(),
  };
  messages = [...messages, message];

  tickets = tickets.map((t) => {
    if (t.id !== input.ticketId) return t;
    const next: Ticket = {
      ...t,
      messageCount: t.messageCount + 1,
      updatedAt: new Date().toISOString(),
      hasUnreadCustomerReply:
        input.type === "agent"
          ? false
          : input.type === "customer"
          ? true
          : t.hasUnreadCustomerReply,
    };
    if (input.type === "agent" && !next.firstResponseAt) {
      next.firstResponseAt = new Date().toISOString();
    }
    if (input.type === "agent" && next.status === "open") {
      next.status = "in_progress";
    }
    // Customer reply on resolved/closed → reopen
    if (
      input.type === "customer" &&
      (next.status === "resolved" || next.status === "closed")
    ) {
      next.status = "open";
      next.resolvedAt = null;
    }
    // Customer reply on pending → back to in_progress
    if (input.type === "customer" && next.status === "pending") {
      next.status = "in_progress";
    }
    return next;
  });
  emit();
  return message;
}

export interface CreateChatTicketInput {
  subject: string;
  initialMessage: string;
  requesterName: string;
  requesterEmail: string;
  requesterCompany?: string | null;
  customerId?: string | null;
}

export function createChatTicket(input: CreateChatTicketInput): Ticket {
  const now = new Date().toISOString();
  const id = uid("tkt");
  const ticket: Ticket = {
    id,
    subject: input.subject || input.initialMessage.slice(0, 60),
    status: "open",
    priority: "medium",
    category: "technical",
    source: "chat",
    requesterName: input.requesterName,
    requesterEmail: input.requesterEmail,
    requesterCompany: input.requesterCompany ?? null,
    customerId: input.customerId ?? null,
    tags: ["chat"],
    createdAt: now,
    updatedAt: now,
    firstResponseAt: null,
    resolvedAt: null,
    slaDueAt: hoursAhead(4),
    messageCount: 1,
    hasUnreadCustomerReply: true,
  };
  tickets = [ticket, ...tickets];

  const message: TicketMessage = {
    id: uid("msg"),
    ticketId: id,
    type: "customer",
    authorName: input.requesterName,
    authorEmail: input.requesterEmail,
    authorInitials: getInitials(input.requesterName),
    body: input.initialMessage.trim(),
    createdAt: now,
  };
  messages = [...messages, message];

  emit();
  return ticket;
}

export function listTicketsByCustomer(customerId: string): Ticket[] {
  return tickets.filter((t) => t.customerId === customerId);
}

export function markTicketRead(id: string): void {
  tickets = tickets.map((t) =>
    t.id === id ? { ...t, hasUnreadCustomerReply: false } : t
  );
  emit();
}

export function bulkUpdateStatus(ids: string[], status: TicketStatus): number {
  const set = new Set(ids);
  let changed = 0;
  tickets = tickets.map((t) => {
    if (!set.has(t.id) || t.status === status) return t;
    changed++;
    const next: Ticket = {
      ...t,
      status,
      updatedAt: new Date().toISOString(),
    };
    if (status === "resolved" && !next.resolvedAt) {
      next.resolvedAt = new Date().toISOString();
    }
    return next;
  });
  if (changed > 0) emit();
  return changed;
}

