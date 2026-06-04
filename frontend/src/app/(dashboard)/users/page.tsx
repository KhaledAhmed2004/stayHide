"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  AlertTriangle,
  Ban,
  CheckCircle2,
  CircleDollarSign,
  Download,
  Flag,
  Heart,
  MoreHorizontal,
  Pencil,
  Search,
  Sparkles,
  Trash2,
  UserCheck,
  Users as UsersIcon,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { UserFormModal } from "@/components/users/user-form-modal";
import { UserDetailsSheet } from "@/components/users/user-details-sheet";
import {
  ageFromDob,
  engagementLabels,
  engagementStyles,
  getInitials,
  planLabels,
  relativeTime,
  subscriptionStatusLabels,
  subscriptionStatusStyles,
  trialDaysLeft,
} from "@/components/users/utils";
import { useUsers } from "@/hooks/use-users";
import {
  cancelSubscription,
  deleteManyUsers,
  deleteUser,
  reactivateSubscription,
  setStatusMany,
  updateUser,
} from "@/lib/mock/users";
import { cn } from "@/lib/utils";
import type {
  EngagementLevel,
  ManagedUser,
  ManagedUserStatus,
  SubscriptionStatus,
} from "@/types";

type FilterTab =
  | "all"
  | "active"
  | "trialing"
  | "trial_ending"
  | "past_due"
  | "cancelled"
  | "free";

type EngagementFilter = "all" | EngagementLevel;
type SubStatusFilter = "all" | SubscriptionStatus;

const PAGE_SIZE = 12;

function formatMoney(n: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(n);
}

