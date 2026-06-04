"use client";

import { Bot, Lock } from "lucide-react";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { TicketMessage } from "@/types";

interface TicketConversationProps {
  messages: TicketMessage[];
}

function formatExact(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  if (day < 30) return `${day}d ago`;
  return formatExact(iso);
}

export function TicketConversation({ messages }: TicketConversationProps) {
  if (messages.length === 0) {
    return (
      <div className="rounded-lg border border-dashed py-10 text-center text-sm text-muted-foreground">
        No messages yet.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {messages.map((m) => {
        if (m.type === "system") {
          return (
            <div
              key={m.id}
              className="flex items-center gap-2 py-2 text-xs text-muted-foreground"
            >
              <div className="h-px flex-1 bg-border" />
              <Bot className="size-3" />
              <span>{m.body}</span>
              <span>·</span>
              <span>{relativeTime(m.createdAt)}</span>
              <div className="h-px flex-1 bg-border" />
            </div>
          );
        }

        const isInternal = m.type === "internal_note";
        const isAgent = m.type === "agent";

        return (
          <article
            key={m.id}
            className={cn(
              "rounded-lg border bg-background overflow-hidden",
              isInternal &&
                "border-amber-200/70 bg-amber-50/40 dark:border-amber-800/50 dark:bg-amber-950/10",
              isAgent && "ring-1 ring-primary/10"
            )}
          >
            <header className="flex items-center justify-between gap-3 border-b bg-muted/30 px-4 py-2.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <Avatar className="size-7 border">
                  <AvatarFallback
                    className={cn(
                      "text-[10px] font-semibold",
                      isAgent
                        ? "bg-primary/15 text-primary"
                        : isInternal
                        ? "bg-amber-500/20 text-amber-700 dark:text-amber-400"
                        : "bg-muted text-muted-foreground"
                    )}
                  >
                    {m.authorInitials}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">
                    {m.authorName}
                    {isAgent && (
                      <span className="ml-2 rounded bg-primary/10 px-1.5 py-0.5 text-[10px] font-bold text-primary">
                        Agent
                      </span>
                    )}
                    {isInternal && (
                      <span className="ml-2 inline-flex items-center gap-0.5 rounded bg-amber-500/15 px-1.5 py-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-400">
                        <Lock className="size-2.5" />
                        Internal note
                      </span>
                    )}
                  </p>
                  {m.authorEmail && (
                    <p className="truncate text-xs text-muted-foreground">
                      {m.authorEmail}
                    </p>
                  )}
                </div>
              </div>
              <time
                className="text-xs text-muted-foreground whitespace-nowrap"
                title={formatExact(m.createdAt)}
              >
                {relativeTime(m.createdAt)}
              </time>
            </header>
            <div className="px-4 py-3.5 text-sm leading-relaxed whitespace-pre-wrap">
              {m.body}
            </div>
          </article>
        );
      })}
    </div>
  );
}
