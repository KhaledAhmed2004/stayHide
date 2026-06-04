"use client";

import { toast } from "sonner";
import { Bell, Mail, Smartphone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { SettingsSection } from "./settings-section";
import { updateNotificationPreferences } from "@/lib/mock/admin-profile";
import { useNotificationPreferences } from "@/hooks/use-admin-profile";
import type {
  NotificationChannel,
  NotificationEventKey,
  NotificationPreferences,
} from "@/types";

const EVENTS: {
  key: NotificationEventKey;
  label: string;
  description: string;
}[] = [
  {
    key: "ticketAssigned",
    label: "Ticket assigned to you",
    description: "When a new support ticket is routed to you.",
  },
  {
    key: "ticketReplied",
    label: "Customer replied",
    description: "When a customer responds to a ticket you own.",
  },
  {
    key: "slaBreaching",
    label: "SLA breaching",
    description: "When a ticket is approaching or has missed SLA.",
  },
  {
    key: "newSubscription",
    label: "New subscription",
    description: "When a customer signs up for a paid plan.",
  },
  {
    key: "paymentFailed",
    label: "Payment failed",
    description: "When a charge fails or a card is declining.",
  },
  {
    key: "weeklyReport",
    label: "Weekly report",
    description: "Summary of metrics, trends, and activity each Monday.",
  },
];

type Channel = keyof NotificationChannel;

const CHANNEL_META: { key: Channel; label: string; icon: React.ElementType }[] = [
  { key: "email", label: "Email", icon: Mail },
  { key: "push", label: "Push", icon: Smartphone },
  { key: "inApp", label: "In-app", icon: Bell },
];

export function NotificationsSection() {
  const prefs = useNotificationPreferences();

  const handleToggle = (
    event: NotificationEventKey,
    channel: Channel,
    next: boolean
  ) => {
    const current = prefs[event];
    const patch: Partial<NotificationPreferences> = {
      [event]: { ...current, [channel]: next },
    };
    updateNotificationPreferences(patch);
    toast.success(
      `${next ? "Enabled" : "Disabled"} ${channel} for ${event}`
    );
  };

  return (
    <SettingsSection
      id="notifications"
      title="Notifications"
      description="Choose how you'd like to be notified for each type of event."
    >
      <Card>
        <CardContent className="p-0">
          {/* Header (channel labels) */}
          <div className="hidden grid-cols-[1fr_repeat(3,80px)] items-center border-b bg-muted/30 px-4 py-2.5 sm:grid">
            <span className="text-[11px] font-bold uppercase tracking-wide text-muted-foreground">
              Event
            </span>
            {CHANNEL_META.map((ch) => {
              const Icon = ch.icon;
              return (
                <span
                  key={ch.key}
                  className="inline-flex items-center justify-center gap-1 text-[11px] font-bold uppercase tracking-wide text-muted-foreground"
                >
                  <Icon className="size-3" />
                  {ch.label}
                </span>
              );
            })}
          </div>

          {/* Rows */}
          <ul className="divide-y divide-border">
            {EVENTS.map((event) => (
              <li
                key={event.key}
                className="grid grid-cols-1 items-start gap-3 px-4 py-4 sm:grid-cols-[1fr_repeat(3,80px)] sm:items-center sm:gap-2"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold">{event.label}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {event.description}
                  </p>
                </div>
                {CHANNEL_META.map((ch) => {
                  const Icon = ch.icon;
                  return (
                    <div
                      key={ch.key}
                      className="flex items-center justify-start gap-2 sm:justify-center"
                    >
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground sm:hidden">
                        <Icon className="size-3" />
                        {ch.label}
                      </span>
                      <Switch
                        checked={prefs[event.key][ch.key]}
                        onCheckedChange={(v) =>
                          handleToggle(event.key, ch.key, v)
                        }
                        aria-label={`${ch.label} for ${event.label}`}
                      />
                    </div>
                  );
                })}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </SettingsSection>
  );
}
