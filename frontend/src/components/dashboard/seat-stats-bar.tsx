import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Users, UserCheck, UserPlus, HelpCircle } from "lucide-react";

interface SeatStatCardProps {
  title: string;
  value: number;
  icon: React.ElementType;
  color: string;
}

function SeatStatCard({ title, value, icon: Icon, color }: SeatStatCardProps) {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className={cn("size-4", color)} />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold lg:text-3xl">{value}</div>
      </CardContent>
    </Card>
  );
}

interface SeatStatsBarProps {
  total: number;
  occupied: number;
  available: number;
  unassigned: number;
}

export function SeatStatsBar({
  total,
  occupied,
  available,
  unassigned,
}: SeatStatsBarProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <SeatStatCard
        title="Total Seats"
        value={total}
        icon={Users}
        color="text-blue-500"
      />
      <SeatStatCard
        title="Occupied"
        value={occupied}
        icon={UserCheck}
        color="text-emerald-500"
      />
      <SeatStatCard
        title="Available"
        value={available}
        icon={UserPlus}
        color="text-amber-500"
      />
      <SeatStatCard
        title="Unassigned Members"
        value={unassigned}
        icon={HelpCircle}
        color="text-slate-500"
      />
    </div>
  );
}
