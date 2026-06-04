"use client";

import { useRef, useState } from "react";
import { toast } from "sonner";
import { Lock, Mail, Send } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { addMessage, updateTicket } from "@/lib/mock/support";
import { cn } from "@/lib/utils";
import type { TicketStatus } from "@/types";

interface TicketReplyFormProps {
  ticketId: string;
  currentStatus: TicketStatus;
  agentName: string;
  quickReplyMode?: boolean;
}

type ReplyType = "agent" | "internal_note";

const QUICK_TEMPLATES = [
  {
    label: "Acknowledge",
    body: "Hi {name},\n\nThanks for reaching out. I'm looking into this now and will get back to you shortly.\n\nBest,\n{agent}",
  },
  {
    label: "Need more info",
    body: "Hi {name},\n\nTo help debug this, could you share:\n- The exact error message\n- Browser and OS version\n- Steps to reproduce\n\nOnce I have those I can dig in.\n\nThanks!\n{agent}",
  },
  {
    label: "Resolved",
    body: "Hi {name},\n\nThis should be resolved now — please give it a try and let me know if you hit any issues.\n\nClosing this for now, but feel free to re-open if needed.\n\nBest,\n{agent}",
  },
];

export function TicketReplyForm({
  ticketId,
  currentStatus,
  agentName,
  quickReplyMode = false,
}: TicketReplyFormProps) {
  const [type, setType] = useState<ReplyType>("agent");
  const [body, setBody] = useState("");
  const [postStatus, setPostStatus] = useState<TicketStatus | "no_change">(
    "no_change"
  );
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const handleTemplate = (template: (typeof QUICK_TEMPLATES)[number]) => {
    const filled = template.body
      .replace("{name}", "there")
      .replace("{agent}", agentName);
    setBody(filled);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!body.trim()) {
      toast.error("Reply cannot be empty");
      return;
    }

    setSubmitting(true);
    try {
      addMessage({
        ticketId,
        type,
        authorName: agentName,
        body,
      });

      if (postStatus !== "no_change" && postStatus !== currentStatus) {
        updateTicket(ticketId, { status: postStatus });
      }

      toast.success(
        type === "internal_note" ? "Internal note added" : "Reply sent"
      );
      setBody("");
      setPostStatus("no_change");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to send");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card
      className={cn(
        "overflow-hidden",
        type === "internal_note" &&
          "border-amber-200/70 bg-amber-50/30 dark:border-amber-800/50 dark:bg-amber-950/10"
      )}
    >
      <form ref={formRef} onSubmit={handleSubmit}>
        {/* Reply type toggle */}
        <div className="flex items-center gap-1 border-b bg-muted/30 px-2 py-1.5">
          <button
            type="button"
            onClick={() => setType("agent")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors",
              type === "agent"
                ? "bg-background text-foreground shadow-sm ring-1 ring-border"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Mail className="size-3" />
            Reply to customer
          </button>
          <button
            type="button"
            onClick={() => setType("internal_note")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors",
              type === "internal_note"
                ? "bg-amber-500/15 text-amber-700 ring-1 ring-amber-500/30 dark:text-amber-400"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Lock className="size-3" />
            Internal note
          </button>

          {/* Templates (only for customer replies) */}
          {type === "agent" && (
            <div className="ml-auto flex items-center gap-1">
              <span className="text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
                Templates:
              </span>
              {QUICK_TEMPLATES.map((tpl) => (
                <button
                  key={tpl.label}
                  type="button"
                  onClick={() => handleTemplate(tpl)}
                  className="rounded-md px-2 py-0.5 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  {tpl.label}
                </button>
              ))}
            </div>
          )}
        </div>

        <Textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          onKeyDown={(e) => {
            if (
              quickReplyMode &&
              type === "agent" &&
              e.key === "Enter" &&
              !e.shiftKey
            ) {
              e.preventDefault();
              formRef.current?.requestSubmit();
            }
          }}
          placeholder={
            type === "internal_note"
              ? "Add an internal note (only visible to your team)..."
              : quickReplyMode
              ? "Type your reply — press Enter to send..."
              : "Type your reply to the customer..."
          }
          rows={quickReplyMode ? 3 : 5}
          className="resize-none border-0 rounded-none focus-visible:ring-0 focus-visible:ring-offset-0"
        />

        <div className="flex flex-col gap-3 border-t bg-muted/20 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground">
              After send:
            </span>
            <Select
              value={postStatus}
              onValueChange={(v) => setPostStatus(v as TicketStatus | "no_change")}
            >
              <SelectTrigger className="h-8 w-44 text-xs">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="no_change">Keep current status</SelectItem>
                <SelectItem value="in_progress">Mark in progress</SelectItem>
                <SelectItem value="pending">Mark pending</SelectItem>
                <SelectItem value="resolved">Mark resolved</SelectItem>
                <SelectItem value="closed">Mark closed</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button
            type="submit"
            disabled={submitting || !body.trim()}
            className="h-9"
          >
            <Send className="mr-1.5 size-3.5" />
            {submitting
              ? "Sending..."
              : type === "internal_note"
              ? "Add note"
              : "Send reply"}
          </Button>
        </div>
      </form>
    </Card>
  );
}
