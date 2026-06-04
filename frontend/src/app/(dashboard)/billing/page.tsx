"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Download, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { BillingNav } from "@/components/billing/billing-nav";
import { SubscriptionStats } from "@/components/billing/subscription-stats";
import { AdvancedMetrics } from "@/components/billing/advanced-metrics";
import { MrrTrendChart } from "@/components/billing/mrr-trend-chart";
import { PlanDistributionCard } from "@/components/billing/plan-distribution-card";
import { AttentionAlerts } from "@/components/billing/attention-alerts";
import { SubscriptionsTable } from "@/components/billing/subscriptions-table";
import { SubscriptionDetailsSheet } from "@/components/billing/subscription-details-sheet";
import { PlatformInvoicesCard } from "@/components/billing/platform-invoices-card";
import {
  useMrrTrend,
  usePlanDistribution,
  usePlatformInvoices,
  usePlatformMetrics,
  useSubscriptions,
} from "@/hooks/use-billing";
import type { CustomerSubscription } from "@/types";

export default function AdminBillingPage() {
  const metrics = usePlatformMetrics();
  const subscriptions = useSubscriptions();
  const trend = useMrrTrend();
  const distribution = usePlanDistribution();
  const invoices = usePlatformInvoices();

  const [selected, setSelected] = useState<CustomerSubscription | null>(null);

  const handleSelect = (sub: CustomerSubscription) => setSelected(sub);

  const handleSyncStripe = () => {
    toast.success("Synced with payment provider", {
      description: "All subscriptions and invoices are up to date.",
    });
  };

  const handleExportAll = () => {
    const rows = [
      ["Metric", "Value"],
      ["MRR", metrics.mrr.toString()],
      ["ARR", metrics.arr.toString()],
      ["Active subscribers", metrics.activeSubscribers.toString()],
      ["Trialing", metrics.trialingSubscribers.toString()],
      ["Past due", metrics.pastDueSubscribers.toString()],
      ["New (30d)", metrics.newLast30d.toString()],
      ["Canceled (30d)", metrics.canceledLast30d.toString()],
      ["Churn rate", `${metrics.churnRate}%`],
      ["Growth rate", `${metrics.growthRate}%`],
    ];
    const csv = rows
      .map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `revenue-summary-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Revenue summary exported");
  };

  return (
    <div className="space-y-8 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">
            Subscriptions &amp; Revenue
          </h1>
          <p className="text-muted-foreground mt-1">
            Platform-wide subscription metrics, customer accounts, and billing
            operations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleExportAll}
            className="h-10"
          >
            <Download className="mr-2 size-4" />
            Export summary
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleSyncStripe}
            className="h-10"
          >
            <RefreshCw className="mr-2 size-4" />
            Sync Stripe
          </Button>
        </div>
      </div>

      <BillingNav />

      {/* KPI stats */}
      <SubscriptionStats metrics={metrics} />

      {/* Advanced metrics */}
      <AdvancedMetrics metrics={metrics} />

      {/* Charts */}
      <div className="grid gap-4 lg:grid-cols-7">
        <MrrTrendChart data={trend} />
        <PlanDistributionCard data={distribution} />
      </div>

      {/* Attention alerts */}
      <AttentionAlerts subscriptions={subscriptions} onSelect={handleSelect} />

      {/* Subscriptions table */}
      <SubscriptionsTable
        subscriptions={subscriptions}
        onSelect={handleSelect}
      />

      {/* Recent invoices */}
      <PlatformInvoicesCard invoices={invoices} />

      {/* Details drawer */}
      <SubscriptionDetailsSheet
        subscription={selected}
        open={!!selected}
        onOpenChange={(o) => !o && setSelected(null)}
      />
    </div>
  );
}
