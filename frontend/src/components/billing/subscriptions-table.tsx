"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Ban,
  Clock,
  Copy,
  Download,
  MoreHorizontal,
  Pause,
  Pencil,
  Play,
  RotateCcw,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";
import {
  cancelSubscription,
  pauseSubscription,
  resumeSubscription,
  retryPayment,
} from "@/lib/mock/billing";
import type {
  CustomerSubStatus,
  CustomerSubscription,
  PlanTier,
} from "@/types";

interface SubscriptionsTableProps {
  subscriptions: CustomerSubscription[];
  onSelect: (sub: CustomerSubscription) => void;
}

const PAGE_SIZE = 10;

const statusStyles: Record<
  CustomerSubStatus,
  { label: string; className: string }
> = {
  active: {
    label: "Active",
    className:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  },
  trialing: {
    label: "Trial",
    className:
      "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  },
  past_due: {
    label: "Past due",
    className:
      "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-800",
  },
  paused: {
    label: "Paused",
    className:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  },
  canceled: {
    label: "Canceled",
    className:
      "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-700",
  },
};

const planStyles: Record<PlanTier, string> = {
  free: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300",
  starter: "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300",
  professional:
    "bg-primary/15 text-primary dark:text-primary-foreground dark:bg-primary/25",
  enterprise:
    "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300",
};

const planLabel: Record<PlanTier, string> = {
  free: "Free",
  starter: "Starter",
  professional: "Professional",
  enterprise: "Enterprise",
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

function formatMoney(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

function formatDate(iso: string | null): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function SubscriptionsTable({
  subscriptions,
  onSelect,
}: SubscriptionsTableProps) {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<CustomerSubStatus | "all">(
    "all"
  );
  const [planFilter, setPlanFilter] = useState<PlanTier | "all">("all");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return subscriptions.filter((s) => {
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      if (planFilter !== "all" && s.plan !== planFilter) return false;
      if (!q) return true;
      return (
        s.customerName.toLowerCase().includes(q) ||
        s.customerEmail.toLowerCase().includes(q) ||
        (s.companyName ?? "").toLowerCase().includes(q)
      );
    });
  }, [subscriptions, search, statusFilter, planFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const paged = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  const hasFilters =
    search.trim() !== "" || statusFilter !== "all" || planFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setPlanFilter("all");
    setPage(1);
  };

  const handleExport = () => {
    const rows = [
      ["Customer", "Email", "Company", "Plan", "Status", "MRR", "Seats", "Cycle", "Started", "Renews"],
      ...filtered.map((s) => [
        s.customerName,
        s.customerEmail,
        s.companyName ?? "",
        s.plan,
        s.status,
        s.mrr.toString(),
        s.seats.toString(),
        s.cycle,
        s.startedAt,
        s.renewsAt ?? "",
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `subscriptions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length} subscriptions`);
  };

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle>Subscriptions</CardTitle>
          <CardDescription>
            {subscriptions.length} total &middot; managing customer plans, trials, and renewals
          </CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleExport}
          disabled={filtered.length === 0}
          className="h-9"
        >
          <Download className="mr-1.5 size-3.5" />
          Export CSV
        </Button>
      </CardHeader>

      <CardContent className="p-0">
        {/* Filters */}
        <div className="flex flex-col gap-2 border-t px-6 py-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search by customer, email, or company..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="h-9 pl-9"
            />
          </div>
          <Select
            value={planFilter}
            onValueChange={(v) => {
              setPlanFilter(v as PlanTier | "all");
              setPage(1);
            }}
          >
            <SelectTrigger className="h-9 w-full sm:w-40">
              <SelectValue placeholder="All plans" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All plans</SelectItem>
              <SelectItem value="free">Free</SelectItem>
              <SelectItem value="starter">Starter</SelectItem>
              <SelectItem value="professional">Professional</SelectItem>
              <SelectItem value="enterprise">Enterprise</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={statusFilter}
            onValueChange={(v) => {
              setStatusFilter(v as CustomerSubStatus | "all");
              setPage(1);
            }}
          >
            <SelectTrigger className="h-9 w-full sm:w-40">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All statuses</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="trialing">Trialing</SelectItem>
              <SelectItem value="past_due">Past due</SelectItem>
              <SelectItem value="paused">Paused</SelectItem>
              <SelectItem value="canceled">Canceled</SelectItem>
            </SelectContent>
          </Select>
          {hasFilters && (
            <Button
              variant="ghost"
              onClick={resetFilters}
              className="h-9"
              size="sm"
            >
              <X className="mr-1.5 size-3.5" />
              Clear
            </Button>
          )}
        </div>

        {paged.length === 0 ? (
          <div className="py-16 text-center text-sm text-muted-foreground">
            No subscriptions match your filters.
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-muted/30">
              <TableRow className="hover:bg-transparent">
                <TableHead>Customer</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">MRR</TableHead>
                <TableHead className="text-right">Seats</TableHead>
                <TableHead>Renewal / Trial</TableHead>
                <TableHead className="w-10" />
              </TableRow>
            </TableHeader>
            <TableBody>
              {paged.map((s) => {
                const status = statusStyles[s.status];
                const renewsLabel = s.trialEndsAt
                  ? `Trial ends ${formatDate(s.trialEndsAt)}`
                  : s.status === "canceled"
                  ? `Canceled ${formatDate(s.canceledAt)}`
                  : s.renewsAt
                  ? `Renews ${formatDate(s.renewsAt)}`
                  : "—";
                return (
                  <TableRow
                    key={s.id}
                    onClick={() => onSelect(s)}
                    className="cursor-pointer hover:bg-muted/40 transition-colors"
                  >
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-9 border">
                          <AvatarFallback className="bg-muted text-xs font-semibold text-muted-foreground">
                            {getInitials(s.customerName)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold leading-tight">
                            {s.customerName}
                          </p>
                          <p className="truncate text-xs text-muted-foreground">
                            {s.companyName ?? s.customerEmail}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn(
                          "font-semibold px-2 py-0.5 rounded-full border-transparent whitespace-nowrap",
                          planStyles[s.plan]
                        )}
                      >
                        {planLabel[s.plan]}
                      </Badge>
                      <p className="mt-0.5 text-[11px] text-muted-foreground capitalize">
                        {s.cycle}
                      </p>
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="outline"
                        className={cn(
                          "font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap",
                          status.className
                        )}
                      >
                        <span className="mr-1.5 size-1.5 rounded-full bg-current" />
                        {status.label}
                      </Badge>
                      {s.status === "past_due" && s.paymentRetryCount > 0 && (
                        <p className="mt-0.5 text-[11px] font-medium text-red-600 dark:text-red-400">
                          Retry #{s.paymentRetryCount}
                        </p>
                      )}
                    </TableCell>
                    <TableCell className="text-right font-semibold tabular-nums">
                      {formatMoney(s.mrr)}
                      <p className="text-[11px] font-normal text-muted-foreground">
                        /mo
                      </p>
                    </TableCell>
                    <TableCell className="text-right text-sm tabular-nums">
                      {s.seats}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {renewsLabel}
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <RowActions sub={s} onView={() => onSelect(s)} />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        )}

        {filtered.length > 0 && (
          <div className="flex flex-col gap-3 border-t px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              <span className="font-medium text-foreground">{pageStart + 1}</span>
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
      </CardContent>
    </Card>
  );
}

function RowActions({
  sub,
  onView,
}: {
  sub: CustomerSubscription;
  onView: () => void;
}) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label={`Actions for ${sub.customerName}`}
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "size-8 rounded-full"
        )}
      >
        <MoreHorizontal className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuGroup>
          <DropdownMenuItem onClick={onView} className="cursor-pointer">
            <Pencil className="mr-2 size-4 text-muted-foreground" />
            View &amp; manage
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              navigator.clipboard.writeText(sub.customerEmail);
              toast.success("Email copied");
            }}
            className="cursor-pointer"
          >
            <Copy className="mr-2 size-4 text-muted-foreground" />
            Copy email
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {sub.status === "past_due" && (
            <DropdownMenuItem
              onClick={() => {
                retryPayment(sub.id);
                toast.success(`Retried payment for ${sub.customerName}`);
              }}
              className="cursor-pointer"
            >
              <RotateCcw className="mr-2 size-4 text-muted-foreground" />
              Retry payment
            </DropdownMenuItem>
          )}
          {sub.status === "active" && (
            <DropdownMenuItem
              onClick={() => {
                pauseSubscription(sub.id);
                toast.success(`${sub.customerName} paused`);
              }}
              className="cursor-pointer"
            >
              <Pause className="mr-2 size-4 text-muted-foreground" />
              Pause
            </DropdownMenuItem>
          )}
          {sub.status === "paused" && (
            <DropdownMenuItem
              onClick={() => {
                resumeSubscription(sub.id);
                toast.success(`${sub.customerName} resumed`);
              }}
              className="cursor-pointer"
            >
              <Play className="mr-2 size-4 text-muted-foreground" />
              Resume
            </DropdownMenuItem>
          )}
          {sub.status === "trialing" && (
            <DropdownMenuItem
              onClick={() =>
                toast.info(
                  `Extend trial — open customer details to add days`
                )
              }
              className="cursor-pointer"
            >
              <Clock className="mr-2 size-4 text-muted-foreground" />
              Extend trial
            </DropdownMenuItem>
          )}
        </DropdownMenuGroup>
        {sub.status !== "canceled" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                cancelSubscription(sub.id);
                toast.success(`${sub.customerName} canceled`);
              }}
              className="text-destructive focus:text-destructive cursor-pointer"
            >
              <Ban className="mr-2 size-4" />
              Cancel subscription
            </DropdownMenuItem>
          </>
        )}
        {sub.status === "canceled" && (
          <>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={() => {
                resumeSubscription(sub.id);
                toast.success(`${sub.customerName} reactivated`);
              }}
              className="cursor-pointer"
            >
              <RotateCcw className="mr-2 size-4 text-muted-foreground" />
              Reactivate
            </DropdownMenuItem>
          </>
        )}
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={() =>
            toast.info("Hard delete is disabled. Cancel first, then archive.")
          }
          className="cursor-not-allowed opacity-60"
        >
          <Trash2 className="mr-2 size-4" />
          Delete account
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
