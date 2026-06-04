"use client";

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts";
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
  { month: "Jan", completed: 3, active: 5, onHold: 1 },
  { month: "Feb", completed: 4, active: 6, onHold: 2 },
  { month: "Mar", completed: 5, active: 4, onHold: 1 },
  { month: "Apr", completed: 2, active: 7, onHold: 3 },
  { month: "May", completed: 6, active: 5, onHold: 1 },
  { month: "Jun", completed: 4, active: 8, onHold: 2 },
];

const chartConfig = {
  completed: {
    label: "Completed",
    color: "var(--color-chart-1)",
  },
  active: {
    label: "Active",
    color: "var(--color-chart-2)",
  },
  onHold: {
    label: "On Hold",
    color: "var(--color-chart-3)",
  },
} satisfies ChartConfig;

export function ProjectOverviewChart() {
  return (
    <Card className="col-span-1 lg:col-span-4">
      <CardHeader>
        <CardTitle>Projects Overview</CardTitle>
        <CardDescription>Monthly project status breakdown</CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px] w-full">
          <BarChart data={chartData} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <ChartLegend content={<ChartLegendContent />} />
            <Bar dataKey="completed" fill="var(--color-completed)" radius={4} />
            <Bar dataKey="active" fill="var(--color-active)" radius={4} />
            <Bar dataKey="onHold" fill="var(--color-onHold)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
