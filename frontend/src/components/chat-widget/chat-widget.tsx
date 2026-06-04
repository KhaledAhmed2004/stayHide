"use client";

import { useEffect, useState } from "react";
import { MessageCircle, X } from "lucide-react";
import {
  setActiveTicketId,
  startNewChat,
} from "@/lib/mock/chat-widget";
import {
  useActiveTicketId,
  useCustomerSession,
  useCustomerThreads,
} from "@/hooks/use-customer-widget";
import { cn } from "@/lib/utils";
import { WidgetHome } from "./widget-home";
import { WidgetConversation } from "./widget-conversation";

interface ChatWidgetProps {
  brandName?: string;
}

export function ChatWidget({ brandName = "Team Manager" }: ChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [composingNew, setComposingNew] = useState(false);

  const session = useCustomerSession();
  const activeTicketId = useActiveTicketId();
  const threads = useCustomerThreads();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Unread dot: any thread has an admin reply and is not the currently open one
  const hasUnread = threads.some(
    (t) =>
      t.firstResponseAt !== null &&
      t.id !== activeTicketId &&
      t.status !== "closed"
  );

  const handleStartChat = () => {
    setComposingNew(true);
  };

  const handleSendInitial = (body: string): string | null => {
    if (!session) return null;
    const ticket = startNewChat(body);
    setComposingNew(false);
    return ticket.id;
  };

  const handleClose = () => {
    setOpen(false);
    setComposingNew(false);
  };

  if (!mounted) return null;

  const showConversation = activeTicketId !== null || composingNew;

  return (
    <>
      {/* Bubble (always rendered, hides when panel open on mobile) */}
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Close chat" : "Open chat"}
        className={cn(
          "fixed bottom-5 right-5 z-50 flex size-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-all hover:scale-105 hover:shadow-xl active:scale-95",
          open && "rotate-90"
        )}
      >
        {open ? <X className="size-6" /> : <MessageCircle className="size-6" />}
        {!open && hasUnread && (
          <span className="absolute -top-1 -right-1 flex size-3.5 items-center justify-center rounded-full bg-red-500 ring-2 ring-background">
            <span className="size-1.5 rounded-full bg-white" />
          </span>
        )}
      </button>

      {/* Panel */}
      {open && (
        <div
          className={cn(
            "fixed z-50 flex flex-col overflow-hidden rounded-2xl border bg-background shadow-2xl",
            "bottom-24 right-5 w-[calc(100vw-2.5rem)] max-w-sm",
            "h-[min(640px,calc(100vh-8rem))]",
            "sm:bottom-24 sm:right-5"
          )}
          role="dialog"
          aria-label="Chat with support"
        >
          {/* Brand header */}
          <div className="flex items-center justify-between border-b bg-background px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-full bg-primary/15 text-primary">
                <MessageCircle className="size-4" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold tracking-tight">
                  {brandName}
                </p>
                <p className="truncate text-[10px] text-muted-foreground">
                  We typically reply within an hour
                </p>
              </div>
            </div>
            <button
              onClick={handleClose}
              aria-label="Close"
              className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          {/* Body */}
          <div className="flex flex-1 flex-col overflow-hidden">
            {showConversation ? (
              <WidgetConversation
                ticketId={activeTicketId}
                onSendInitial={handleSendInitial}
              />
            ) : (
              <WidgetHome session={session} onStartChat={handleStartChat} />
            )}
          </div>

          {/* Footer */}
          <div className="border-t bg-muted/30 px-4 py-2 text-center text-[10px] text-muted-foreground">
            Powered by {brandName}
          </div>
        </div>
      )}
    </>
  );
}
