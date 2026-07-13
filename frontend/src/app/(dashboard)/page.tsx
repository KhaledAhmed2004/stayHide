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

      </PageHeader>

      {/* KPI Stats — PauseKit-relevant */}
      <PauseKitStatCards />

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          {/* Revenue + User Growth */}
          <div className="grid gap-4 lg:grid-cols-7">
            <RevenueGrowthChart />
            <UserGrowthChart />
          </div>

          {/* Funnel + Recent Activity */}
          <div className="grid gap-4 lg:grid-cols-7">
            <SubscriberFunnelCard />
            <div className="lg:col-span-3 h-full">
              <RecentActivityCard />
            </div>
          </div>
        </TabsContent>

        <TabsContent value="reports" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-7">
            <TopTriggerFoodsCard />
            <TopSymptomsCard />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
