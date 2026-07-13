import { api } from "./api";

export interface GrowthMetrics {
  meta: {
    comparisonPeriod: string;
  };
  activeSubscribers: {
    value: number;
    trialCount: number;
    changePct: number;
    direction: "up" | "down" | "neutral";
  };
  mrr: {
    value: number;
    currency: string;
    formatted: string;
    annualized: number;
    annualizedFormatted: string;
    changePct: number;
    direction: "up" | "down" | "neutral";
  };
  trialsEndingSoon: {
    value: number;
    windowHours: number;
    changePct: number;
    direction: "up" | "down" | "neutral";
  };
  totalMembers: {
    value: number;
    payingCount: number;
    trialCount: number;
    changePct: number;
    direction: "up" | "down" | "neutral";
  };
}

export interface ChartMetric {
  month: string;
  revenue: number;
  newMembers: number;
  activeSubscribers: number;
  newUsers: number;
  activeUsers: number;
}

export interface ChartMetricsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: ChartMetric[];
}

export interface GrowthMetricsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: GrowthMetrics;
}

export interface RecentActivity {
  id: string;
  type: string;
  title: string;
  status: string;
  timestamp: string;
  image?: string;
}

export interface RecentActivitiesResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: RecentActivity[];
}

export interface SupportTicketStatsData {
  total: number;
  openTickets: {
    new: number;
    active: number;
    pending: number;
  };
  awaitingReply: number;
  slaBreaching: number;
  avgFirstResponseHours: number;
  avgResolutionHours: number;
  byStatus: Record<string, number>;
  byPriority: Record<string, number>;
  byCategory: Record<string, number>;
}

export interface SupportTicketStatsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: SupportTicketStatsData;
}

export interface SubscriberFunnelMetrics {
  totalMembers: number;
  free: number;
  trialing: number;
  active: number;
  cancelled: number;
  trialConversionRate: number;
  churnRate: number;
}

export interface SubscriberFunnelResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: SubscriberFunnelMetrics;
}

export interface TriggerFoodItem {
  name: string;
  count: number;
}

export interface TriggerFoodsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: TriggerFoodItem[];
}

export interface TrackedSymptomItem {
  name: string;
  severity: number;
  reports: number;
  trend: number;
}

export interface TrackedSymptomsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: TrackedSymptomItem[];
}

export interface AllSymptomsStatsItem {
  id: string;
  rank: number;
  name: string;
  trackingType: string;
  analytics: {
    commonness: {
      percentage: number;
      affectedUsers: number;
      eligibleUsers: number;
    };
    severity: {
      average: number | null;
      scale: number;
    };
    logs: {
      total: number;
    };
    trend: {
      metric: string;
      changePercentage: number | null;
      direction: 'up' | 'down' | 'neutral';
      points: number[];
    };
  };
}

export interface AllSymptomsStatsResponse {
  success: boolean;
  statusCode: number;
  message: string;
  data: {
    period: {
      key: string;
      start: string;
      end: string;
      timezone: string;
    };
    items: AllSymptomsStatsItem[];
  };
}

export const adminService = {
  getGrowthMetrics: async (): Promise<GrowthMetricsResponse> => {
    return api.get<GrowthMetricsResponse>("/v1/admin/growth-metrics");
  },
  getChartMetrics: async (): Promise<ChartMetricsResponse> => {
    return api.get<ChartMetricsResponse>("/v1/admin/chart-metrics");
  },
  getRecentActivities: async (): Promise<RecentActivitiesResponse> => {
    return api.get<RecentActivitiesResponse>("/v1/admin/recent-activities");
  },
  getSubscriberFunnel: async (): Promise<SubscriberFunnelResponse> => {
    return api.get<SubscriberFunnelResponse>("/v1/admin/subscriber-funnel");
  },
  getSupportTicketStats: async (): Promise<SupportTicketStatsResponse> => {
    return api.get<SupportTicketStatsResponse>("/v1/support-tickets/admin/stats");
  },
  getTopTriggerFoods: async (): Promise<TriggerFoodsResponse> => {
    return api.get<TriggerFoodsResponse>("/v1/admin/trigger-foods");
  },
  getTopTrackedSymptoms: async (): Promise<TrackedSymptomsResponse> => {
    return api.get<TrackedSymptomsResponse>("/v1/admin/tracked-symptoms");
  },
  getAllSymptomsStats: async (): Promise<AllSymptomsStatsResponse> => {
    return api.get<AllSymptomsStatsResponse>("/v1/admin/all-symptoms-stats");
  }
};
