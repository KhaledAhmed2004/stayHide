"use client";

import { useSyncExternalStore } from "react";
import {
  computeMirandaStats,
  getKnowledgeArticle,
  getMirandaSession,
  listKnowledgeArticles,
  listMirandaSessions,
  subscribeMiranda,
} from "@/lib/mock/miranda";
import type {
  KnowledgeArticle,
  MirandaSession,
  MirandaStats,
} from "@/types";

export function useMirandaSessions(): MirandaSession[] {
  return useSyncExternalStore(
    subscribeMiranda,
    listMirandaSessions,
    listMirandaSessions
  );
}

export function useMirandaSession(
  id: string | null
): MirandaSession | undefined {
  const safeId = id ?? "";
  return useSyncExternalStore(
    subscribeMiranda,
    () => (safeId ? getMirandaSession(safeId) : undefined),
    () => (safeId ? getMirandaSession(safeId) : undefined)
  );
}

export function useMirandaStats(): MirandaStats {
  return useSyncExternalStore(
    subscribeMiranda,
    computeMirandaStats,
    computeMirandaStats
  );
}

export function useKnowledgeArticles(): KnowledgeArticle[] {
  return useSyncExternalStore(
    subscribeMiranda,
    listKnowledgeArticles,
    listKnowledgeArticles
  );
}

export function useKnowledgeArticle(
  id: string | null
): KnowledgeArticle | undefined {
  const safeId = id ?? "";
  return useSyncExternalStore(
    subscribeMiranda,
    () => (safeId ? getKnowledgeArticle(safeId) : undefined),
    () => (safeId ? getKnowledgeArticle(safeId) : undefined)
  );
}
