"use client";

import { usePathname } from "next/navigation";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { LogOut, Settings, User, Search, ChevronRight } from "lucide-react";
import { NotificationDropdown } from "@/components/notifications/notification-dropdown";

const breadcrumbMap: Record<string, string> = {
  "/": "Dashboard",
  "/projects": "Projects",
  "/settings": "Settings",
};

export function Header() {
  const pathname = usePathname();

  const segments = pathname.split("/").filter(Boolean);
  const currentPage =
    breadcrumbMap[pathname] ||
    segments[segments.length - 1]?.replace(/-/g, " ") ||
    "";

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator
        orientation="vertical"
        className="mx-2 h-4 bg-foreground/15 data-vertical:self-center"
      />

      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1.5 text-sm">
        <span className="text-muted-foreground">Dashboard</span>
        {segments.length > 0 && (
          <>
            <ChevronRight className="size-3.5 text-muted-foreground" />
            <span className="font-medium capitalize">{currentPage}</span>
          </>
        )}
      </nav>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search Bar - Command Palette Style */}
      <Button
        variant="outline"
        className="relative h-8 w-64 justify-start rounded-md bg-muted/50 px-3 text-sm text-muted-foreground shadow-none hover:bg-muted"
      >
        <Search className="mr-2 size-4" />
        Search...
        <kbd className="pointer-events-none ml-auto inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
          <span className="text-xs">⌘</span>K
        </kbd>
      </Button>

      {/* Dark Mode Toggle */}
      <ThemeToggle />

      {/* Notification Bell */}
      <NotificationDropdown />

      <Separator
        orientation="vertical"
        className="mx-2 h-4 bg-foreground/15 data-vertical:self-center"
      />

      {/* User Menu */}
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button variant="ghost" className="relative h-8 w-8 rounded-full" />
          }
        >
          <Avatar className="size-8">
            <AvatarFallback className="text-xs">AD</AvatarFallback>
          </Avatar>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-56">
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">Admin User</p>
              <p className="text-xs leading-none text-muted-foreground">
                admin@team.com
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <User className="mr-2 size-4" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuItem>
            <Settings className="mr-2 size-4" />
            Settings
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <LogOut className="mr-2 size-4" />
            Log out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
