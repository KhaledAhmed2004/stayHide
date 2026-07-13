"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Inbox,
  Mail,
  MailOpen,
  MessageSquare,
  Phone,
  Search,
  Ticket as TicketIcon,
  X,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { TicketStatusBadge } from "@/components/support/status-badge";
import { PriorityBadge } from "@/components/support/priority-badge";
import { SlaIndicator } from "@/components/support/sla-indicator";
import { adminService, type SupportTicketStatsData } from "@/services/admin.service";
import { useTickets } from "@/hooks/use-support";
import { bulkUpdateStatus } from "@/lib/mock/support";
import { cn } from "@/lib/utils";
import type {
  Ticket,
  TicketPriority,
  TicketSource,
  TicketStatus,
} from "@/types";

type FilterTab =
  | "all"
  | "awaiting_reply"
  | "open"
  | "in_progress"
  | "pending"
  | "resolved";
type PriorityFilter = "all" | TicketPriority;
type SourceFilter = "all" | TicketSource;

const PAGE_SIZE = 12;

const sourceIcon: Record<TicketSource, React.ElementType> = {
  email: Mail,
  chat: MessageSquare,
  form: TicketIcon,
  api: TicketIcon,
  phone: Phone,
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

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  if (day < 30) return `${day}d ago`;
  return `${Math.floor(day / 30)}mo ago`;
}