export default function UsersPage() {
  const users = useUsers();

  const [search, setSearch] = useState("");
  const [tab, setTab] = useState<FilterTab>("all");
  const [engagementFilter, setEngagementFilter] =
    useState<EngagementFilter>("all");
  const [subStatusFilter, setSubStatusFilter] =
    useState<SubStatusFilter>("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const [editTarget, setEditTarget] = useState<ManagedUser | undefined>();
  const [editOpen, setEditOpen] = useState(false);
  const [detailsTarget, setDetailsTarget] = useState<ManagedUser | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ManagedUser | null>(null);
  const [bulkDeleteOpen, setBulkDeleteOpen] = useState(false);

  const stats = useMemo(() => {
    const total = users.length;
    const activePaying = users.filter(
      (u) => u.subscriptionStatus === "active"
    ).length;
    const trial = users.filter(
      (u) => u.subscriptionStatus === "trialing"
    ).length;
    const trialEndingSoon = users.filter((u) => {
      if (u.subscriptionStatus !== "trialing") return false;
      const days = trialDaysLeft(u.trialEndsAt);
      return days !== null && days <= 2 && days >= 0;
    }).length;
    const atRisk = users.filter(
      (u) => u.engagement === "at_risk" || u.engagement === "low"
    ).length;
    const mrr = users.reduce((sum, u) => sum + u.mrr, 0);
    const cancelledThisMonth = users.filter(
      (u) =>
        u.cancelledAt &&
        Date.now() - new Date(u.cancelledAt).getTime() < 30 * 24 * 3600 * 1000
    ).length;
    const trialUsers = users.filter(
      (u) =>
        u.subscriptionStatus === "trialing" ||
        (u.subscribedAt &&
          new Date(u.subscribedAt).getTime() > Date.now() - 30 * DAY)
    );
    const conversionRate =
      trialUsers.length > 0
        ? Math.round(
            (users.filter(
              (u) =>
                u.subscriptionStatus === "active" &&
                u.subscribedAt &&
                new Date(u.subscribedAt).getTime() > Date.now() - 30 * DAY
            ).length /
              Math.max(1, trialUsers.length)) *
              100
          )
        : 0;
    return {
      total,
      activePaying,
      trial,
      trialEndingSoon,
      atRisk,
      mrr,
      cancelledThisMonth,
      conversionRate,
    };
  }, [users]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return users.filter((u) => {
      const sub = u.subscriptionStatus;
      switch (tab) {
        case "all":
          break;
        case "active":
          if (sub !== "active") return false;
          break;
        case "trialing":
          if (sub !== "trialing") return false;
          break;
        case "trial_ending": {
          if (sub !== "trialing") return false;
          const days = trialDaysLeft(u.trialEndsAt);
          if (days === null || days > 2 || days < 0) return false;
          break;
        }
        case "past_due":
          if (sub !== "past_due") return false;
          break;
        case "cancelled":
          if (sub !== "cancelled") return false;
          break;
        case "free":
          if (sub !== "free") return false;
          break;
      }

      if (engagementFilter !== "all" && u.engagement !== engagementFilter)
        return false;
      if (
        subStatusFilter !== "all" &&
        u.subscriptionStatus !== subStatusFilter
      )
        return false;

      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.location ?? "").toLowerCase().includes(q) ||
        u.conditions.some((c) => c.toLowerCase().includes(q))
      );
    });
  }, [users, search, tab, engagementFilter, subStatusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageStart = (currentPage - 1) * PAGE_SIZE;
  const paged = filtered.slice(pageStart, pageStart + PAGE_SIZE);

  const allOnPageSelected =
    paged.length > 0 && paged.every((u) => selected.has(u.id));
  const someOnPageSelected = paged.some((u) => selected.has(u.id));

  const hasFilters =
    search.trim() !== "" ||
    tab !== "all" ||
    engagementFilter !== "all" ||
    subStatusFilter !== "all";

  const resetFilters = () => {
    setSearch("");
    setTab("all");
    setEngagementFilter("all");
    setSubStatusFilter("all");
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
        paged.forEach((u) => next.delete(u.id));
      } else {
        paged.forEach((u) => next.add(u.id));
      }
      return next;
    });
  };

  const openEdit = (u: ManagedUser) => {
    setEditTarget(u);
    setEditOpen(true);
    setDetailsTarget(null);
  };

  const handleToggleSuspend = (u: ManagedUser) => {
    const next: ManagedUserStatus =
      u.status === "suspended" ? "active" : "suspended";
    updateUser(u.id, { status: next });
    toast.success(
      next === "suspended" ? `${u.name} suspended` : `${u.name} reactivated`
    );
  };

  const handleToggleFlag = (u: ManagedUser) => {
    updateUser(u.id, { flagged: !u.flagged });
    toast.success(u.flagged ? "Flag removed" : "User flagged for review");
  };

  const handleCancelSub = (u: ManagedUser) => {
    cancelSubscription(u.id);
    toast.success(`${u.name}'s subscription cancelled`);
  };

  const handleReactivate = (u: ManagedUser) => {
    reactivateSubscription(u.id);
    toast.success(`${u.name}'s subscription reactivated`);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    deleteUser(deleteTarget.id);
    setSelected((prev) => {
      const next = new Set(prev);
      next.delete(deleteTarget.id);
      return next;
    });
    toast.success(`${deleteTarget.name} removed`);
  };

  const handleBulkDelete = async () => {
    const ids = Array.from(selected);
    const n = deleteManyUsers(ids);
    setSelected(new Set());
    toast.success(`${n} user${n === 1 ? "" : "s"} removed`);
  };

  const handleBulkSuspend = () => {
    const ids = Array.from(selected);
    const n = setStatusMany(ids, "suspended");
    toast.success(`${n} user${n === 1 ? "" : "s"} suspended`);
  };

  const handleBulkActivate = () => {
    const ids = Array.from(selected);
    const n = setStatusMany(ids, "active");
    toast.success(`${n} user${n === 1 ? "" : "s"} reactivated`);
  };

  const handleExport = () => {
    const rows = [
      [
        "Name",
        "Email",
        "Phone",
        "Location",
        "Plan",
        "Subscription",
        "MRR",
        "Engagement",
        "Streak",
        "Last Active",
      ],
      ...filtered.map((u) => [
        u.name,
        u.email,
        u.phone ?? "",
        u.location ?? "",
        u.plan,
        u.subscriptionStatus,
        String(u.mrr),
        u.engagement,
        String(u.currentStreak),
        u.lastActiveAt ?? "",
      ]),
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `members-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(`Exported ${filtered.length} members`);
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Members
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage app subscribers — view health profiles, engagement, and
            billing.
          </p>
        </div>
        <Button
          variant="outline"
          onClick={handleExport}
          className="h-10"
          disabled={filtered.length === 0}
        >
          <Download className="mr-2 size-4" />
          Export CSV
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard
          title="Total members"
          value={stats.total}
          hint={`${stats.activePaying} paying · ${stats.trial} on trial`}
          icon={UsersIcon}
          tone="blue"
        />
        <StatCard
          title="MRR"
          value={formatMoney(stats.mrr)}
          hint={`From ${stats.activePaying} active subscribers`}
          icon={CircleDollarSign}
          tone="emerald"
        />
        <StatCard
          title="Trials ending"
          value={stats.trialEndingSoon}
          hint={
            stats.trialEndingSoon > 0
              ? "Within 48 hours — convert now"
              : "All trials have time"
          }
          icon={Sparkles}
          tone={stats.trialEndingSoon > 0 ? "amber" : "emerald"}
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
            <TabsTrigger value="all">All ({stats.total})</TabsTrigger>
            <TabsTrigger value="active">
              Paying ({stats.activePaying})
            </TabsTrigger>
            <TabsTrigger value="trialing">Trial ({stats.trial})</TabsTrigger>
            <TabsTrigger value="trial_ending">
              Ending soon ({stats.trialEndingSoon})
            </TabsTrigger>
            <TabsTrigger value="past_due">Past due</TabsTrigger>
            <TabsTrigger value="cancelled">Cancelled</TabsTrigger>
            <TabsTrigger value="free">Free</TabsTrigger>
          </TabsList>
        </Tabs>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search name, email, location, or condition..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              className="h-10 pl-9"
            />
          </div>
          <Select
            value={engagementFilter}
            onValueChange={(v) => {
              setEngagementFilter((v ?? "all") as EngagementFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-44">
              <SelectValue placeholder="Engagement" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All engagement</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="at_risk">At risk</SelectItem>
              <SelectItem value="dormant">Dormant</SelectItem>
            </SelectContent>
          </Select>
          <Select
            value={subStatusFilter}
            onValueChange={(v) => {
              setSubStatusFilter((v ?? "all") as SubStatusFilter);
              setPage(1);
            }}
          >
            <SelectTrigger className="h-10 w-full sm:w-44">
              <SelectValue placeholder="Subscription" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All subscriptions</SelectItem>
              <SelectItem value="trialing">Trial</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="past_due">Past due</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
              <SelectItem value="expired">Expired</SelectItem>
              <SelectItem value="free">Free</SelectItem>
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
            <span className="font-semibold">{selected.size}</span> member
            {selected.size === 1 ? "" : "s"} selected
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" onClick={handleBulkActivate}>
              <CheckCircle2 className="mr-1.5 size-3.5" />
              Reactivate
            </Button>
            <Button variant="outline" size="sm" onClick={handleBulkSuspend}>
              <Ban className="mr-1.5 size-3.5" />
              Suspend
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-destructive hover:bg-destructive/10 hover:text-destructive"
              onClick={() => setBulkDeleteOpen(true)}
            >
              <Trash2 className="mr-1.5 size-3.5" />
              Delete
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

      {/* Members table */}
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
                      indeterminate={!allOnPageSelected && someOnPageSelected}
                      onCheckedChange={toggleAllOnPage}
                      aria-label="Select all on page"
                    />
                  </TableHead>
                  <TableHead>Member</TableHead>
                  <TableHead>Subscription</TableHead>
                  <TableHead>Engagement</TableHead>
                  <TableHead>Streak</TableHead>
                  <TableHead>Last active</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {paged.map((u) => (
                  <UserRow
                    key={u.id}
                    user={u}
                    selected={selected.has(u.id)}
                    onSelect={() => toggleRow(u.id)}
                    onClick={() => setDetailsTarget(u)}
                    onEdit={() => openEdit(u)}
                    onToggleSuspend={() => handleToggleSuspend(u)}
                    onToggleFlag={() => handleToggleFlag(u)}
                    onCancelSub={() => handleCancelSub(u)}
                    onReactivate={() => handleReactivate(u)}
                    onDelete={() => setDeleteTarget(u)}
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

      {/* Modals */}
      <UserFormModal
        open={editOpen}
        onOpenChange={setEditOpen}
        user={editTarget}
      />
      <UserDetailsSheet
        user={detailsTarget}
        onOpenChange={(o) => !o && setDetailsTarget(null)}
        onEdit={(u) => openEdit(u)}
      />
      <ConfirmDialog
        isOpen={deleteTarget !== null}
        onClose={() => setDeleteTarget(null)}
        title="Delete this member?"
        description={
          deleteTarget
            ? `${deleteTarget.name}'s account, subscription, and all health data will be permanently removed. This cannot be undone.`
            : ""
        }
        confirmText="Delete account"
        variant="danger"
        onConfirm={handleConfirmDelete}
      />
      <ConfirmDialog
        isOpen={bulkDeleteOpen}
        onClose={() => setBulkDeleteOpen(false)}
        title={`Delete ${selected.size} member${selected.size === 1 ? "" : "s"}?`}
        description="All selected accounts and their associated data will be permanently removed. This cannot be undone."
        confirmText="Delete all"
        variant="danger"
        onConfirm={handleBulkDelete}
      />
    </div>
  );
}

