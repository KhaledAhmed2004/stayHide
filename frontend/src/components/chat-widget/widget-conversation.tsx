"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, CheckCheck, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  markThreadSeen,
  pingPresence,
  sendCustomerReply,
  setActiveTicketId,
} from "@/lib/mock/chat-widget";
import {
  useCustomerThread,
  useCustomerThreadMessages,
} from "@/hooks/use-customer-widget";
import { cn } from "@/lib/utils";
import type { TicketMessage } from "@/types";

interface WidgetConversationProps {
  ticketId: string | null;
  onSendInitial: (body: string) => string | null;
}

function timeShort(iso: string): string {
  return new Date(iso).toLocaleTimeString(undefined, {
    hour: "numeric",
    minute: "2-digit",
  });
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

export function WidgetConversation({
  ticketId,
  onSendInitial,
}: WidgetConversationProps) {
  const ticket = useCustomerThread(ticketId);
  const messages = useCustomerThreadMessages(ticketId);
  const [draft, setDraft] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Mark admin replies as seen when customer is viewing
  useEffect(() => {
    if (ticketId && ticket?.firstResponseAt) {
      // Customer just opened/refreshed the thread — clear admin's "unread customer reply" flag
      // (since admin replied last, we clear that flag from customer side)
      const lastMsg = messages[messages.length - 1];
      if (lastMsg && lastMsg.type === "agent") {
        markThreadSeen(ticketId);
      }
    }
  }, [ticketId, ticket?.firstResponseAt, messages]);

  // Presence ping (so admin can show "Live" badge)
  useEffect(() => {
    if (!ticketId) return;
    pingPresence(ticketId);
    const interval = setInterval(() => pingPresence(ticketId), 30_000);
    return () => {
      clearInterval(interval);
      pingPresence(null);
    };
  }, [ticketId]);

  // Auto-scroll to bottom on new message
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages.length]);

  const handleSend = () => {
    const body = draft.trim();
    if (!body) return;

    if (!ticketId) {
      // First message — create the ticket
      const newId = onSendInitial(body);
      if (newId) {
        setDraft("");
      }
      return;
    }

    sendCustomerReply(ticketId, body);
    setDraft("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const isResolved =
    ticket?.status === "resolved" || ticket?.status === "closed";

  return (
    <div className="flex h-full flex-1 flex-col">
      {/* Conversation header */}
      <header className="flex items-center gap-2 border-b bg-muted/30 px-3 py-2.5">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setActiveTicketId(null)}
          className="size-8 p-0"
          aria-label="Back to conversations"
        >
          <ArrowLeft className="size-4" />
        </Button>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold">
            {ticket?.subject ?? "New conversation"}
          </p>
          <p className="truncate text-[11px] text-muted-foreground">
            {ticket
              ? isResolved
                ? "Closed — reply to reopen"
                : "Usually replies in a few hours"
              : "Send your first message to start"}
          </p>
        </div>
      </header>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto px-3 py-4">
        {messages.length === 0 ? (
          <EmptyMessages />
        ) : (
          <div className="space-y-3">
            {messages.map((m, i) => {
              const prev = messages[i - 1];
              const showAvatar =
                !prev || prev.type !== m.type || prev.authorName !== m.authorName;
              return <ChatBubble key={m.id} message={m} showAvatar={showAvatar} />;
            })}
          </div>
        )}
      </div>

      {/* Input */}
      <div className="border-t bg-background px-3 py-2.5">
        <div className="flex items-end gap-2">
          <Textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={
              isResolved
                ? "Reply to reopen this conversation..."
                : "Type your message..."
            }
            rows={1}
            className="min-h-9 max-h-32 resize-none py-2 text-sm"
          />
          <Button
            type="button"
            onClick={handleSend}
            disabled={!draft.trim()}
            size="icon"
            className="size-9 shrink-0"
            aria-label="Send"
          >
            <Send className="size-4" />
          </Button>
        </div>
        <p className="mt-1.5 text-[10px] text-muted-foreground">
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}

function ChatBubble({
  message,
  showAvatar,
}: {
  message: TicketMessage;
  showAvatar: boolean;
}) {
  // Internal notes shouldn't show on customer side; system messages render centered
  if (message.type === "internal_note") return null;

  if (message.type === "system") {
    return (
      <div className="py-1 text-center text-[10px] uppercase tracking-wide text-muted-foreground">
        {message.body}
      </div>
    );
  }

  const isCustomer = message.type === "customer";

  return (
    <div
      className={cn(
        "flex items-end gap-1.5",
        isCustomer ? "flex-row-reverse" : "flex-row"
      )}
    >
      {!isCustomer && (
        <div className="w-7 shrink-0">
          {showAvatar && (
            <Avatar className="size-7 border">
              <AvatarFallback className="bg-primary/15 text-[9px] font-semibold text-primary">
                {getInitials(message.authorName)}
              </AvatarFallback>
            </Avatar>
          )}
        </div>
      )}
      <div className={cn("max-w-[80%]", isCustomer && "items-end")}>
        {showAvatar && !isCustomer && (
          <p className="mb-0.5 px-1 text-[10px] font-semibold text-muted-foreground">
            {message.authorName}
          </p>
        )}
        <div
          className={cn(
            "rounded-2xl px-3 py-2 text-sm leading-relaxed whitespace-pre-wrap break-words",
            isCustomer
              ? "rounded-br-sm bg-primary text-primary-foreground"
              : "rounded-bl-sm bg-muted"
          )}
        >
          {message.body}
        </div>
        <div
          className={cn(
            "mt-0.5 flex items-center gap-1 px-1 text-[10px] text-muted-foreground",
            isCustomer ? "justify-end" : "justify-start"
          )}
        >
          <span>{timeShort(message.createdAt)}</span>
          {isCustomer && <CheckCheck className="size-3 text-primary/70" />}
        </div>
      </div>
    </div>
  );
}

function EmptyMessages() {
  return (
    <div className="flex h-full flex-col items-center justify-center text-center">
      <div className="text-3xl">👋</div>
      <p className="mt-2 text-sm font-semibold">Start the conversation</p>
      <p className="mt-1 max-w-[200px] text-xs text-muted-foreground">
        Send your first message and our team will get back to you.
      </p>
    </div>
  );
}
