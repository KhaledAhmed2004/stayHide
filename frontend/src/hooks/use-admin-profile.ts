"use client";

import { useSyncExternalStore } from "react";
import {
  getNotificationPreferences,
  getPreferences,
  getProfile,
  listSessions,
  subscribeProfile,
  type AdminSession,
} from "@/lib/mock/admin-profile";
import type {
  AdminPreferences,
  AdminProfile,
  NotificationPreferences,
} from "@/types";

export function useAdminProfile(): AdminProfile {
  return useSyncExternalStore(subscribeProfile, getProfile, getProfile);
}

export function useAdminPreferences(): AdminPreferences {
  return useSyncExternalStore(
    subscribeProfile,
    getPreferences,
    getPreferences
  );
}

export function useNotificationPreferences(): NotificationPreferences {
  return useSyncExternalStore(
    subscribeProfile,
    getNotificationPreferences,
    getNotificationPreferences
  );
}

export function useAdminSessions(): AdminSession[] {
  return useSyncExternalStore(subscribeProfile, listSessions, listSessions);
}