export default function SupportInboxPage() {
  const router = useRouter();
  const tickets = useTickets();
  const [stats, setStats] = useState<SupportTicketStatsData | null>(null);

  useEffect(() => {
    adminService.getSupportTicketStats().then((res) => {
      if (res.success) {
        setStats(res.data);
      }
    });
  }, []);

  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<FilterTab>("all");
  const [priorityFilter, setPriorityFilter] = useState<PriorityFilter>("all");
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tickets.filter((t) => {
      const isResolved = t.status === "resolved" || t.status === "closed";
      if (
        tab === "awaiting_reply" &&
        (isResolved ||
          (!t.hasUnreadCustomerReply && t.firstResponseAt !== null))
      )
        return false;
      if (tab === "open" && t.status !== "open") return false;
      if (tab === "in_progress" && t.status !== "in_progress") return false;
      if (tab === "pending" && t.status !== "pending") return false;
      if (tab === "resolved" && !isResolved) return false;
      if (priorityFilter !== "all" && t.priority !== priorityFilter)
        return false;
      if (sourceFilter !== "all" && t.source !== sourceFilter) return false;
      if (!q) return true;
      return (
        t.subject.toLowerCase().includes(q) ||
        t.requesterName.toLowerCase().includes(q) ||
        t.requesterEmail.toLowerCase().includes(q) ||
        (t.requesterCompany ?? "").toLowerCase().includes(q) ||
        t.id.toLowerCase().includes(q) ||
        t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    });
  }, [tickets, search, tab, priorityFilter, sourceFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const paged = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  const allOnPageSelected =
    paged.length > 0 && paged.every((t) => selected.has(t.id));
  const someOnPageSelected = paged.some((t) => selected.has(t.id));

  const hasFilters =
    search.trim() !== "" ||
    tab !== "all" ||
    priorityFilter !== "all" ||
    sourceFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setTab("all");
    setPriorityFilter("all");
    setSourceFilter("all");
    setPage(1);
  };

  const toggleRow = (id: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAllOnPage = () => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (allOnPageSelected) {
        paged.forEach((t) => next.delete(t.id));
      } else {
        paged.forEach((t) => next.add(t.id));
      }
      return next;
    });
  };

  const handleBulkStatus = (status: TicketStatus) => {
    const ids = Array.from(selected);
    const n = bulkUpdateStatus(ids, status);
    setSelected(new Set());
    toast.success(`${n} ticket${n === 1 ? "" : "s"} updated to ${status}`);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Support tickets
          </h1>
          <p className="text-muted-foreground mt-1">
            Customer support inbox — manage conversations and SLAs.
          </p>
        </div>
        <Link
          href="/demo-chat"
          target="_blank"
          className="inline-flex items-center gap-1.5 rounded-md border bg-background px-3 py-2 text-xs font-semibold hover:bg-muted transition-colors"
        >
          <MessageSquare className="size-3.5" />
          Open customer chat demo
        </Link>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Open"
          value={stats ? stats.openTickets.new + stats.openTickets.active + stats.openTickets.pending : 0}
          hint={stats ? `${stats.openTickets.new} new · ${stats.openTickets.active} active · ${stats.openTickets.pending} pending` : "Loading..."}
          icon={Inbox}
          tone="blue"
        />
        <StatCard
          title="Awaiting your reply"
          value={stats?.awaitingReply ?? 0}
          hint={
            (stats?.awaitingReply ?? 0) > 0
              ? "Customer is waiting"
              : "Inbox is caught up"
          }
          icon={MailOpen}
          tone={(stats?.awaitingReply ?? 0) > 0 ? "amber" : "emerald"}
        />
        <StatCard
          title="SLA breaching"
          value={stats?.slaBreaching ?? 0}
          hint={
            (stats?.slaBreaching ?? 0) > 0
              ? "Requires immediate attention"
              : "All within target"
          }
          icon={AlertTriangle}
          tone={(stats?.slaBreaching ?? 0) > 0 ? "red" : "emerald"}
        />
        <StatCard
          title="Avg first response"
          value={`${(stats?.avgFirstResponseHours ?? 0).toFixed(1)}h`}
          hint={`Resolution: ${(stats?.avgResolutionHours ?? 0).toFixed(1)}h avg`}
          icon={Clock}
          tone="violet"
        />
      </div>

      {/* Tabs + filters */}
      <div className="flex flex-col gap-4">
        <Tabs
          value={tab}
          onValueChange={(v) => {
            setTab(v as FilterTab);
            setPage(1);
          }}
        >
          <TabsList>
            <TabsTrigger value="all">All ({stats?.total ?? 0})</TabsTrigger>
            <TabsTrigger value="awaiting_reply">
              Awaiting reply ({stats?.awaitingReply ?? 0})
            </TabsTrigger>
            <TabsTrigger value="open">Open ({stats?.openTickets.new ?? 0})</TabsTrigger>
            <TabsTrigger value="in_progress">
              In progress ({stats?.openTickets.active ?? 0})
            </TabsTrigger>
            <TabsTrigger value="pending">Pending ({stats?.openTickets.pending ?? 0})</TabsTrigger>
            <TabsTrigger value="resolved">
              Resolved ({(stats?.byStatus.RESOLVED ?? stats?.byStatus.resolved) ?? 0})
            </TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search subject, customer, ticket ID, or tag..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="h-10 pl-9"
            />
          </div>
          <Select
            value={priorityFilter}
            onValueChange={(v) => {
              setPriorityFilter((v ?? "all") as PriorityFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-40">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All priorities</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={sourceFilter}
            onValueChange={(v) => {
              setSourceFilter((v ?? "all") as SourceFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-36">
              <SelectValue placeholder="Source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All sources</SelectItem>
              <SelectItem value="email">Email</SelectItem>
              <SelectItem value="chat">Chat</SelectItem>
              <SelectItem value="form">Web form</SelectItem>
              <SelectItem value="api">API</SelectItem>
              <SelectItem value="phone">Phone</SelectItem>
            </SelectContent>
          </Select>
          {hasFilters && (
            <Button variant="ghost" onClick={resetFilters} className="h-10">
              <X className="mr-2 size-4" />
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Bulk actions */}
      {selected.size > 0 && (
        <div className="flex flex-col gap-2 rounded-lg border border-primary/30 bg-primary/5 px-4 py-2.5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium">
            <span className="font-semibold">{selected.size}</span> ticket
            {selected.size === 1 ? "" : "s"} selected
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkStatus("in_progress")}
            >
              Mark in progress
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkStatus("pending")}
            >
              Mark pending
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => handleBulkStatus("resolved")}
            >
              <CheckCircle2 className="mr-1.5 size-3.5" />
              Resolve
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSelected(new Set())}
            >
              Clear
            </Button>
          </div>
        </div>
      )}

      {/* Tickets table */}
      <Card className="overflow-hidden">
        <CardContent className="p-0">
          {paged.length === 0 ? (
            <EmptyState hasFilters={hasFilters} onClear={resetFilters} />
          ) : (
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow className="hover:bg-transparent">
                  <TableHead className="w-10 pl-4">
                    <Checkbox
                      checked={allOnPageSelected}
                      indeterminate={
                        !allOnPageSelected && someOnPageSelected
                      }
                      onCheckedChange={toggleAllOnPage}
                      aria-label="Select all on page"
                    />
                  </TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead>SLA</TableHead>
                  <TableHead>Updated</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paged.map((t) => (
                  <TicketRow
                    key={t.id}
                    ticket={t}
                    selected={selected.has(t.id)}
                    onSelect={() => toggleRow(t.id)}
                    onClick={() => router.push(`/support/${t.id}`)}
                  />
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>

        {filtered.length > 0 && (
          <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">
                {pageStart + 1}
              </span>
              –
              <span className="font-medium text-foreground">
                {Math.min(pageStart + PAGE_SIZE, filtered.length)}
              </span>{" "}
              of{" "}
              <span className="font-medium text-foreground">
                {filtered.length}
              </span>
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="h-8"
              >
                Previous
              </Button>
              <span className="text-xs text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="h-8"
              >
                Next
              </Button>
            </div>
          </div>
        )}
      </Card>
    </div>
  );
}

function TicketRow({
  ticket,
  selected,
  onSelect,
  onClick,
}: {
  ticket: Ticket;
  selected: boolean;
  onSelect: () => void;
  onClick: () => void;
}) {
  const SourceIcon = sourceIcon[ticket.source];
  return (
    <TableRow
      data-state={selected ? "selected" : undefined}
      onClick={onClick}
      className="cursor-pointer hover:bg-muted/40 transition-colors"
    >
      <TableCell className="pl-4" onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={selected}
          onCheckedChange={onSelect}
          aria-label={`Select ticket ${ticket.id}`}
        />
      </TableCell>
      <TableCell className="max-w-xl">
        <div className="flex items-start gap-2.5">
          <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-muted-foreground">
            <SourceIcon className="size-3.5" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  "truncate text-sm leading-tight",
                  ticket.hasUnreadCustomerReply
                    ? "font-bold text-foreground"
                    : "font-medium text-foreground/90"
                )}
              >
                {ticket.subject}
              </span>
              {ticket.hasUnreadCustomerReply && (
                <span
                  aria-label="New reply"
                  className="size-1.5 shrink-0 rounded-full bg-primary"
                />
              )}
            </div>
            <p className="mt-0.5 text-xs text-muted-foreground">
              <span className="font-mono">{ticket.id}</span>
              <span className="mx-1.5">·</span>
              {ticket.messageCount} messages
              {ticket.tags.length > 0 && (
                <>
                  <span className="mx-1.5">·</span>
                  {ticket.tags.slice(0, 2).map((tag, i) => (
                    <span
                      key={tag}
                      className="inline-block rounded bg-muted px-1.5 py-0.5 text-[10px] font-medium"
                    >
                      {i > 0 && " "}
                      {tag}
                    </span>
                  ))}
                </>
              )}
            </p>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-2 min-w-0">
          <Avatar className="size-7 border">
            <AvatarFallback className="bg-muted text-[10px] font-semibold text-muted-foreground">
              {getInitials(ticket.requesterName)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <p className="truncate text-sm font-medium leading-tight">
              {ticket.requesterName}
            </p>
            <p className="truncate text-[11px] text-muted-foreground">
              {ticket.requesterCompany ?? ticket.requesterEmail}
            </p>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <TicketStatusBadge status={ticket.status} />
      </TableCell>
      <TableCell>
        <PriorityBadge priority={ticket.priority} />
      </TableCell>
      <TableCell>
        <SlaIndicator
          slaDueAt={ticket.slaDueAt}
          resolved={
            ticket.status === "resolved" || ticket.status === "closed"
          }
          compact
        />
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {relativeTime(ticket.updatedAt)}
      </TableCell>
    </TableRow>
  );
}

function StatCard({
  title,
  value,
  hint,
  icon: Icon,
  tone,
}: {
  title: string;
  value: number | string;
  hint: string;
  icon: React.ElementType;
  tone: "blue" | "emerald" | "amber" | "red" | "violet";
}) {
  const tones = {
    blue: {
      wrap: "from-blue-500/10 to-blue-500/5 ring-blue-500/20",
      title: "text-blue-700 dark:text-blue-300",
      iconBg: "bg-blue-500/20",
      icon: "text-blue-600 dark:text-blue-400",
      hint: "text-blue-600/70 dark:text-blue-400/70",
    },
    emerald: {
      wrap: "from-emerald-500/10 to-emerald-500/5 ring-emerald-500/20",
      title: "text-emerald-700 dark:text-emerald-300",
      iconBg: "bg-emerald-500/20",
      icon: "text-emerald-600 dark:text-emerald-400",
      hint: "text-emerald-600/70 dark:text-emerald-400/70",
    },
    amber: {
      wrap: "from-amber-500/10 to-amber-500/5 ring-amber-500/20",
      title: "text-amber-700 dark:text-amber-300",
      iconBg: "bg-amber-500/20",
      icon: "text-amber-600 dark:text-amber-400",
      hint: "text-amber-600/70 dark:text-amber-400/70",
    },
    red: {
      wrap: "from-red-500/10 to-red-500/5 ring-red-500/20",
      title: "text-red-700 dark:text-red-300",
      iconBg: "bg-red-500/20",
      icon: "text-red-600 dark:text-red-400",
      hint: "text-red-600/70 dark:text-red-400/70",
    },
    violet: {
      wrap: "from-violet-500/10 to-violet-500/5 ring-violet-500/20",
      title: "text-violet-700 dark:text-violet-300",
      iconBg: "bg-violet-500/20",
      icon: "text-violet-600 dark:text-violet-400",
      hint: "text-violet-600/70 dark:text-violet-400/70",
    },
  } as const;
  const t = tones[tone];

  return (
    <Card
      className={cn(
        "border-none bg-linear-to-br shadow-none ring-1",
        t.wrap
      )}
    >
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle
          className={cn(
            "text-xs font-semibold uppercase tracking-wide",
            t.title
          )}
        >
          {title}
        </CardTitle>
        <div className={cn("p-2 rounded-lg", t.iconBg)}>
          <Icon className={cn("size-4", t.icon)} />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold tracking-tight">{value}</div>
        <div className={cn("flex items-center mt-1 text-xs", t.hint)}>
          <span className="font-medium">{hint}</span>
        </div>
      </CardContent>
    </Card>
  );
}

function EmptyState({
  hasFilters,
  onClear,
}: {
  hasFilters: boolean;
  onClear: () => void;
}) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-center">
      <div className="flex size-14 items-center justify-center rounded-full bg-muted">
        <Inbox className="size-7 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold">
          {hasFilters ? "No tickets match your filters" : "Inbox is empty"}
        </p>
        <p className="text-sm text-muted-foreground max-w-sm">
          {hasFilters
            ? "Adjust filters or search to find tickets."
            : "Customer support tickets will appear here as they come in."}
        </p>
      </div>
      {hasFilters && (
        <Button variant="outline" onClick={onClear}>
          Clear filters
        </Button>
      )}
    </div>
  );
}
