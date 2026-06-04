"use client";

import { FolderKanban, Users, CheckCircle, Clock } from "lucide-react";
import { MetricCard, type MetricCardProps } from "@/components/shared/metric-card";

// Demo data — replace with API data later
const stats: MetricCardProps[] = [
  {
    title: "Active Projects",
    value: 12,
    change: 8.2,
    changeLabel: "from last month",
    icon: FolderKanban,
  },
  {
    title: "Team Members",
    value: 24,
    change: 4.1,
    changeLabel: "from last month",
    icon: Users,
  },
  {
    title: "Completed Projects",
    value: 86,
    change: 15.4,
    changeLabel: "from last month",
    icon: CheckCircle,
  },
  {
    title: "Avg. Completion",
    value: "68%",
    change: 12.3,
    changeLabel: "from last month",
    icon: Clock,
  },
];

export function DashboardStatCards() {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <MetricCard key={stat.title} {...stat} />
      ))}
    </div>
  );
}
