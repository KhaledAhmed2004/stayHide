"use client";

import { useState, useEffect } from "react";
import type { 
  ManagedUser, 
  ManagedUserStatus, 
  SubscriptionPlan, 
  SubscriptionStatus, 
  EngagementLevel 
} from "@/types";
import { api } from "@/services/api";

interface ApiUserResponse extends Omit<ManagedUser, "status" | "plan" | "subscriptionStatus" | "engagement"> {
  status?: string;
  plan?: string;
  subscriptionStatus?: string;
  engagement?: string;
}

export function useUsers(): ManagedUser[] {
  const [users, setUsers] = useState<ManagedUser[]>([]);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await api.get<{ data: ApiUserResponse[] }>("/v1/users");
        
        // Map backend response fields to what frontend expects
        const mappedUsers: ManagedUser[] = response.data.map(u => ({
          ...u,
          status: (u.status || "active").toLowerCase() as ManagedUserStatus,
          plan: (u.plan || "free").toLowerCase() as SubscriptionPlan,
          subscriptionStatus: (u.subscriptionStatus || "free").toLowerCase() as SubscriptionStatus,
          engagement: (u.engagement || "low").toLowerCase() as EngagementLevel,
          mrr: u.mrr || 0,
          conditions: u.conditions || [],
          location: u.location || null,
          menopauseType: u.menopauseType || "unknown",
          hrtStatus: u.hrtStatus || "not_on_hrt",
          cancerSurvivor: u.cancerSurvivor || false,
          flagged: u.flagged || false,
          notes: u.notes || null,
          phone: u.phone || null,
          emailOptIn: u.emailOptIn || false,
          newsletterSubscribed: u.newsletterSubscribed || false,
        }));
        setUsers(mappedUsers);
      } catch (error) {
        console.error("Failed to fetch users:", error);
      }
    }
    fetchUsers();
  }, []);

  return users;
}
