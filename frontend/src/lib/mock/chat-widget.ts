import {
  addMessage,
  createChatTicket,
  getTicket,
  listMessagesForTicket,
  listTickets,
  markTicketRead,
  subscribeSupport,
} from "./support";
import type { Ticket, TicketMessage } from "@/types";

const EMPTY_THREADS: Ticket[] = [];

const SESSION_KEY = "chat_widget_session";
const ACTIVE_TICKET_KEY = "chat_widget_active_ticket";
const PRESENCE_KEY = "chat_widget_presence";

export interface VisitorSession {
  visitorId: string;
  name: string;
  email: string;
  company: string | null;
}

function safeParse<T>(raw: string | null): T | null {
  if (!raw) return null;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

let sessionCache: { raw: string | null; value: VisitorSession | null } = {
  raw: null,
  value: null,
};

export function getSession(): VisitorSession | null {
  if (!isBrowser()) return null;
  const raw = localStorage.getItem(SESSION_KEY);
  if (sessionCache.raw === raw) return sessionCache.value;
  sessionCache = { raw, value: safeParse<VisitorSession>(raw) };
  return sessionCache.value;
}

export function setSession(session: VisitorSession): void {
  if (!isBrowser()) return;
  localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  presenceListeners.forEach((fn) => fn());
}

export function clearSession(): void {
  if (!isBrowser()) return;
  localStorage.removeItem(SESSION_KEY);
  localStorage.removeItem(ACTIVE_TICKET_KEY);
  presenceListeners.forEach((fn) => fn());
}

function genVisitorId(): string {
  return `visitor_${Math.random().toString(36).slice(2, 10)}${Date.now().toString(36)}`;
}

export function startSession(input: {
  name: string;
  email: string;
  company?: string;
}): VisitorSession {
  const existing = getSession();
  const session: VisitorSession = {
    visitorId: existing?.visitorId ?? genVisitorId(),
    name: input.name.trim(),
    email: input.email.trim().toLowerCase(),
    company: input.company?.trim() || null,
  };
  setSession(session);
  return session;
}

export function getActiveTicketId(): string | null {
  if (!isBrowser()) return null;
  return localStorage.getItem(ACTIVE_TICKET_KEY);
}

export function setActiveTicketId(ticketId: string | null): void {
  if (!isBrowser()) return;
  if (ticketId) {
    localStorage.setItem(ACTIVE_TICKET_KEY, ticketId);
  } else {
    localStorage.removeItem(ACTIVE_TICKET_KEY);
  }
  presenceListeners.forEach((fn) => fn());
}

/* ── customer-side actions ── */

export function startNewChat(initialMessage: string): Ticket {
  const session = getSession();
  if (!session) throw new Error("No visitor session");

  const ticket = createChatTicket({
    subject: initialMessage.slice(0, 60),
    initialMessage,
    requesterName: session.name,
    requesterEmail: session.email,
    requesterCompany: session.company,
    customerId: session.visitorId,
  });
  setActiveTicketId(ticket.id);
  return ticket;
}

export function sendCustomerReply(ticketId: string, body: string): void {
  const session = getSession();
  if (!session) throw new Error("No visitor session");
  if (!body.trim()) return;
  addMessage({
    ticketId,
    type: "customer",
    authorName: session.name,
    authorEmail: session.email,
    body,
  });
}

let threadsCache: {
  ticketsKey: Ticket[];
  visitorId: string;
  value: Ticket[];
} | null = null;

export function listCustomerThreads(): Ticket[] {
  const session = getSession();
  if (!session) return EMPTY_THREADS;
  const allTickets = listTickets();
  if (
    threadsCache &&
    threadsCache.ticketsKey === allTickets &&
    threadsCache.visitorId === session.visitorId
  ) {
    return threadsCache.value;
  }
  const value = allTickets
    .filter((t) => t.customerId === session.visitorId)
    .slice()
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    );
  threadsCache = {
    ticketsKey: allTickets,
    visitorId: session.visitorId,
    value: value.length === 0 ? EMPTY_THREADS : value,
  };
  return threadsCache.value;
}

export function getThread(ticketId: string): Ticket | undefined {
  return getTicket(ticketId);
}

export function getThreadMessages(ticketId: string): TicketMessage[] {
  return listMessagesForTicket(ticketId);
}

/* Customer "saw" admin reply — clear unread on admin side */
export function markThreadSeen(ticketId: string): void {
  markTicketRead(ticketId);
}

/* ── customer-side presence (for "Live" badge on admin) ── */
export interface WidgetPresence {
  activeTicketId: string | null;
  lastSeenAt: number; // epoch ms
}

const EMPTY_PRESENCE: WidgetPresence = { activeTicketId: null, lastSeenAt: 0 };
const presenceListeners = new Set<() => void>();

let presenceCache: { raw: string | null; value: WidgetPresence } = {
  raw: null,
  value: EMPTY_PRESENCE,
};

export function getPresence(): WidgetPresence {
  if (!isBrowser()) return EMPTY_PRESENCE;
  const raw = localStorage.getItem(PRESENCE_KEY);
  if (presenceCache.raw === raw) return presenceCache.value;
  const parsed = safeParse<WidgetPresence>(raw);
  presenceCache = { raw, value: parsed ?? EMPTY_PRESENCE };
  return presenceCache.value;
}

export function pingPresence(activeTicketId: string | null): void {
  if (!isBrowser()) return;
  const value: WidgetPresence = {
    activeTicketId,
    lastSeenAt: Date.now(),
  };
  localStorage.setItem(PRESENCE_KEY, JSON.stringify(value));
  presenceListeners.forEach((fn) => fn());
}

const WATCHED_KEYS = new Set([PRESENCE_KEY, SESSION_KEY, ACTIVE_TICKET_KEY]);

export function subscribePresence(fn: () => void): () => void {
  presenceListeners.add(fn);
  if (isBrowser()) {
    const handler = (e: StorageEvent) => {
      if (e.key === null || WATCHED_KEYS.has(e.key)) fn();
    };
    window.addEventListener("storage", handler);
    return () => {
      presenceListeners.delete(fn);
      window.removeEventListener("storage", handler);
    };
  }
  return () => presenceListeners.delete(fn);
}

/* Re-export support subscriber so customer hooks have one source */
export { subscribeSupport };
