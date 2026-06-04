"use client";

import { useSyncExternalStore } from "react";
import {
  computeFoodStats,
  getFood,
  listFoods,
  subscribeFoods,
} from "@/lib/mock/foods";
import type { Food, FoodStats } from "@/types";

export function useFoods(): Food[] {
  return useSyncExternalStore(subscribeFoods, listFoods, listFoods);
}

export function useFoodStats(): FoodStats {
  return useSyncExternalStore(
    subscribeFoods,
    computeFoodStats,
    computeFoodStats
  );
}

export function useFood(id: string | null): Food | undefined {
  const safeId = id ?? "";
  return useSyncExternalStore(
    subscribeFoods,
    () => (safeId ? getFood(safeId) : undefined),
    () => (safeId ? getFood(safeId) : undefined)
  );
}
