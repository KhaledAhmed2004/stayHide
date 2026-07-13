"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Package, Tags, Receipt } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/billing", label: "Overview", icon: LayoutDashboard },
  { href: "/billing/plans", label: "Plan Settings", icon: Package },
  { href: "/billing/coupons", label: "Coupons", icon: Tags },
  { href: "/billing/refunds", label: "Refunds", icon: Receipt },
];

export function BillingNav() {
  const pathname = usePathname();

  return (
    <div className="border-b">
      <nav className="flex gap-1 overflow-x-auto -mb-px">
        {items.map((item) => {
          const isActive =
            item.href === "/billing"
              ? pathname === "/billing"
              : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group inline-flex items-center gap-2 border-b-2 px-3 py-2.5 text-sm font-medium transition-colors whitespace-nowrap",
                isActive
                  ? "border-primary text-foreground"
                  : "border-transparent text-muted-foreground hover:border-border hover:text-foreground"
              )}
            >
              <item.icon className="size-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
