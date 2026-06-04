"use client";

import { useCallback, useSyncExternalStore } from "react";
import {
  getActiveTicketId,
  getPresence,
  getSession,
  getThread,
  getThreadMessages,
  listCustomerThreads,
  subscribePresence,
  subscribeSupport,
  type VisitorSession,
  type WidgetPresence,
} from "@/lib/mock/chat-widget";
import type { Ticket, TicketMessage } from "@/types";

const EMPTY_THREADS_SSR: Ticket[] = [];
const EMPTY_MESSAGES_SSR: TicketMessage[] = [];
const EMPTY_PRESENCE_SSR: WidgetPresence = {
  activeTicketId: null,
  lastSeenAt: 0,
};

function noopSubscribe(): () => void {
  return () => {};
}

function subscribeAll(fn: () => void): () => void {
  const a = subscribeSupport(fn);
  const b = subscribePresence(fn);
  return () => {
    a();
    b();
  };
}

const getNullSession = (): VisitorSession | null => null;
const getNullActive = (): string | null => null;
const getEmptyThreadsSnapshot = (): Ticket[] => EMPTY_THREADS_SSR;
const getEmptyMessagesSnapshot = (): TicketMessage[] => EMPTY_MESSAGES_SSR;
const getEmptyPresenceSnapshot = (): WidgetPresence => EMPTY_PRESENCE_SSR;
const getUndefinedTicket = (): Ticket | undefined => undefined;

export function useCustomerSession(): VisitorSession | null {
  return useSyncExternalStore(
    typeof window === "undefined" ? noopSubscribe : subscribeAll,
    getSession,
    getNullSession
  );
}

export function useActiveTicketId(): string | null {
  return useSyncExternalStore(
    typeof window === "undefined" ? noopSubscribe : subscribeAll,
    getActiveTicketId,
    getNullActive
  );
}

export function useCustomerThreads(): Ticket[] {
  return useSyncExternalStore(
    subscribeSupport,
    listCustomerThreads,
    getEmptyThreadsSnapshot
  );
}

export function useCustomerThread(
  ticketId: string | null
): Ticket | undefined {
  const safeId = ticketId ?? "";
  const getSnap = useCallback(
    () => (safeId ? getThread(safeId) : undefined),
    [safeId]
  );
  return useSyncExternalStore(subscribeSupport, getSnap, getUndefinedTicket);
}

export function useCustomerThreadMessages(
  ticketId: string | null
): TicketMessage[] {
  const safeId = ticketId ?? "";
  const getSnap = useCallback(() => getThreadMessages(safeId), [safeId]);
  return useSyncExternalStore(
    subscribeSupport,
    getSnap,
    getEmptyMessagesSnapshot
  );
}

export function useWidgetPresence(): WidgetPresence {
  return useSyncExternalStore(
    typeof window === "undefined" ? noopSubscribe : subscribePresence,
    getPresence,
    getEmptyPresenceSnapshot
  );
}
