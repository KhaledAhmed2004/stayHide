"use client";

import { useEffect, useState } from "react";
import {
  Bell,
  Palette,
  Settings as SettingsIcon,
  Shield,
} from "lucide-react";
import { GeneralSection } from "@/components/settings/general-section";
import { AppearanceSection } from "@/components/settings/appearance-section";
import { NotificationsSection } from "@/components/settings/notifications-section";
import { SecuritySection } from "@/components/settings/security-section";
import { cn } from "@/lib/utils";

type SectionKey = "general" | "appearance" | "notifications" | "security";

const SECTIONS: {
  key: SectionKey;
  label: string;
  icon: React.ElementType;
  description: string;
}[] = [
  {
    key: "general",
    label: "General",
    icon: SettingsIcon,
    description: "Localization & regional preferences",
  },
  {
    key: "appearance",
    label: "Appearance",
    icon: Palette,
    description: "Theme, density, and layout",
  },
  {
    key: "notifications",
    label: "Notifications",
    icon: Bell,
    description: "Email, push, and in-app alerts",
  },
  {
    key: "security",
    label: "Security",
    icon: Shield,
    description: "Password, 2FA, and active sessions",
  },
];

function isSectionKey(value: string): value is SectionKey {
  return SECTIONS.some((s) => s.key === value);
}

export default function SettingsPage() {
  const [active, setActive] = useState<SectionKey>("general");

  // Read hash on mount + listen for changes (so Profile page deep-link to #security works)
  useEffect(() => {
    const sync = () => {
      const hash = window.location.hash.slice(1);
      if (isSectionKey(hash)) setActive(hash);
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  const handleSelect = (key: SectionKey) => {
    setActive(key);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", `#${key}`);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Manage your account preferences and workspace configuration.
        </p>
      </div>

      {/* Two-column layout: nav + content */}
      <div className="grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        {/* Sidebar nav */}
        <aside>
          <nav
            className="sticky top-4 flex flex-row gap-1 overflow-x-auto lg:flex-col"
            aria-label="Settings sections"
          >
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              const isActive = active === section.key;
              return (
                <button
                  key={section.key}
                  onClick={() => handleSelect(section.key)}
                  className={cn(
                    "group flex items-center gap-2.5 rounded-md px-3 py-2 text-left text-sm font-medium transition-colors",
                    "shrink-0 lg:shrink",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon
                    className={cn(
                      "size-4 shrink-0",
                      isActive
                        ? "text-primary"
                        : "text-muted-foreground group-hover:text-foreground"
                    )}
                  />
                  <span className="hidden lg:inline">{section.label}</span>
                  <span className="lg:hidden">{section.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Content */}
        <div className="min-w-0 space-y-8">
          {active === "general" && <GeneralSection />}
          {active === "appearance" && <AppearanceSection />}
          {active === "notifications" && <NotificationsSection />}
          {active === "security" && <SecuritySection />}
        </div>
      </div>
    </div>
  );
}
