"use client";

import Link from "next/link";
import { ArrowRight, TriangleAlert, Utensils } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useFoods } from "@/hooks/use-foods";
import { cn } from "@/lib/utils";

const TRIGGER_LABELS: Record<string, string> = {
  caffeine: "Caffeine",
  alcohol: "Alcohol",
  sugar: "Sugar",
  spicy: "Spicy",
  dairy: "Dairy",
  gluten: "Gluten",
  soy: "Soy",
  histamine: "Histamine",
  msg: "MSG",
  phytoestrogen: "Phyto",
};

export function TopTriggerFoodsCard() {
  const foods = useFoods();
  const top = foods
    .filter((f) => f.status === "published" && f.impact === "trigger")
    .sort((a, b) => b.totalUserLogs - a.totalUserLogs)
    .slice(0, 6);

  const max = top[0]?.totalUserLogs ?? 1;

  return (
    <Card className="lg:col-span-3">
      <CardHeader className="flex flex-row items-start justify-between gap-2 space-y-0">
        <div>
          <CardTitle className="inline-flex items-center gap-2 text-base">
            <TriangleAlert className="size-4 text-amber-500" />
            Top trigger foods
          </CardTitle>
          <CardDescription>
            Most logged trigger foods affecting symptoms.
          </CardDescription>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="h-8 text-xs"
          nativeButton={false}
          render={<Link href="/foods" />}
        >
          View all
          <ArrowRight className="ml-1 size-3" />
        </Button>
      </CardHeader>
      <CardContent>
        {top.length === 0 ? (
          <p className="text-sm text-muted-foreground py-6 text-center">
            No trigger food data yet
          </p>
        ) : (
          <ul className="space-y-3">
            {top.map((food) => {
              const pct = (food.totalUserLogs / max) * 100;
              return (
                <li key={food.id} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <Utensils className="size-3 shrink-0 text-muted-foreground" />
                        <p className="truncate text-sm font-medium">
                          {food.name}
                        </p>
                      </div>
                      {food.triggers.length > 0 && (
                        <p className="mt-0.5 truncate text-[10px] text-muted-foreground">
                          {food.triggers
                            .slice(0, 3)
                            .map((t) => TRIGGER_LABELS[t] ?? t)
                            .join(" · ")}
                        </p>
                      )}
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-muted-foreground shrink-0">
                      {food.totalUserLogs.toLocaleString()}
                    </span>
                  </div>
                  <div className="relative h-1.5 overflow-hidden rounded-full bg-muted">
                    <div
                      className={cn(
                        "absolute inset-y-0 left-0 rounded-full bg-amber-500/70"
                      )}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
