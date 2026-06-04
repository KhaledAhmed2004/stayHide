"use client";

import { toast } from "sonner";
import {
  CalendarClock,
  Mail,
  MessageSquare,
  Phone,
  Tag,
  Ticket as TicketIcon,
  Building2,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { TicketStatusBadge } from "./status-badge";
import { PriorityBadge } from "./priority-badge";
import { SlaIndicator } from "./sla-indicator";
import { useSubscriptions } from "@/hooks/use-billing";
import { updateTicket } from "@/lib/mock/support";
import { cn } from "@/lib/utils";
import type {
  Ticket,
  TicketPriority,
  TicketSource,
  TicketStatus,
} from "@/types";

interface TicketPropertiesProps {
  ticket: Ticket;
}

const sourceConfig: Record<
  TicketSource,
  { label: string; icon: React.ElementType }
> = {
  email: { label: "Email", icon: Mail },
  chat: { label: "Live chat", icon: MessageSquare },
  form: { label: "Web form", icon: TicketIcon },
  api: { label: "API", icon: TicketIcon },
  phone: { label: "Phone", icon: Phone },
};

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString(undefined, {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

function formatMoney(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export function TicketProperties({ ticket }: TicketPropertiesProps) {
  const subscriptions = useSubscriptions();
  const customerSub = ticket.customerId
    ? subscriptions.find((s) => s.customerId === ticket.customerId)
    : null;

  const SourceIcon = sourceConfig[ticket.source].icon;

  const handleStatusChange = (next: TicketStatus | null) => {
    if (!next) return;
    updateTicket(ticket.id, { status: next });
    toast.success(`Status changed to ${next}`);
  };

  const handlePriorityChange = (next: TicketPriority | null) => {
    if (!next) return;
    updateTicket(ticket.id, { priority: next });
    toast.success(`Priority set to ${next}`);
  };

  return (
    <div className="space-y-4">
      {/* Properties */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Properties
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <PropertyRow label="Status">
            <Select value={ticket.status} onValueChange={handleStatusChange}>
              <SelectTrigger className="h-8 border-0 bg-transparent p-0 hover:bg-muted/50 focus:ring-0 focus:ring-offset-0 [&>svg]:opacity-50">
                <TicketStatusBadge status={ticket.status} />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="open">Open</SelectItem>
                <SelectItem value="in_progress">In progress</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
                <SelectItem value="closed">Closed</SelectItem>
              </SelectContent>
            </Select>
          </PropertyRow>

          <PropertyRow label="Priority">
            <Select
              value={ticket.priority}
              onValueChange={handlePriorityChange}
            >
              <SelectTrigger className="h-8 border-0 bg-transparent p-0 hover:bg-muted/50 focus:ring-0 focus:ring-offset-0 [&>svg]:opacity-50">
                <PriorityBadge priority={ticket.priority} />
              </SelectTrigger>
              <SelectContent align="end">
                <SelectItem value="urgent">Urgent</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </PropertyRow>

          <Separator />

          <PropertyRow label="Source">
            <span className="inline-flex items-center gap-1.5 text-sm">
              <SourceIcon className="size-3.5 text-muted-foreground" />
              {sourceConfig[ticket.source].label}
            </span>
          </PropertyRow>

          <PropertyRow label="SLA">
            <SlaIndicator
              slaDueAt={ticket.slaDueAt}
              resolved={
                ticket.status === "resolved" || ticket.status === "closed"
              }
            />
          </PropertyRow>

          <PropertyRow label="Created">
            <span className="text-sm text-muted-foreground">
              {formatDate(ticket.createdAt)}
            </span>
          </PropertyRow>
          <PropertyRow label="Updated">
            <span className="text-sm text-muted-foreground">
              {formatDate(ticket.updatedAt)}
            </span>
          </PropertyRow>
          {ticket.firstResponseAt && (
            <PropertyRow label="First response">
              <span className="text-sm text-muted-foreground">
                {formatDate(ticket.firstResponseAt)}
              </span>
            </PropertyRow>
          )}
          {ticket.resolvedAt && (
            <PropertyRow label="Resolved">
              <span className="text-sm text-muted-foreground">
                {formatDate(ticket.resolvedAt)}
              </span>
            </PropertyRow>
          )}

          {ticket.tags.length > 0 && (
            <>
              <Separator />
              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">
                  Tags
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {ticket.tags.map((tag) => (
                    <Badge
                      key={tag}
                      variant="outline"
                      className="text-[11px] font-medium"
                    >
                      <Tag className="mr-1 size-2.5" />
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Customer context */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            Customer
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <Avatar className="size-10 border">
              <AvatarFallback className="bg-muted text-xs font-semibold text-muted-foreground">
                {getInitials(ticket.requesterName)}
              </AvatarFallback>
            </Avatar>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold leading-tight">
                {ticket.requesterName}
              </p>
              <a
                href={`mailto:${ticket.requesterEmail}`}
                className="text-xs text-primary hover:underline"
              >
                {ticket.requesterEmail}
              </a>
              {ticket.requesterCompany && (
                <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                  <Building2 className="size-3" />
                  {ticket.requesterCompany}
                </p>
              )}
            </div>
          </div>

          {customerSub && (
            <>
              <Separator />
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Plan</span>
                  <Badge
                    variant="outline"
                    className={cn(
                      "font-semibold capitalize px-2 py-0.5 rounded-full",
                      customerSub.plan === "enterprise"
                        ? "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300"
                        : customerSub.plan === "professional"
                        ? "bg-primary/15 text-primary"
                        : "bg-muted"
                    )}
                  >
                    {customerSub.plan}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Status</span>
                  <span className="text-sm font-medium capitalize">
                    {customerSub.status.replace("_", " ")}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">MRR</span>
                  <span className="text-sm font-semibold tabular-nums">
                    {formatMoney(customerSub.mrr)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Seats</span>
                  <span className="text-sm font-medium tabular-nums">
                    {customerSub.seats}
                  </span>
                </div>
                {customerSub.startedAt && (
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Customer since
                    </span>
                    <span className="text-sm text-muted-foreground inline-flex items-center gap-1">
                      <CalendarClock className="size-3" />
                      {new Date(customerSub.startedAt).toLocaleDateString(
                        undefined,
                        { month: "short", year: "numeric" }
                      )}
                    </span>
                  </div>
                )}
              </div>
              <Link
                href="/billing"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                View billing details
                <ExternalLink className="size-3" />
              </Link>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function PropertyRow({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <div className="min-w-0">{children}</div>
    </div>
  );
}
