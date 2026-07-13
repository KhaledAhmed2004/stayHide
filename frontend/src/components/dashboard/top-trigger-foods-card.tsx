"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  TriangleAlert,
  Coffee,
  Milk,
  Wine,
  Candy,
  Flame,
  Wheat,
  Utensils,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { adminService, type TriggerFoodItem } from "@/services/admin.service";
import { cn } from "@/lib/utils";

const FOOD_META: Record<string, any> = {
  coffee: { icon: Coffee, color: "text-amber-600", bg: "bg-amber-600/10", barColor: "bg-amber-600" },
  dairy: { icon: Milk, color: "text-blue-400", bg: "bg-blue-400/10", barColor: "bg-blue-400" },
  "red wine": { icon: Wine, color: "text-rose-500", bg: "bg-rose-500/10", barColor: "bg-rose-500" },
  sugar: { icon: Candy, color: "text-pink-500", bg: "bg-pink-500/10", barColor: "bg-pink-500" },
  "spicy fo": { icon: Flame, color: "text-orange-500", bg: "bg-orange-500/10", barColor: "bg-orange-500" },
  spicy: { icon: Flame, color: "text-orange-500", bg: "bg-orange-500/10", barColor: "bg-orange-500" },
  gluten: { icon: Wheat, color: "text-yellow-600", bg: "bg-yellow-600/10", barColor: "bg-yellow-600" },
};
const DEFAULT_META = { icon: Utensils, color: "text-emerald-500", bg: "bg-emerald-500/10", barColor: "bg-emerald-500" };

export function TopTriggerFoodsCard() {
  const [top, setTop] = useState<TriggerFoodItem[]>([]);

  useEffect(() => {
    adminService.getTopTriggerFoods().then((res) => {
      if (res.success) {
        setTop(res.data.slice(0, 6));
      }
    });
  }, []);

  const max = top[0]?.count ?? 1;

  return (
    <Card className="lg:col-span-3 flex flex-col">
      <CardHeader className="flex flex-row items-center justify-between pb-6">
        <div className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-amber-500/10">
            <TriangleAlert className="size-5 text-amber-500" />
          </div>
          <div>
            <CardTitle className="text-base font-semibold">Top trigger foods</CardTitle>
            <p className="text-sm text-muted-foreground mt-0.5">
              Most logged trigger foods affecting symptoms.
            </p>
          </div>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="h-9 gap-2 bg-transparent hover:bg-muted"
          nativeButton={false}
          render={<Link href="/foods" />}
        >
          View all
          <ArrowRight className="size-3.5" />
        </Button>
      </CardHeader>
      <CardContent className="flex-1 pb-4">
        {top.length === 0 ? (
          <p className="text-sm text-muted-foreground py-6 text-center">
            No trigger food data yet
          </p>
        ) : (
          <ul className="space-y-3">
            {top.map((f, idx) => (
              <FoodRow key={f.name} food={f} rank={idx + 1} max={max} />
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}

function FoodRow({ food, rank, max }: { food: TriggerFoodItem; rank: number; max: number }) {
  const meta = FOOD_META[food.name.toLowerCase()] || DEFAULT_META;
  const Icon = meta.icon;
  const pct = Math.max((food.count / max) * 100, 2); // min 2% width
  
  return (
    <li className="group flex items-center gap-4 rounded-2xl border border-border/50 bg-card/50 p-4 transition-colors hover:bg-muted/50">
      {/* Rank */}
      <RankBadge rank={rank} />

      {/* Icon with colored bg */}
      <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-xl", meta.bg)}>
        <Icon className={cn("size-5", meta.color)} />
      </div>

      {/* Title */}
      <div className="min-w-[80px] flex-1">
        <h4 className="text-sm font-semibold text-foreground capitalize">{food.name}</h4>
      </div>

      {/* Progress Bar */}
      <div className="hidden min-w-[80px] flex-col gap-1.5 sm:flex flex-1">
        <div className="flex items-center gap-3">
          <div className="relative h-2 flex-1 overflow-hidden rounded-full bg-muted">
            <div
              className={cn("absolute inset-y-0 left-0 rounded-full", meta.barColor)}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Logs Count */}
      <div className="min-w-[60px] text-right">
        <span className="block text-sm font-bold tabular-nums text-foreground">
          {food.count.toLocaleString()}
        </span>
        <span className="block text-[10px] text-muted-foreground">logs</span>
      </div>
    </li>
  );
}

function RankBadge({ rank }: { rank: number }) {
  if (rank > 3) {
    return (
      <div className="flex size-7 shrink-0 items-center justify-center rounded-full border bg-amber-500/10 text-amber-500 border-amber-500/20 text-xs font-bold">
        {rank}
      </div>
    );
  }

  const themes = [
    { text: "text-[#fbc02d]", bg: "fill-[#fbc02d]/20", stroke: "stroke-[#fbc02d]" }, // Gold
    { text: "text-[#cfd8dc]", bg: "fill-[#cfd8dc]/20", stroke: "stroke-[#cfd8dc]" }, // Silver
    { text: "text-[#d84315]", bg: "fill-[#d84315]/20", stroke: "stroke-[#d84315]" }, // Bronze
  ];
  
  const theme = themes[rank - 1];

  return (
    <div className={cn("relative flex size-8 shrink-0 items-center justify-center", theme.text)}>
      <svg viewBox="0 0 24 30" className="absolute inset-0 size-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 2 h4 v3 h-4 z" className={cn(theme.bg, theme.stroke)} strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M7 18 v9 l5 -3 l5 3 v-9" className={cn(theme.bg, theme.stroke)} strokeWidth="1.5" strokeLinejoin="round" />
        <circle cx="12" cy="11" r="8" className={theme.bg} />
        <circle cx="12" cy="11" r="8" className={theme.stroke} strokeWidth="1.5" />
        <circle cx="12" cy="11" r="6" className={theme.bg} />
      </svg>
      <span className="relative z-10 text-[11px] font-bold mt-[-5px]">{rank}</span>
    </div>
  );
}
