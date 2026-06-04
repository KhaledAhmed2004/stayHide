"use client";

import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SettingsRow, SettingsSection } from "./settings-section";
import {
  updatePreferences,
  updateProfile,
} from "@/lib/mock/admin-profile";
import {
  useAdminPreferences,
  useAdminProfile,
} from "@/hooks/use-admin-profile";
import type { AdminPreferences } from "@/types";

const TIMEZONES = [
  "America/Los_Angeles",
  "America/Denver",
  "America/Chicago",
  "America/New_York",
  "America/Sao_Paulo",
  "Europe/London",
  "Europe/Paris",
  "Europe/Berlin",
  "Asia/Dubai",
  "Asia/Dhaka",
  "Asia/Singapore",
  "Asia/Tokyo",
  "Australia/Sydney",
];

const LANGUAGES = [
  { code: "en-US", label: "English (US)" },
  { code: "en-GB", label: "English (UK)" },
  { code: "bn-BD", label: "Bangla" },
  { code: "es-ES", label: "Spanish" },
  { code: "fr-FR", label: "French" },
  { code: "de-DE", label: "German" },
  { code: "ja-JP", label: "Japanese" },
];

const DATE_FORMATS = [
  { value: "MMM d, yyyy", label: "Apr 25, 2026" },
  { value: "d MMM yyyy", label: "25 Apr 2026" },
  { value: "yyyy-MM-dd", label: "2026-04-25" },
  { value: "MM/dd/yyyy", label: "04/25/2026" },
  { value: "dd/MM/yyyy", label: "25/04/2026" },
];

const WEEK_STARTS: { value: AdminPreferences["weekStartsOn"]; label: string }[] =
  [
    { value: 0, label: "Sunday" },
    { value: 1, label: "Monday" },
    { value: 6, label: "Saturday" },
  ];

export function GeneralSection() {
  const profile = useAdminProfile();
  const prefs = useAdminPreferences();

  return (
    <SettingsSection
      id="general"
      title="General"
      description="Localization and regional preferences applied across the dashboard."
    >
      <Card>
        <CardContent className="divide-y divide-border">
          <div className="py-4 first:pt-2">
            <SettingsRow
              label="Timezone"
              description="All timestamps are shown in this timezone."
              control={
                <Select
                  value={profile.timezone}
                  onValueChange={(v) => {
                    if (!v) return;
                    updateProfile({ timezone: v });
                    toast.success("Timezone updated");
                  }}
                >
                  <SelectTrigger className="h-9 w-56">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {TIMEZONES.map((tz) => (
                      <SelectItem key={tz} value={tz}>
                        {tz.replace("_", " ")}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              }
            />
          </div>
          <div className="py-4">
            <SettingsRow
              label="Language"
              description="Interface language for menus, labels, and emails."
              control={
                <Select
                  value={profile.language}
                  onValueChange={(v) => {
                    if (!v) return;
                    updateProfile({ language: v });
                    toast.success("Language updated");
                  }}
                >
                  <SelectTrigger className="h-9 w-56">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {LANGUAGES.map((l) => (
                      <SelectItem key={l.code} value={l.code}>
                        {l.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              }
            />
          </div>
          <div className="py-4">
            <SettingsRow
              label="Date format"
              description="How dates are displayed in tables and exports."
              control={
                <Select
                  value={profile.dateFormat}
                  onValueChange={(v) => {
                    if (!v) return;
                    updateProfile({ dateFormat: v });
                    toast.success("Date format updated");
                  }}
                >
                  <SelectTrigger className="h-9 w-56">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DATE_FORMATS.map((f) => (
                      <SelectItem key={f.value} value={f.value}>
                        {f.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              }
            />
          </div>
          <div className="py-4 last:pb-2">
            <SettingsRow
              label="Week starts on"
              description="First day of the week in calendars and reports."
              control={
                <Select
                  value={String(prefs.weekStartsOn)}
                  onValueChange={(v) => {
                    if (!v) return;
                    updatePreferences({
                      weekStartsOn: Number(v) as AdminPreferences["weekStartsOn"],
                    });
                    toast.success("Week start updated");
                  }}
                >
                  <SelectTrigger className="h-9 w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {WEEK_STARTS.map((w) => (
                      <SelectItem key={w.value} value={String(w.value)}>
                        {w.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              }
            />
          </div>
        </CardContent>
      </Card>
    </SettingsSection>
  );
}
