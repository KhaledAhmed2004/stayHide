import type { ApiError } from "@/types";
import { logToServer } from "./logger";

const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;

type RequestOptions = {
  method?: "GET" | "POST" | "PATCH" | "DELETE";
  body?: Record<string, unknown> | FormData;
  headers?: Record<string, string>;
};

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  private async request<T>(
    endpoint: string,
    options: RequestOptions = {}
  ): Promise<T> {
    const { method = "GET", body, headers = {} } = options;

    const config: RequestInit = {
      method,
      headers: {
        ...headers,
      },
    };

    if (typeof window !== "undefined") {
      const token = localStorage.getItem("accessToken");
      if (token) {
        (config.headers as Record<string, string>)["Authorization"] = `Bearer ${token}`;
      }
    }

    if (body instanceof FormData) {
      config.body = body;
    } else if (body) {
      config.headers = {
        ...config.headers,
        "Content-Type": "application/json",
      };
      config.body = JSON.stringify(body);
    }

    const startTime = Date.now();

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, config);
      const data = await response.json().catch(() => null);
      const duration = Date.now() - startTime;

      // Clean debugging for development
      if (process.env.NODE_ENV !== "production") {
        const isSuccess = response.ok;
        
        // Clean up noisy fields like stack trace from backend
        let logData = data;
        if (data && typeof data === 'object') {
          logData = { ...data };
          delete logData.stack;
        }
        
        // Send log to Next.js Terminal
        logToServer(method, endpoint, response.status, duration, body, logData, !isSuccess).catch(() => {});
      }

      if (!response.ok) {
        // Tag this error so the catch block knows it's an API error we already logged
        if (data && typeof data === 'object') {
          data._isApiError = true;
        }

        if (response.status === 401 && typeof window !== "undefined") {
          const refreshToken = localStorage.getItem("refreshToken");
          if (refreshToken) {
            try {
              const refreshRes = await fetch(`${this.baseUrl}/v1/auth/refresh-token`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ refreshToken })
              });
              
              if (refreshRes.ok) {
                const refreshData = await refreshRes.json();
                if (refreshData?.success && refreshData?.data?.accessToken) {
                  localStorage.setItem("accessToken", refreshData.data.accessToken);
                  if (refreshData.data.refreshToken) {
                    localStorage.setItem("refreshToken", refreshData.data.refreshToken);
                  }
                  
                  // Retry original request
                  return this.request<T>(endpoint, options);
                }
              }
            } catch (err) {
              console.error("Refresh token request failed", err);
            }
          }

          // If no refresh token or refresh failed, force logout
          localStorage.removeItem("accessToken");
          localStorage.removeItem("refreshToken");
          localStorage.removeItem("user");
          if (window.location.pathname !== "/login") {
            window.location.href = "/login";
          }
        }

        throw data as ApiError;
      }

      return data as T;
    } catch (error: any) {
      // Only log if it's a true network error (fetch failed completely), not an API error we already handled
      if (process.env.NODE_ENV !== "production" && !error?._isApiError) {
        logToServer(method, endpoint, "NETWORK_ERROR", "?", body, error?.message || error, true).catch(() => {});
      }
      throw error;
    }
  }

  get<T>(endpoint: string) {
    return this.request<T>(endpoint);
  }

  post<T>(endpoint: string, body?: Record<string, unknown> | FormData) {
    return this.request<T>(endpoint, { method: "POST", body });
  }

  patch<T>(endpoint: string, body?: Record<string, unknown> | FormData) {
    return this.request<T>(endpoint, { method: "PATCH", body });
  }

  delete<T>(endpoint: string) {
    return this.request<T>(endpoint, { method: "DELETE" });
  }
}

export const api = new ApiClient(BASE_URL);
