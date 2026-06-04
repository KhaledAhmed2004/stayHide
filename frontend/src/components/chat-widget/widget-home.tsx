"use client";

import { useState } from "react";
import { ChevronRight, MessageSquarePlus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  setActiveTicketId,
  startSession,
  type VisitorSession,
} from "@/lib/mock/chat-widget";
import { useCustomerThreads } from "@/hooks/use-customer-widget";
import { cn } from "@/lib/utils";
import type { Ticket } from "@/types";

interface WidgetHomeProps {
  session: VisitorSession | null;
  onStartChat: () => void;
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m`;
  if (hr < 24) return `${hr}h`;
  if (day < 30) return `${day}d`;
  return `${Math.floor(day / 30)}mo`;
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

export function WidgetHome({ session, onStartChat }: WidgetHomeProps) {
  if (!session) {
    return <IdentifyForm />;
  }
  return <ConversationsList session={session} onStartChat={onStartChat} />;
}

function IdentifyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitting(true);
    startSession({ name, email });
    setSubmitting(false);
  };

  return (
    <div className="flex flex-1 flex-col">
      <div className="bg-linear-to-br from-primary/10 via-primary/5 to-transparent px-5 py-6">
        <div className="flex size-10 items-center justify-center rounded-full bg-primary/15 text-primary">
          <Sparkles className="size-5" />
        </div>
        <h3 className="mt-3 text-lg font-bold tracking-tight">
          Hi there! 👋
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          Tell us a bit about yourself and we&apos;ll get back to you soon.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-3 px-5 py-4">
        <div className="space-y-1.5">
          <Label htmlFor="cw-name" className="text-xs font-medium">
            Your name
          </Label>
          <Input
            id="cw-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Jane Doe"
            required
            autoComplete="name"
            className="h-9"
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="cw-email" className="text-xs font-medium">
            Email
          </Label>
          <Input
            id="cw-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="jane@example.com"
            required
            autoComplete="email"
            className="h-9"
          />
          <p className="text-[11px] text-muted-foreground">
            We&apos;ll email you when we reply.
          </p>
        </div>
        <Button
          type="submit"
          disabled={submitting || !name.trim() || !email.trim()}
          className="mt-2 h-9 w-full"
        >
          Continue
        </Button>
      </form>
    </div>
  );
}

function ConversationsList({
  session,
  onStartChat,
}: {
  session: VisitorSession;
  onStartChat: () => void;
}) {
  const threads = useCustomerThreads();

  return (
    <div className="flex flex-1 flex-col">
      <div className="bg-linear-to-br from-primary/10 via-primary/5 to-transparent px-5 py-5">
        <h3 className="text-lg font-bold tracking-tight">
          Hey {session.name.split(" ")[0]} 👋
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          How can we help you today?
        </p>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3">
        <Button
          onClick={onStartChat}
          className="mb-3 h-11 w-full justify-between"
        >
          <span className="inline-flex items-center gap-2">
            <MessageSquarePlus className="size-4" />
            Start a new conversation
          </span>
          <ChevronRight className="size-4" />
        </Button>

        {threads.length > 0 && (
          <>
            <p className="px-2 pb-1.5 pt-2 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
              Recent conversations
            </p>
            <ul className="space-y-1">
              {threads.map((t) => (
                <ThreadRow key={t.id} ticket={t} />
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

function ThreadRow({ ticket }: { ticket: Ticket }) {
  const isResolved =
    ticket.status === "resolved" || ticket.status === "closed";
  const hasReply = ticket.firstResponseAt !== null && !ticket.hasUnreadCustomerReply;

  return (
    <li>
      <button
        onClick={() => setActiveTicketId(ticket.id)}
        className="group flex w-full items-center gap-2.5 rounded-md px-2 py-2 text-left hover:bg-muted/60 transition-colors"
      >
        <Avatar className="size-8 border">
          <AvatarFallback
            className={cn(
              "text-[10px] font-semibold",
              hasReply
                ? "bg-primary/15 text-primary"
                : "bg-muted text-muted-foreground"
            )}
          >
            {getInitials("Support")}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <p className="truncate text-sm font-semibold">{ticket.subject}</p>
            {isResolved && (
              <Badge
                variant="outline"
                className="h-4 px-1 text-[9px] font-bold uppercase"
              >
                Closed
              </Badge>
            )}
          </div>
          <p className="truncate text-xs text-muted-foreground">
            {ticket.messageCount} message{ticket.messageCount === 1 ? "" : "s"}
            {" · "}
            {relativeTime(ticket.updatedAt)}
          </p>
        </div>
        <ChevronRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
      </button>
    </li>
  );
}
