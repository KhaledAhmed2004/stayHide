"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Folder, 
  PlayCircle, 
  CheckCircle2, 
  TrendingUp, 
  TrendingDown, 
  Clock 
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectStatCardProps {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
  description?: string;
  trend?: {
    value: number;
    isPositive: boolean;
  };
}

function ProjectStatCard({ 
  title, 
  value, 
  icon: Icon, 
  color, 
  description,
  trend 
}: ProjectStatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={cn("p-2 rounded-lg bg-slate-50", color)}>
          <Icon className="size-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold lg:text-3xl">{value}</div>
        {(description || trend) && (
          <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
            {trend && (
              <span className={cn(
                "flex items-center gap-0.5 font-medium",
                trend.isPositive ? "text-emerald-500" : "text-red-500"
              )}>
                {trend.isPositive ? <TrendingUp className="size-3" /> : <TrendingDown className="size-3" />}
                {trend.isPositive ? "+" : ""}{trend.value}%
              </span>
            )}
            <span>{description}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

interface ProjectStatsBarProps {
  total: number;
  active: number;
  completed: number;
}

export function ProjectStatsBar({
  total,
  active,
  completed,
}: ProjectStatsBarProps) {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      <ProjectStatCard
        title="Total Projects"
        value={total}
        icon={Folder}
        color="text-blue-500"
        description="All-time projects"
      />
      <ProjectStatCard
        title="Active"
        value={active}
        icon={PlayCircle}
        color="text-emerald-500"
        description="Currently in progress"
        trend={{ value: 12, isPositive: true }}
      />
      <ProjectStatCard
        title="Completed"
        value={completed}
        icon={CheckCircle2}
        color="text-blue-600"
        description="Full delivery cycles"
      />
    </div>
  );
}
