"use client";

import { useSyncExternalStore } from "react";
import {
  computeSymptomStats,
  getSymptom,
  listSymptoms,
  subscribeSymptoms,
} from "@/lib/mock/symptoms";
import type { Symptom, SymptomStats } from "@/types";

export function useSymptoms(): Symptom[] {
  return useSyncExternalStore(subscribeSymptoms, listSymptoms, listSymptoms);
}

export function useSymptomStats(): SymptomStats {
  return useSyncExternalStore(
    subscribeSymptoms,
    computeSymptomStats,
    computeSymptomStats
  );
}

export function useSymptom(id: string | null): Symptom | undefined {
  const safeId = id ?? "";
  return useSyncExternalStore(
    subscribeSymptoms,
    () => (safeId ? getSymptom(safeId) : undefined),
    () => (safeId ? getSymptom(safeId) : undefined)
  );
}
