"use client";

import { Pie, PieChart } from "recharts";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartData = [
  { phase: "planning", count: 3, fill: "var(--color-planning)" },
  { phase: "design", count: 2, fill: "var(--color-design)" },
  { phase: "frontend", count: 4, fill: "var(--color-frontend)" },
  { phase: "backend", count: 3, fill: "var(--color-backend)" },
  { phase: "testing", count: 2, fill: "var(--color-testing)" },
];

const chartConfig = {
  count: { label: "Projects" },
  planning: { label: "Planning", color: "var(--color-chart-1)" },
  design: { label: "Design", color: "var(--color-chart-2)" },
  frontend: { label: "Frontend", color: "var(--color-chart-3)" },
  backend: { label: "Backend", color: "var(--color-chart-4)" },
  testing: { label: "Testing", color: "var(--color-chart-5)" },
} satisfies ChartConfig;

export function PhaseDistributionChart() {
  return (
    <Card className="col-span-1 lg:col-span-3">
      <CardHeader>
        <CardTitle>Phase Distribution</CardTitle>
        <CardDescription>Projects by current phase</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="mx-auto h-[300px] w-full">
          <PieChart accessibilityLayer>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={chartData}
              dataKey="count"
              nameKey="phase"
              innerRadius={60}
              strokeWidth={5}
            />
            <ChartLegend content={<ChartLegendContent nameKey="phase" />} />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