const DAY = 24 * 60 * 60 * 1000;

function UserRow({
  user,
  selected,
  onSelect,
  onClick,
  onEdit,
  onToggleSuspend,
  onToggleFlag,
  onCancelSub,
  onReactivate,
  onDelete,
}: {
  user: ManagedUser;
  selected: boolean;
  onSelect: () => void;
  onClick: () => void;
  onEdit: () => void;
  onToggleSuspend: () => void;
  onToggleFlag: () => void;
  onCancelSub: () => void;
  onReactivate: () => void;
  onDelete: () => void;
}) {
  const trialDays = trialDaysLeft(user.trialEndsAt);
  const age = ageFromDob(user.dateOfBirth);
  const isTrialEnding =
    user.subscriptionStatus === "trialing" &&
    trialDays !== null &&
    trialDays <= 2 &&
    trialDays >= 0;

  return (
    <TableRow
      data-state={selected ? "selected" : undefined}
      onClick={onClick}
      className={cn(
        "cursor-pointer hover:bg-muted/40 transition-colors",
        user.status === "suspended" && "opacity-60"
      )}
    >
      <TableCell className="pl-4" onClick={(e) => e.stopPropagation()}>
        <Checkbox
          checked={selected}
          onCheckedChange={onSelect}
          aria-label={`Select ${user.name}`}
        />
      </TableCell>
      <TableCell>
        <div className="flex items-center gap-3 min-w-0">
          <Avatar className="size-9 border">
            {user.photo && <AvatarImage src={user.photo} alt={user.name} />}
            <AvatarFallback className="bg-muted text-[11px] font-semibold text-muted-foreground">
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="truncate text-sm font-semibold">{user.name}</p>
              {user.flagged && (
                <Flag
                  className="size-3 text-amber-600 dark:text-amber-400"
                  aria-label="Flagged"
                />
              )}
              {user.cancerSurvivor && (
                <Heart
                  className="size-3 text-rose-500"
                  aria-label="Cancer survivor"
                />
              )}
            </div>
            <p className="truncate text-xs text-muted-foreground">
              {user.email}
              {age !== null && ` · ${age}`}
              {user.location && ` · ${user.location.split(",")[0]}`}
            </p>
          </div>
        </div>
      </TableCell>
      <TableCell>
        <div className="flex flex-col gap-0.5">
          <div className="flex items-center gap-1.5">
            <Badge
              variant="outline"
              className={cn(
                "text-[10px] font-bold uppercase",
                subscriptionStatusStyles[user.subscriptionStatus]
              )}
            >
              {subscriptionStatusLabels[user.subscriptionStatus]}
            </Badge>
            {isTrialEnding && (
              <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-amber-700 dark:text-amber-400">
                <AlertTriangle className="size-2.5" />
                {trialDays === 0 ? "today" : `${trialDays}d`}
              </span>
            )}
          </div>
          <p className="text-[11px] text-muted-foreground">
            {planLabels[user.plan]}
            {user.mrr > 0 && ` · ${formatMoney(user.mrr)}/mo`}
          </p>
        </div>
      </TableCell>
      <TableCell>
        <Badge
          variant="outline"
          className={cn(
            "text-[10px] font-bold",
            engagementStyles[user.engagement]
          )}
        >
          {engagementLabels[user.engagement]}
        </Badge>
      </TableCell>
      <TableCell>
        <span
          className={cn(
            "inline-flex items-center gap-0.5 text-sm font-semibold tabular-nums",
            user.currentStreak === 0
              ? "text-muted-foreground"
              : user.currentStreak >= 14
              ? "text-emerald-600 dark:text-emerald-400"
              : "text-foreground"
          )}
        >
          {user.currentStreak === 0 ? "—" : `${user.currentStreak}d`}
        </span>
      </TableCell>
      <TableCell className="text-sm text-muted-foreground">
        {relativeTime(user.lastActiveAt)}
      </TableCell>
      <TableCell onClick={(e) => e.stopPropagation()}>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="ghost" size="sm" className="size-8 p-0">
                <MoreHorizontal className="size-4" />
              </Button>
            }
          />
          <DropdownMenuContent align="end">
            <DropdownMenuGroup>
              <DropdownMenuItem onClick={onEdit}>
                <Pencil className="mr-2 size-3.5" />
                Edit member
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onToggleFlag}>
                <Flag className="mr-2 size-3.5" />
                {user.flagged ? "Remove flag" : "Flag for review"}
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuGroup>
              {user.subscriptionStatus === "active" ||
              user.subscriptionStatus === "trialing" ? (
                <DropdownMenuItem onClick={onCancelSub}>
                  <Ban className="mr-2 size-3.5" />
                  Cancel subscription
                </DropdownMenuItem>
              ) : user.subscriptionStatus === "cancelled" ||
                user.subscriptionStatus === "expired" ? (
                <DropdownMenuItem onClick={onReactivate}>
                  <CheckCircle2 className="mr-2 size-3.5" />
                  Reactivate subscription
                </DropdownMenuItem>
              ) : null}
              <DropdownMenuItem onClick={onToggleSuspend}>
                {user.status === "suspended" ? (
                  <>
                    <UserCheck className="mr-2 size-3.5" />
                    Unsuspend account
                  </>
                ) : (
                  <>
                    <Ban className="mr-2 size-3.5" />
                    Suspend account
                  </>
                )}
              </DropdownMenuItem>
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onClick={onDelete}
              className="text-destructive focus:bg-destructive/10 focus:text-destructive"
            >
              <Trash2 className="mr-2 size-3.5" />
              Delete account
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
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
    <Card className={cn("border-none bg-linear-to-br shadow-none ring-1", t.wrap)}>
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
        <UsersIcon className="size-7 text-muted-foreground" />
      </div>
      <div className="space-y-1">
        <p className="text-base font-semibold">
          {hasFilters ? "No members match your filters" : "No members yet"}
        </p>
        <p className="text-sm text-muted-foreground max-w-sm">
          {hasFilters
            ? "Adjust filters or search to find members."
            : "When users sign up for the app, they'll appear here."}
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
