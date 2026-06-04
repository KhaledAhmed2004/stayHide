"use client";

import { use, useEffect } from "react";
import Link from "next/link";
import { ArrowLeft, ChevronRight, Inbox, TicketX } from "lucide-react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { TicketConversation } from "@/components/support/ticket-conversation";
import { TicketReplyForm } from "@/components/support/ticket-reply-form";
import { TicketProperties } from "@/components/support/ticket-properties";
import { useTicket, useTicketMessages } from "@/hooks/use-support";
import { useWidgetPresence } from "@/hooks/use-customer-widget";
import { markTicketRead } from "@/lib/mock/support";

const ME = "Admin User";

export default function TicketDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const ticket = useTicket(id);
  const messages = useTicketMessages(id);
  const presence = useWidgetPresence();
  const isCustomerLive =
    ticket?.source === "chat" &&
    presence.activeTicketId === id &&
    Date.now() - presence.lastSeenAt < 90_000;

  // Mark as read when opened
  useEffect(() => {
    if (ticket?.hasUnreadCustomerReply) {
      markTicketRead(id);
    }
  }, [id, ticket?.hasUnreadCustomerReply]);

  if (ticket === undefined) {
    return (
      <div className="space-y-6 pb-10">
        <Skeleton className="h-10 w-64" />
        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <Skeleton className="h-[600px]" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (ticket === null || !ticket) {
    return (
      <div className="pb-10">
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center gap-4 py-16 text-center">
            <div className="flex size-14 items-center justify-center rounded-full bg-muted">
              <TicketX className="size-7 text-muted-foreground" />
            </div>
            <div className="space-y-1">
              <h2 className="text-xl font-semibold">Ticket not found</h2>
              <p className="text-sm text-muted-foreground max-w-sm">
                The ticket you&apos;re looking for doesn&apos;t exist or may
                have been removed.
              </p>
            </div>
            <Button render={<Link href="/support" />}>
              <ArrowLeft className="mr-2 size-3.5" />
              Back to inbox
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Breadcrumb + header */}
      <div className="space-y-3">
        <nav className="flex items-center gap-1.5 text-sm text-muted-foreground">
          <Link
            href="/support"
            className="inline-flex items-center gap-1 hover:text-foreground transition-colors"
          >
            <Inbox className="size-3.5" />
            Support
          </Link>
          <ChevronRight className="size-4" />
          <span className="font-mono text-xs">{ticket.id}</span>
        </nav>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
          <h1 className="text-2xl font-bold tracking-tight text-foreground leading-tight">
            {ticket.subject}
          </h1>
          {isCustomerLive && (
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-emerald-500/30 dark:text-emerald-400">
              <span className="relative flex size-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
              </span>
              Customer is live
            </span>
          )}
        </div>
      </div>

      {/* Two-column layout: conversation + properties */}
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-4 min-w-0">
          <TicketConversation messages={messages} />
          <TicketReplyForm
            ticketId={ticket.id}
            currentStatus={ticket.status}
            agentName={ME}
            quickReplyMode={ticket.source === "chat"}
          />
        </div>

        <div className="space-y-4">
          <TicketProperties ticket={ticket} />
        </div>
      </div>
    </div>
  );
}
