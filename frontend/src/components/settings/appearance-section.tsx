"use client";

import { Monitor, Moon, Sun } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useTheme } from "@/components/theme-provider";
import { SettingsRow, SettingsSection } from "./settings-section";
import { updatePreferences } from "@/lib/mock/admin-profile";
import { useAdminPreferences } from "@/hooks/use-admin-profile";
import { cn } from "@/lib/utils";
import type { AdminPreferences } from "@/types";

type ThemeOption = AdminPreferences["theme"];
type DensityOption = AdminPreferences["density"];

const THEME_OPTIONS: {
  value: ThemeOption;
  label: string;
  icon: React.ElementType;
}[] = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "system", label: "System", icon: Monitor },
];

const DENSITY_OPTIONS: { value: DensityOption; label: string }[] = [
  { value: "compact", label: "Compact" },
  { value: "comfortable", label: "Comfortable" },
  { value: "spacious", label: "Spacious" },
];

const DIGEST_OPTIONS: {
  value: AdminPreferences["emailDigest"];
  label: string;
}[] = [
  { value: "off", label: "Off" },
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
];

export function AppearanceSection() {
  const { theme, setTheme } = useTheme();
  const prefs = useAdminPreferences();

  const handleTheme = (next: ThemeOption) => {
    setTheme(next);
    updatePreferences({ theme: next });
    toast.success(`Theme set to ${next}`);
  };

  return (
    <SettingsSection
      id="appearance"
      title="Appearance"
      description="Customize how the dashboard looks and feels."
    >
      <Card>
        <CardContent className="divide-y divide-border">
          <div className="py-4 first:pt-2">
            <SettingsRow
              label="Theme"
              description="Pick your preferred color mode."
              inline={false}
              control={
                <div className="grid grid-cols-3 gap-2 max-w-md">
                  {THEME_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = theme === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleTheme(opt.value)}
                        className={cn(
                          "flex flex-col items-center gap-2 rounded-lg border-2 p-3 text-xs font-semibold transition-all",
                          active
                            ? "border-primary bg-primary/5 text-primary shadow-sm"
                            : "border-border hover:border-foreground/20 text-muted-foreground"
                        )}
                      >
                        <Icon className="size-5" />
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              }
            />
          </div>

          <div className="py-4">
            <SettingsRow
              label="Density"
              description="Adjust spacing for tables and lists."
              control={
                <Select
                  value={prefs.density}
                  onValueChange={(v) => {
                    if (!v) return;
                    updatePreferences({ density: v as DensityOption });
                    toast.success("Density updated");
                  }}
                >
                  <SelectTrigger className="h-9 w-44">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DENSITY_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              }
            />
          </div>

          <div className="py-4 last:pb-2">
            <SettingsRow
              label="Email digest"
              description="Receive a summary of activity by email."
              control={
                <Select
                  value={prefs.emailDigest}
                  onValueChange={(v) => {
                    if (!v) return;
                    updatePreferences({
                      emailDigest: v as AdminPreferences["emailDigest"],
                    });
                    toast.success("Email digest updated");
                  }}
                >
                  <SelectTrigger className="h-9 w-44">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {DIGEST_OPTIONS.map((o) => (
                      <SelectItem key={o.value} value={o.value}>
                        {o.label}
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
