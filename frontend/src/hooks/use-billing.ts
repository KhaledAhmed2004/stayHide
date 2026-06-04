"use client";

import { useSyncExternalStore } from "react";
import {
  computeMetrics,
  computeMrrTrend,
  computePlanDistribution,
  listActivityForSubscription,
  listCoupons,
  listInvoices,
  listPlans,
  listRefunds,
  listSubscriptions,
  subscribeBilling,
} from "@/lib/mock/billing";
import type {
  ActivityLog,
  BillingPlan,
  Coupon,
  CustomerSubscription,
  Invoice,
  MrrTrendPoint,
  PlatformMetrics,
  Refund,
} from "@/types";

export function useSubscriptions(): CustomerSubscription[] {
  return useSyncExternalStore(
    subscribeBilling,
    listSubscriptions,
    listSubscriptions
  );
}

export function usePlatformInvoices(): Invoice[] {
  return useSyncExternalStore(subscribeBilling, listInvoices, listInvoices);
}

export function useCoupons(): Coupon[] {
  return useSyncExternalStore(subscribeBilling, listCoupons, listCoupons);
}

export function useRefunds(): Refund[] {
  return useSyncExternalStore(subscribeBilling, listRefunds, listRefunds);
}

export function usePlans(): BillingPlan[] {
  return useSyncExternalStore(subscribeBilling, listPlans, listPlans);
}

export function useActivityForSubscription(
  subscriptionId: string | null
): ActivityLog[] {
  const id = subscriptionId ?? "";
  return useSyncExternalStore(
    subscribeBilling,
    () => listActivityForSubscription(id),
    () => listActivityForSubscription(id)
  );
}

/* Metrics / derived views — cache to keep identity stable */
let cachedMetrics: { key: unknown; value: PlatformMetrics } | null = null;
function getMetrics(): PlatformMetrics {
  const subs = listSubscriptions();
  if (cachedMetrics && cachedMetrics.key === subs) return cachedMetrics.value;
  const value = computeMetrics();
  cachedMetrics = { key: subs, value };
  return value;
}

let cachedTrend: { key: unknown; value: MrrTrendPoint[] } | null = null;
function getTrend(): MrrTrendPoint[] {
  const subs = listSubscriptions();
  if (cachedTrend && cachedTrend.key === subs) return cachedTrend.value;
  const value = computeMrrTrend();
  cachedTrend = { key: subs, value };
  return value;
}

let cachedDist: {
  key: unknown;
  value: ReturnType<typeof computePlanDistribution>;
} | null = null;
function getDist() {
  const subs = listSubscriptions();
  if (cachedDist && cachedDist.key === subs) return cachedDist.value;
  const value = computePlanDistribution();
  cachedDist = { key: subs, value };
  return value;
}

export function usePlatformMetrics(): PlatformMetrics {
  return useSyncExternalStore(subscribeBilling, getMetrics, getMetrics);
}

export function useMrrTrend(): MrrTrendPoint[] {
  return useSyncExternalStore(subscribeBilling, getTrend, getTrend);
}

export function usePlanDistribution(): ReturnType<
  typeof computePlanDistribution
> {
  return useSyncExternalStore(subscribeBilling, getDist, getDist);
}
