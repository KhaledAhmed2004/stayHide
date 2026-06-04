import {
  PauseKitStatCards,
  RevenueGrowthChart,
  UserGrowthChart,
  SubscriberFunnelCard,
  TopSymptomsCard,
  TopTriggerFoodsCard,
  RecentActivityCard,
} from "@/components/dashboard";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { PageHeader } from "@/components/shared/page-header";
import {
  CalendarDays,
  Download,
  FileSpreadsheet,
  FileText,
} from "lucide-react";

export default function DashboardPage() {
  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
  const formatDate = (d: Date) =>
    d.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <PageHeader
        title="Overview"
        description="PauseKit subscriber, engagement, and revenue at a glance."
      >
        <Button variant="outline" size="sm" className="gap-2 text-xs">
          <CalendarDays className="size-3.5" />
          <span>
            {formatDate(startOfMonth)} – {formatDate(today)}
          </span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button variant="outline" size="sm" className="gap-2 text-xs" />
            }
          >
            <Download className="size-3.5" />
            Export
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <FileSpreadsheet className="mr-2 size-4" />
              Export as Excel
            </DropdownMenuItem>
            <DropdownMenuItem>
              <FileText className="mr-2 size-4" />
              Export as PDF
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </PageHeader>

      {/* KPI Stats — PauseKit-relevant */}
      <PauseKitStatCards />

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="reports" disabled>
            Reports
          </TabsTrigger>
          <TabsTrigger value="activity" disabled>
            Activity
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Revenue + User Growth */}
          <div className="grid gap-4 lg:grid-cols-7">
            <RevenueGrowthChart />
            <UserGrowthChart />
          </div>

          {/* Funnel + Top Trigger Foods */}
          <div className="grid gap-4 lg:grid-cols-7">
            <SubscriberFunnelCard />
            <TopTriggerFoodsCard />
          </div>

          {/* Top Symptoms + Recent Activity */}
          <div className="grid gap-4 lg:grid-cols-7">
            <TopSymptomsCard />
            <div className="lg:col-span-3">
              <RecentActivityCard />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
