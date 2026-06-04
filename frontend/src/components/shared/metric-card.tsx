import { TrendingUp, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export interface MetricCardProps {
  title: string;
  value: string | number;
  change: number;
  changeLabel: string;
  icon: React.ElementType;
}

export function MetricCard({
  title,
  value,
  change,
  changeLabel,
  icon: Icon,
}: MetricCardProps) {
  const isPositive = change >= 0;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <Icon className="size-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold lg:text-3xl">{value}</div>
        <p className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
          {isPositive ? (
            <TrendingUp className="size-3 text-emerald-500" />
          ) : (
            <TrendingDown className="size-3 text-red-500" />
          )}
          <span
            className={cn(isPositive ? "text-emerald-500" : "text-red-500")}
          >
            {isPositive ? "+" : ""}
            {change}%
          </span>{" "}
          {changeLabel}
        </p>
      </CardContent>
    </Card>
  );
}
