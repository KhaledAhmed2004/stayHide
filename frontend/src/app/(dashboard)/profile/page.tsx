"use client";

import Link from "next/link";
import {
  Calendar,
  Clock,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Phone,
  Settings as SettingsIcon,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ProfileHero } from "@/components/profile/profile-hero";
import { PersonalInfoForm } from "@/components/profile/personal-info-form";
import { useAdminProfile } from "@/hooks/use-admin-profile";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString(undefined, {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

function relativeTime(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.floor(diff / 60_000);
  const hr = Math.floor(min / 60);
  const day = Math.floor(hr / 24);
  if (min < 1) return "Just now";
  if (min < 60) return `${min}m ago`;
  if (hr < 24) return `${hr}h ago`;
  if (day < 30) return `${day}d ago`;
  return formatDate(iso);
}

export default function ProfilePage() {
  const profile = useAdminProfile();

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Profile</h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            Manage your personal information and how you appear in the workspace.
          </p>
        </div>
        <Button variant="outline" render={<Link href="/settings" />}>
          <SettingsIcon className="mr-1.5 size-3.5" />
          Open settings
        </Button>
      </div>

      <ProfileHero profile={profile} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="space-y-6 min-w-0">
          <PersonalInfoForm profile={profile} />
        </div>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Contact
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <ContactRow icon={Mail} label="Email" value={profile.email} />
              {profile.phone && (
                <ContactRow icon={Phone} label="Phone" value={profile.phone} />
              )}
              {profile.location && (
                <ContactRow
                  icon={MapPin}
                  label="Location"
                  value={profile.location}
                />
              )}
              <ContactRow
                icon={Globe}
                label="Timezone"
                value={profile.timezone}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                Account
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-muted-foreground">
                  <Calendar className="size-3.5" />
                  Member since
                </div>
                <span className="text-right font-medium">
                  {formatDate(profile.createdAt)}
                </span>
              </div>
              <Separator />
              <div className="flex items-start justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-muted-foreground">
                  <Clock className="size-3.5" />
                  Last sign-in
                </div>
                <span className="text-right font-medium">
                  {relativeTime(profile.lastLoginAt)}
                </span>
              </div>
              <Separator />
              <Link
                href="/settings#security"
                className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
              >
                Manage security
                <ExternalLink className="size-3" />
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

function ContactRow({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ElementType;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-2">
      <div className="inline-flex items-center gap-2 text-muted-foreground">
        <Icon className="size-3.5" />
        {label}
      </div>
      <span className="text-right font-medium break-all">{value}</span>
    </div>
  );
}
