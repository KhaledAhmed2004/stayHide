import type { AdminProfile, AdminPreferences, NotificationPreferences } from "@/types";

const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

let profile: AdminProfile = {
  id: "u_admin_001",
  firstName: "Alex",
  lastName: "Morgan",
  email: "admin@team.com",
  phone: "+1 (555) 010-2030",
  bio: "Platform admin and customer success lead. Coffee-driven, ticket-cleared.",
  avatarUrl: null,
  jobTitle: "Head of Operations",
  department: "Operations",
  location: "San Francisco, CA",
  timezone: "America/Los_Angeles",
  language: "en-US",
  dateFormat: "MMM d, yyyy",
  twoFactorEnabled: false,
  createdAt: new Date(Date.now() - 365 * DAY).toISOString(),
  lastLoginAt: new Date(Date.now() - 2 * HOUR).toISOString(),
};

let preferences: AdminPreferences = {
  theme: "system",
  density: "comfortable",
  weekStartsOn: 1,
  emailDigest: "daily",
};

let notifications: NotificationPreferences = {
  ticketAssigned: { email: true, push: true, inApp: true },
  ticketReplied: { email: true, push: true, inApp: true },
  slaBreaching: { email: true, push: false, inApp: true },
  newSubscription: { email: true, push: false, inApp: true },
  paymentFailed: { email: true, push: true, inApp: true },
  weeklyReport: { email: true, push: false, inApp: false },
};

let activeSessions: AdminSession[] = [
  {
    id: "ses_current",
    device: "MacBook Pro",
    browser: "Chrome 132",
    location: "San Francisco, CA",
    ipAddress: "192.168.1.42",
    lastActiveAt: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
    isCurrent: true,
  },
  {
    id: "ses_iphone",
    device: "iPhone 15",
    browser: "Safari Mobile",
    location: "San Francisco, CA",
    ipAddress: "10.0.0.21",
    lastActiveAt: new Date(Date.now() - 6 * HOUR).toISOString(),
    isCurrent: false,
  },
  {
    id: "ses_ipad",
    device: "iPad Air",
    browser: "Safari",
    location: "Oakland, CA",
    ipAddress: "10.0.0.55",
    lastActiveAt: new Date(Date.now() - 4 * DAY).toISOString(),
    isCurrent: false,
  },
];

export interface AdminSession {
  id: string;
  tokenId?: string;
  device: string;
  os?: string | null;
  browser: string;
  location: string;
  ipAddress: string;
  lastActiveAt: string;
  isCurrent: boolean;
}

/* ── reactive store ── */
const listeners = new Set<() => void>();

export function subscribeProfile(fn: () => void): () => void {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function emit() {
  listeners.forEach((fn) => fn());
}

/* ── queries ── */
export function getProfile(): AdminProfile {
  return profile;
}

export function getPreferences(): AdminPreferences {
  return preferences;
}

export function getNotificationPreferences(): NotificationPreferences {
  return notifications;
}

export function listSessions(): AdminSession[] {
  return activeSessions;
}

/* ── mutations ── */
export function updateProfile(patch: Partial<AdminProfile>): AdminProfile {
  profile = { ...profile, ...patch };
  emit();
  return profile;
}

export function updatePreferences(
  patch: Partial<AdminPreferences>
): AdminPreferences {
  preferences = { ...preferences, ...patch };
  emit();
  return preferences;
}

export function updateNotificationPreferences(
  patch: Partial<NotificationPreferences>
): NotificationPreferences {
  notifications = { ...notifications, ...patch };
  emit();
  return notifications;
}

export function toggleTwoFactor(enabled: boolean): AdminProfile {
  profile = { ...profile, twoFactorEnabled: enabled };
  emit();
  return profile;
}

export function revokeSession(id: string): boolean {
  const session = activeSessions.find((s) => s.id === id);
  if (!session || session.isCurrent) return false;
  activeSessions = activeSessions.filter((s) => s.id !== id);
  emit();
  return true;
}

export function revokeAllOtherSessions(): number {
  const before = activeSessions.length;
  activeSessions = activeSessions.filter((s) => s.isCurrent);
  const removed = before - activeSessions.length;
  if (removed > 0) emit();
  return removed;
}
