"use client";

import { useMemo, useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Receipt, Search } from "lucide-react";
import { BillingNav } from "@/components/billing/billing-nav";
import { useRefunds } from "@/hooks/use-billing";
import { cn } from "@/lib/utils";
import type { RefundReason } from "@/types";

function getInitials(name: string): string {
  return name
    .split(" ")
    .map((p) => p[0])
    .filter(Boolean)
    .join("")
    .toUpperCase()
    .slice(0, 2);
}

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function formatMoney(n: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(n);
}

const reasonStyles: Record<RefundReason, { label: string; className: string }> = {
  duplicate: {
    label: "Duplicate",
    className:
      "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800",
  },
  fraudulent: {
    label: "Fraudulent",
    className:
      "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-800",
  },
  requested_by_customer: {
    label: "Customer request",
    className:
      "bg-violet-100 text-violet-800 dark:bg-violet-900/30 dark:text-violet-300 border-violet-200 dark:border-violet-800",
  },
  service_outage: {
    label: "Service outage",
    className:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  },
  goodwill: {
    label: "Goodwill",
    className:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  },
};

export default function RefundsPage() {
  const refunds = useRefunds();
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return refunds;
    return refunds.filter(
      (r) =>
        r.customerName.toLowerCase().includes(q) ||
        r.invoiceId.toLowerCase().includes(q) ||
        (r.notes ?? "").toLowerCase().includes(q)
    );
  }, [refunds, search]);

  const total = useMemo(
    () => refunds.reduce((sum, r) => sum + r.amount, 0),
    [refunds]
  );

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Refunds &amp; Disputes
        </h1>
        <p className="text-muted-foreground mt-1">
          Track refunds issued and chargeback disputes. Issued from customer
          subscription details.
        </p>
      </div>

      <BillingNav />

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardContent className="pt-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total refunded
            </div>
            <div className="mt-1 text-2xl font-bold tabular-nums">
              {formatMoney(total, "USD")}
            </div>
            <div className="text-xs text-muted-foreground mt-1">
              Lifetime
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Refunds issued
            </div>
            <div className="mt-1 text-2xl font-bold">{refunds.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-5">
            <div className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Active disputes
            </div>
            <div className="mt-1 text-2xl font-bold">0</div>
            <div className="text-xs text-muted-foreground mt-1">
              No chargebacks open
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <CardHeader>
          <CardTitle>Refund history</CardTitle>
          <CardDescription>
            All refunds processed across all customer accounts.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <div className="border-t px-6 py-3">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by customer, invoice, or note..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-9 pl-9"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-3 py-16 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-muted">
                <Receipt className="size-7 text-muted-foreground" />
              </div>
              <p className="text-base font-semibold">No refunds yet</p>
              <p className="text-sm text-muted-foreground">
                Refunds appear here when issued from a customer&apos;s subscription
                details.
              </p>
            </div>
          ) : (
            <Table>
              <TableHeader className="bg-muted/30">
                <TableRow className="hover:bg-transparent">
                  <TableHead>Customer</TableHead>
                  <TableHead>Invoice</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead>Reason</TableHead>
                  <TableHead>Notes</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>By</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((r) => {
                  const reason = reasonStyles[r.reason];
                  return (
                    <TableRow key={r.id} className="hover:bg-muted/40">
                      <TableCell>
                        <div className="flex items-center gap-2 min-w-0">
                          <Avatar className="size-8 border">
                            <AvatarFallback className="bg-muted text-[10px] font-semibold text-muted-foreground">
                              {getInitials(r.customerName)}
                            </AvatarFallback>
                          </Avatar>
                          <span className="text-sm font-medium truncate">
                            {r.customerName}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="font-mono text-xs">
                        {r.invoiceId}
                      </TableCell>
                      <TableCell className="text-right font-semibold tabular-nums">
                        {formatMoney(r.amount, r.currency)}
                      </TableCell>
                      <TableCell>
                        <Badge
                          variant="outline"
                          className={cn(
                            "font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap",
                            reason.className
                          )}
                        >
                          {reason.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="max-w-xs truncate text-sm text-muted-foreground">
                        {r.notes ?? "—"}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {formatDate(r.createdAt)}
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {r.processedBy}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
