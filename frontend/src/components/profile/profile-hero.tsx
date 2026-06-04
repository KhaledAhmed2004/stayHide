"use client";

import { useRef } from "react";
import { Camera, Shield } from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { updateProfile } from "@/lib/mock/admin-profile";
import { cn } from "@/lib/utils";
import type { AdminProfile } from "@/types";

interface ProfileHeroProps {
  profile: AdminProfile;
}

function getInitials(first: string, last: string): string {
  return `${first[0] ?? ""}${last[0] ?? ""}`.toUpperCase() || "AD";
}

export function ProfileHero({ profile }: ProfileHeroProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      updateProfile({ avatarUrl: reader.result as string });
      toast.success("Profile photo updated");
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveAvatar = () => {
    updateProfile({ avatarUrl: null });
    toast.success("Profile photo removed");
  };

  return (
    <div className="relative overflow-hidden rounded-xl border bg-linear-to-br from-primary/15 via-primary/5 to-transparent">
      <div className="absolute inset-0 bg-grid-pattern opacity-30" />
      <div className="relative px-6 py-8 sm:px-8 sm:py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex items-end gap-5">
            <div className="relative">
              <Avatar className="size-24 border-4 border-background shadow-lg sm:size-28">
                {profile.avatarUrl ? (
                  <AvatarImage src={profile.avatarUrl} alt={profile.firstName} />
                ) : (
                  <AvatarFallback className="bg-primary text-2xl font-bold text-primary-foreground">
                    {getInitials(profile.firstName, profile.lastName)}
                  </AvatarFallback>
                )}
              </Avatar>
              <button
                onClick={() => fileRef.current?.click()}
                className={cn(
                  "absolute -bottom-1 -right-1 flex size-9 items-center justify-center rounded-full",
                  "bg-background ring-2 ring-background shadow-md hover:bg-muted transition-colors",
                  "focus:outline-hidden focus:ring-2 focus:ring-primary"
                )}
                aria-label="Upload profile photo"
              >
                <Camera className="size-4" />
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleAvatarChange}
              />
            </div>
            <div className="pb-1">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                {profile.firstName} {profile.lastName}
              </h1>
              <p className="mt-0.5 text-sm text-muted-foreground">
                {profile.jobTitle} · {profile.department}
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <Badge
                  variant="outline"
                  className="border-primary/30 bg-primary/10 font-semibold text-primary"
                >
                  <Shield className="mr-1 size-3" />
                  Administrator
                </Badge>
                {profile.twoFactorEnabled && (
                  <Badge
                    variant="outline"
                    className="border-emerald-500/30 bg-emerald-500/10 font-semibold text-emerald-700 dark:text-emerald-400"
                  >
                    2FA enabled
                  </Badge>
                )}
              </div>
            </div>
          </div>
          {profile.avatarUrl && (
            <Button
              variant="ghost"
              size="sm"
              onClick={handleRemoveAvatar}
              className="self-start sm:self-end"
            >
              Remove photo
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
