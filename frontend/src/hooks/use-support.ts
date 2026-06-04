"use client";

import { useSyncExternalStore } from "react";
import {
  computeTicketStats,
  getTicket,
  listMessagesForTicket,
  listTickets,
  subscribeSupport,
} from "@/lib/mock/support";
import type { Ticket, TicketMessage, TicketStats } from "@/types";

export function useTickets(): Ticket[] {
  return useSyncExternalStore(subscribeSupport, listTickets, listTickets);
}

export function useTicketStats(): TicketStats {
  return useSyncExternalStore(
    subscribeSupport,
    computeTicketStats,
    computeTicketStats
  );
}

export function useTicket(id: string | null): Ticket | undefined {
  const safeId = id ?? "";
  return useSyncExternalStore(
    subscribeSupport,
    () => (safeId ? getTicket(safeId) : undefined),
    () => (safeId ? getTicket(safeId) : undefined)
  );
}

export function useTicketMessages(ticketId: string | null): TicketMessage[] {
  const safeId = ticketId ?? "";
  return useSyncExternalStore(
    subscribeSupport,
    () => listMessagesForTicket(safeId),
    () => listMessagesForTicket(safeId)
  );
}
