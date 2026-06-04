"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import {
  Archive,
  Copy,
  MoreHorizontal,
  Plus,
  Search,
  Tag,
  Trash2,
  Undo2,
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
import { ConfirmDialog } from "@/components/dashboard/confirm-dialog";
import { BillingNav } from "@/components/billing/billing-nav";
import { CouponFormModal } from "@/components/billing/coupon-form-modal";
import { useCoupons } from "@/hooks/use-billing";
import { activateCoupon, archiveCoupon, deleteCoupon } from "@/lib/mock/billing";
import { cn } from "@/lib/utils";
import type { Coupon } from "@/types";

function formatCouponValue(c: Coupon): string {
  return c.type === "percent" ? `${c.amount}% off` : `$${c.amount} off`;
}

function formatDuration(c: Coupon): string {
  if (c.duration === "forever") return "Forever";
  if (c.duration === "once") return "First invoice";
  return `${c.durationMonths ?? "?"} months`;
}

function formatDate(iso: string | null): string {
  if (!iso) return "Never";
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function isExpired(c: Coupon): boolean {
  return c.expiresAt ? new Date(c.expiresAt).getTime() < Date.now() : false;
}

export default function CouponsPage() {
  const coupons = useCoupons();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "active" | "archived"
  >("all");
  const [createOpen, setCreateOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Coupon | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return coupons.filter((c) => {
      if (statusFilter !== "all" && c.status !== statusFilter) return false;
      if (!q) return true;
      return (
        c.code.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q)
      );
    });
  }, [coupons, search, statusFilter]);

  const stats = useMemo(() => {
    const active = coupons.filter((c) => c.status === "active").length;
    const totalRedemptions = coupons.reduce(
      (sum, c) => sum + c.redemptions,
      0
    );
    return {
      total: coupons.length,
      active,
      archived: coupons.length - active,
      redemptions: totalRedemptions,
    };
  }, [coupons]);

  const handleCopy = (code: string) => {
    navigator.clipboard.writeText(code);
    toast.success(`${code} copied`);
  };

  const handleArchive = (c: Coupon) => {
    archiveCoupon(c.id);
    toast.success(`${c.code} archived`);
  };

  const handleActivate = (c: Coupon) => {
    activateCoupon(c.id);
    toast.success(`${c.code} reactivated`);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    deleteCoupon(deleteTarget.id);
    toast.success(`${deleteTarget.code} deleted`);
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Coupons &amp; Promo Codes
          </h1>
          <p className="text-muted-foreground mt-1">
            Discount codes for marketing campaigns, partner referrals, and
            customer retention.
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)} className="h-10">
          <Plus className="mr-2 size-4" />
          Create coupon
        </Button>
      </div>

      <BillingNav />

      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="pt-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total coupons
            </div>
            <div className="mt-1 text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-emerald-600 dark:text-emerald-400">
              Active
            </div>
            <div className="mt-1 text-2xl font-bold">{stats.active}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Archived
            </div>
            <div className="mt-1 text-2xl font-bold">{stats.archived}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total redemptions
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {stats.redemptions.toLocaleString()}
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>All coupons</CardTitle>
            <CardDescription>
              Manage your promotional codes — create, archive, or delete.
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="flex flex-col gap-2 border-t px-6 py-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by code or description..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-9 pl-9"
              />
            </div>
            <Select
              value={statusFilter}
              onValueChange={(v) =>
                setStatusFilter(v as typeof statusFilter)
              }
            >
              <SelectTrigger className="h-9 w-full sm:w-40">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All statuses</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="archived">Archived</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-muted">
                <Tag className="size-7 text-muted-foreground" />
              </div>
              <p className="text-base font-semibold">No coupons found</p>
              <Button
                variant="outline"
                onClick={() => setCreateOpen(true)}
                className="h-9"
              >
                <Plus className="mr-1.5 size-3.5" />
                Create coupon
              </Button>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow className="hover:bg-transparent">
                  <TableHead>Code</TableHead>
                  <TableHead>Description</TableHead>
                  <TableHead>Discount</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead className="text-right">Redemptions</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((c) => {
                  const expired = isExpired(c);
                  const limitReached =
                    c.redemptionsLimit !== null &&
                    c.redemptions >= c.redemptionsLimit;
                  return (
                    <TableRow key={c.id} className="hover:bg-muted/40">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <code className="rounded bg-muted px-2 py-0.5 font-mono text-xs font-bold">
                            {c.code}
                          </code>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => handleCopy(c.code)}
                            className="size-6 text-muted-foreground hover:text-foreground"
                            aria-label="Copy code"
                          >
                            <Copy className="size-3" />
                          </Button>
                        </div>
                      </TableCell>
                      <TableCell className="max-w-sm truncate text-sm text-muted-foreground">
                        {c.description}
                      </TableCell>
                      <TableCell className="font-semibold">
                        {formatCouponValue(c)}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDuration(c)}
                      </TableCell>
                      <TableCell className="text-right tabular-nums text-sm">
                        <span className="font-semibold">{c.redemptions}</span>
                        {c.redemptionsLimit !== null && (
                          <span className="text-muted-foreground">
                            {" "}/ {c.redemptionsLimit}
                          </span>
                        )}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(c.expiresAt)}
                      </TableCell>
                      <TableCell>
                        {c.status === "archived" ? (
                          <Badge
                            variant="outline"
                            className="bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300"
                          >
                            Archived
                          </Badge>
                        ) : expired ? (
                          <Badge
                            variant="outline"
                            className="bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300"
                          >
                            Expired
                          </Badge>
                        ) : limitReached ? (
                          <Badge
                            variant="outline"
                            className="bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300"
                          >
                            Limit reached
                          </Badge>
                        ) : (
                          <Badge
                            variant="outline"
                            className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300"
                          >
                            <span className="mr-1.5 size-1.5 rounded-full bg-current" />
                            Active
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger
                            aria-label={`Actions for ${c.code}`}
                            className={cn(
                              buttonVariants({
                                variant: "ghost",
                                size: "icon",
                              }),
                              "size-8 rounded-full"
                            )}
                          >
                            <MoreHorizontal className="size-4" />
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-44">
                            <DropdownMenuGroup>
                              <DropdownMenuItem
                                onClick={() => handleCopy(c.code)}
                                className="cursor-pointer"
                              >
                                <Copy className="mr-2 size-4 text-muted-foreground" />
                                Copy code
                              </DropdownMenuItem>
                              {c.status === "active" ? (
                                <DropdownMenuItem
                                  onClick={() => handleArchive(c)}
                                  className="cursor-pointer"
                                >
                                  <Archive className="mr-2 size-4 text-muted-foreground" />
                                  Archive
                                </DropdownMenuItem>
                              ) : (
                                <DropdownMenuItem
                                  onClick={() => handleActivate(c)}
                                  className="cursor-pointer"
                                >
                                  <Undo2 className="mr-2 size-4 text-muted-foreground" />
                                  Reactivate
                                </DropdownMenuItem>
                              )}
                            </DropdownMenuGroup>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem
                              onClick={() => setDeleteTarget(c)}
                              className="text-destructive focus:text-destructive cursor-pointer"
                            >
                              <Trash2 className="mr-2 size-4" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <CouponFormModal open={createOpen} onOpenChange={setCreateOpen} />

      <ConfirmDialog
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        onConfirm={handleConfirmDelete}
        title="Delete coupon?"
        description={
          deleteTarget
            ? `Code "${deleteTarget.code}" will be permanently deleted. Existing redemptions are preserved but no new uses will work.`
            : ""
        }
        confirmText="Delete coupon"
        variant="danger"
      />
    </div>
  );
}
