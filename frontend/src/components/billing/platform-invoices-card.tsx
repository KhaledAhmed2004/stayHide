"use client";

import { Check, Clock, Download, RotateCcw, XCircle } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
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
import { cn } from "@/lib/utils";
import type { Invoice, InvoiceStatus } from "@/types";

interface PlatformInvoicesCardProps {
  invoices: Invoice[];
}

const statusConfig: Record<
  InvoiceStatus,
  { label: string; icon: React.ElementType; className: string }
> = {
  paid: {
    label: "Paid",
    icon: Check,
    className:
      "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800",
  },
  pending: {
    label: "Pending",
    icon: Clock,
    className:
      "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200 dark:border-amber-800",
  },
  failed: {
    label: "Failed",
    icon: XCircle,
    className:
      "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300 border-red-200 dark:border-red-800",
  },
  refunded: {
    label: "Refunded",
    icon: RotateCcw,
    className:
      "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-slate-200 dark:border-slate-700",
  },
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

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function formatMoney(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
  }).format(amount);
}

export function PlatformInvoicesCard({ invoices }: PlatformInvoicesCardProps) {
  const recent = invoices.slice(0, 8);
  const totalCollected = invoices
    .filter((i) => i.status === "paid")
    .reduce((s, i) => s + i.amount, 0);

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle>Recent invoices</CardTitle>
          <CardDescription>
            Latest transactions across all customers &middot;{" "}
            <span className="font-semibold text-foreground">
              {formatMoney(totalCollected, "USD")}
            </span>{" "}
            collected lifetime
          </CardDescription>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={() => toast.info("Full invoice ledger coming soon")}
          className="h-9"
        >
          View all
        </Button>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader className="bg-muted/30">
            <TableRow className="hover:bg-transparent">
              <TableHead>Invoice</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Description</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Date</TableHead>
              <TableHead className="text-right w-20">Receipt</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {recent.map((inv) => {
              const sc = statusConfig[inv.status];
              const Icon = sc.icon;
              return (
                <TableRow key={inv.id} className="hover:bg-muted/40">
                  <TableCell className="font-mono text-xs font-semibold">
                    {inv.number}
                  </TableCell>
                  <TableCell>
                    {inv.customerName ? (
                      <div className="flex items-center gap-2 min-w-0">
                        <Avatar className="size-7 border">
                          <AvatarFallback className="bg-muted text-[10px] font-semibold text-muted-foreground">
                            {getInitials(inv.customerName)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium leading-tight">
                            {inv.customerName}
                          </p>
                          <p className="truncate text-[11px] text-muted-foreground">
                            {inv.customerEmail}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <span className="text-sm text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell className="max-w-sm truncate text-sm">
                    {inv.description}
                  </TableCell>
                  <TableCell className="text-right font-semibold tabular-nums">
                    {formatMoney(inv.amount, inv.currency)}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant="outline"
                      className={cn(
                        "font-semibold px-2 py-0.5 rounded-full border whitespace-nowrap",
                        sc.className
                      )}
                    >
                      <Icon className="mr-1 size-3" />
                      {sc.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {formatDate(inv.date)}
                  </TableCell>
                  <TableCell className="text-right">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() =>
                        toast.success(`Downloading ${inv.number}.pdf`)
                      }
                      disabled={inv.status === "failed"}
                      aria-label={`Download ${inv.number}`}
                      className="size-8 rounded-full"
                    >
                      <Download className="size-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
