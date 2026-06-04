"use client";

import { useState } from "react";
import { Check, Pencil, Sparkles, Star } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BillingNav } from "@/components/billing/billing-nav";
import { PlanFormModal } from "@/components/billing/plan-form-modal";
import { usePlans, useSubscriptions } from "@/hooks/use-billing";
import { cn } from "@/lib/utils";
import type { BillingPlan, PlanTier } from "@/types";

export default function BillingPlansPage() {
  const plans = usePlans();
  const subscriptions = useSubscriptions();
  const [editTarget, setEditTarget] = useState<BillingPlan | null>(null);

  const subscriberCountByTier = (tier: PlanTier) =>
    subscriptions.filter(
      (s) => s.plan === tier && s.status !== "canceled"
    ).length;

  const mrrByTier = (tier: PlanTier) =>
    subscriptions
      .filter((s) => s.plan === tier && s.status === "active")
      .reduce((sum, s) => sum + s.mrr, 0);

  return (
    <div className="space-y-6 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">
          Plans &amp; Pricing
        </h1>
        <p className="text-muted-foreground mt-1">
          Edit plan details, pricing, and feature lists. Changes apply to new
          subscriptions only — existing customers stay on their current
          pricing (grandfathered).
        </p>
      </div>

      <BillingNav />

      <Card className="border-amber-200/70 dark:border-amber-800/50 bg-amber-50/40 dark:bg-amber-950/10">
        <CardContent className="flex items-start gap-3 py-4">
          <Sparkles className="mt-0.5 size-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <div className="text-sm">
            <p className="font-semibold text-amber-900 dark:text-amber-200">
              Production note
            </p>
            <p className="mt-0.5 text-amber-800/90 dark:text-amber-300/90">
              In Stripe, plan/price changes create new <code className="rounded bg-amber-500/10 px-1 text-xs">price</code> objects. Existing customers continue on their old <code className="rounded bg-amber-500/10 px-1 text-xs">price</code> until they explicitly upgrade — this is the &ldquo;grandfathering&rdquo; pattern used by all major SaaS.
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {plans.map((plan) => {
          const subs = subscriberCountByTier(plan.tier);
          const mrr = mrrByTier(plan.tier);
          return (
            <Card
              key={plan.tier}
              className={cn(
                "relative flex flex-col overflow-hidden p-6",
                plan.highlighted &&
                  "border-primary/40 bg-linear-to-b from-primary/5 to-transparent ring-1 ring-primary/20"
              )}
            >
              {plan.highlighted && (
                <Badge className="absolute -top-px right-4 rounded-none rounded-b-md bg-primary text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                  <Star className="mr-1 size-3" />
                  Most Popular
                </Badge>
              )}

              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold">{plan.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {plan.tagline}
                  </p>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setEditTarget(plan)}
                  className="size-8 shrink-0"
                  aria-label={`Edit ${plan.name} plan`}
                >
                  <Pencil className="size-3.5" />
                </Button>
              </div>

              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-3xl font-bold tracking-tight">
                  ${plan.priceMonthly}
                </span>
                <span className="text-sm text-muted-foreground">/mo</span>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                ${plan.priceYearly}/yr
                {plan.priceMonthly > 0 && (
                  <>
                    {" "}— save{" "}
                    <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                      {Math.round(
                        ((plan.priceMonthly * 12 - plan.priceYearly) /
                          (plan.priceMonthly * 12)) *
                          100
                      )}
                      %
                    </span>{" "}
                    annual
                  </>
                )}
              </p>

              <div className="mt-4 grid grid-cols-2 gap-2 rounded-md border bg-muted/30 p-3 text-xs">
                <div>
                  <div className="text-muted-foreground">Seats</div>
                  <div className="font-semibold">
                    {plan.seatLimit ?? "Unlimited"}
                  </div>
                </div>
                <div>
                  <div className="text-muted-foreground">Storage</div>
                  <div className="font-semibold">
                    {plan.storageGB ? `${plan.storageGB} GB` : "Unlimited"}
                  </div>
                </div>
              </div>

              <ul className="mt-4 flex-1 space-y-2 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2">
                    <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                      <Check className="size-3" strokeWidth={3} />
                    </div>
                    <span className="leading-snug text-foreground/85">
                      {f}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 grid grid-cols-2 gap-2 border-t pt-4 text-xs">
                <div>
                  <div className="text-muted-foreground">Subscribers</div>
                  <div className="text-base font-bold tabular-nums">
                    {subs}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-muted-foreground">MRR</div>
                  <div className="text-base font-bold tabular-nums">
                    ${mrr.toFixed(0)}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Plan management notes</CardTitle>
          <CardDescription>
            Best practices we follow for plan changes.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm space-y-2 text-muted-foreground">
          <p>
            <strong className="text-foreground">Grandfathering:</strong>{" "}
            Existing customers retain their current pricing when plans are
            updated. Only new subscriptions use the latest price.
          </p>
          <p>
            <strong className="text-foreground">Versioned prices:</strong>{" "}
            In Stripe production, every price change creates a new immutable
            Price object. Old subscriptions reference the original Price ID.
          </p>
          <p>
            <strong className="text-foreground">Mass migrations:</strong>{" "}
            To migrate existing customers to new pricing, send a 30-60 day
            advance notice via email and offer them a transition window.
          </p>
        </CardContent>
      </Card>

      <PlanFormModal
        open={!!editTarget}
        onOpenChange={(o) => !o && setEditTarget(null)}
        plan={editTarget}
      />
    </div>
  );
}
