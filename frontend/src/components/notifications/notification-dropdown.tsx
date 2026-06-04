"use client";

import Link from "next/link";
import { Bell, Clock } from "lucide-react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";
import { useNotifications } from "@/hooks/use-notifications";
import {
  deleteNotification,
  formatRelativeTime,
  markRead,
} from "@/lib/mock/notifications";

const MAX_PREVIEW = 6;

export function NotificationDropdown() {
  const notifications = useNotifications();
  const unreadCount = notifications.filter((n) => n.unread).length;
  const preview = notifications.slice(0, MAX_PREVIEW);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        aria-label="Notifications"
        className={cn(
          buttonVariants({ variant: "ghost", size: "icon" }),
          "relative size-8"
        )}
      >
        <Bell className="size-4" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 flex size-4 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
            {unreadCount}
          </span>
        )}
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        className="w-[380px] overflow-hidden p-0"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b px-4 py-3">
          <h4 className="text-sm font-semibold">
            Notifications
            {unreadCount > 0 && (
              <span className="ml-2 text-xs font-medium text-muted-foreground">
                ({unreadCount} unread)
              </span>
            )}
          </h4>
          <Link
            href="/notifications"
            className="text-xs font-medium text-primary hover:underline"
          >
            View all
          </Link>
        </div>

        {/* List */}
        {preview.length === 0 ? (
          <div className="flex flex-col items-center justify-center gap-2 px-4 py-10 text-center">
            <div className="flex size-10 items-center justify-center rounded-full bg-muted">
              <Bell className="size-4 text-muted-foreground" />
            </div>
            <p className="text-sm font-medium">No notifications</p>
            <p className="text-xs text-muted-foreground">
              You&apos;re all caught up.
            </p>
          </div>
        ) : (
          <ScrollArea className="[&_[data-slot=scroll-area-viewport]]:max-h-[420px]">
            <div className="divide-y">
              {preview.map((n) => (
                <Link
                  key={n.id}
                  href={n.link ?? "/notifications"}
                  onClick={() => {
                    if (n.unread) markRead(n.id);
                  }}
                  className={cn(
                    "flex items-start gap-3 px-4 py-3 transition-colors hover:bg-muted/60",
                    n.unread && "bg-primary/[0.04]"
                  )}
                >
                  <Avatar className="mt-0.5 size-9 shrink-0">
                    <AvatarFallback
                      className={cn("text-xs font-medium", n.avatarBg)}
                    >
                      {n.initials}
                    </AvatarFallback>
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <p
                      className={cn(
                        "text-sm leading-tight truncate",
                        n.unread ? "font-semibold" : "font-medium"
                      )}
                    >
                      {n.title}
                    </p>
                    <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-muted-foreground">
                      {n.description}
                    </p>

                    {n.type === "request" && (
                      <div
                        className="mt-2 flex items-center gap-2"
                        onClick={(e) => e.preventDefault()}
                      >
                        <Button
                          size="sm"
                          className="h-7 px-3 text-xs"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            markRead(n.id);
                            toast.success(`Access granted to ${n.title}`);
                          }}
                        >
                          Accept
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          className="h-7 px-3 text-xs"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            deleteNotification(n.id);
                            toast.info("Request declined");
                          }}
                        >
                          Decline
                        </Button>
                      </div>
                    )}

                    <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="size-3" />
                      <span>{formatRelativeTime(n.createdAt)}</span>
                    </div>
                  </div>

                  {n.unread && (
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-primary" />
                  )}
                </Link>
              ))}
            </div>
          </ScrollArea>
        )}

        {/* Footer */}
        {preview.length > 0 && (
          <div className="border-t p-2">
            <Link
              href="/notifications"
              className="block w-full rounded-md px-3 py-2 text-center text-sm font-medium text-primary hover:bg-muted"
            >
              View all notifications
            </Link>
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
