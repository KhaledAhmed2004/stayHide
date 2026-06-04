# Frontend Setup Blueprint

> **Claude ei file read kore instant frontend setup korte parbe — kono research/token burn lagbe na.**
> Command: `/setup-frontend` use koro replicate korte.

---

## Step 1: Create frontend/ folder + install Next.js

```bash
mkdir -p frontend
cd frontend
npx create-next-app@latest . --ts --tailwind --eslint --app --src-dir --import-alias "@/*" --turbopack --yes
```

## Step 2: Install shadcn/ui

```bash
cd frontend
npx shadcn@latest init -d
npx shadcn@latest add button card badge input select separator avatar dropdown-menu skeleton sonner dialog progress tooltip label textarea alert-dialog -y
```

**shadcn components (16):**
button, card, badge, input, select, separator, avatar, dropdown-menu, skeleton, sonner, dialog, progress, tooltip, label, textarea, alert-dialog

## Step 3: Create folder structure

```bash
cd frontend/src
mkdir -p \
  app/\(auth\)/login \
  app/\(dashboard\) \
  components/layout \
  components/shared \
  hooks \
  services \
  types \
  constants
```

## Step 4: Create files (exact content below)

---

### frontend/.env.example
```
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### frontend/.env.local
```
# Backend API URL
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

### frontend/.gitignore
```
node_modules/
.next/
out/
build/
dist/
.env*
!.env.example
.DS_Store
*.pem
npm-debug.log*
yarn-debug.log*
*.tsbuildinfo
next-env.d.ts
.vercel
```

---

### frontend/src/app/layout.tsx
```tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "APP_NAME",
  description: "APP_DESCRIPTION",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <TooltipProvider>{children}</TooltipProvider>
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}
```

### frontend/src/app/page.tsx
```tsx
import { redirect } from "next/navigation";

export default function Home() {
  redirect("/MAIN_ROUTE");
}
```

### frontend/src/app/(auth)/layout.tsx
```tsx
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="w-full max-w-md">{children}</div>
    </div>
  );
}
```

### frontend/src/app/(dashboard)/layout.tsx
```tsx
import { DashboardLayout } from "@/components/layout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
```

---

### frontend/src/components/layout/sidebar.tsx
```tsx
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard } from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  // Add nav items here
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="flex h-screen w-64 flex-col border-r bg-white">
      <div className="flex h-16 items-center border-b px-6">
        <h1 className="text-xl font-bold">APP_NAME</h1>
      </div>

      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const isActive =
            item.href === "/"
              ? pathname === "/"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                isActive
                  ? "bg-gray-100 text-gray-900"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
```

### frontend/src/components/layout/header.tsx
```tsx
"use client";

export function Header() {
  return (
    <header className="flex h-16 items-center justify-between border-b bg-white px-6">
      <div />
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-full bg-gray-200" />
          <span className="text-sm font-medium">User</span>
        </div>
      </div>
    </header>
  );
}
```

### frontend/src/components/layout/dashboard-layout.tsx
```tsx
"use client";

import { Sidebar } from "./sidebar";
import { Header } from "./header";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto bg-gray-50 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
```

### frontend/src/components/layout/index.ts
```ts
export { Sidebar } from "./sidebar";
export { Header } from "./header";
export { DashboardLayout } from "./dashboard-layout";
```

---

### frontend/src/services/api.ts
```ts
import type { ApiError } from "@/types";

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
      headers: { ...headers },
    };

    if (body instanceof FormData) {
      config.body = body;
    } else if (body) {
      config.headers = {
        ...config.headers,
        "Content-Type": "application/json",
      };
      config.body = JSON.stringify(body);
    }

    const response = await fetch(`${this.baseUrl}${endpoint}`, config);

    if (!response.ok) {
      const error: ApiError = await response.json();
      throw error;
    }

    return response.json();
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
```

### frontend/src/hooks/use-debounce.ts
```ts
import { useEffect, useState } from "react";

export function useDebounce<T>(value: T, delay: number = 300): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}
```

### frontend/src/types/index.ts
```ts
// API Types — shob project e common
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> extends ApiResponse<T> {
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

export interface ApiError {
  success: false;
  message: string;
  errors?: { field: string; message: string }[];
}

// Add project-specific types below
```

### frontend/src/constants/index.ts
```ts
// Pagination
export const DEFAULT_PAGE_SIZE = 12;

// Validation
export const PHOTO_MAX_SIZE = 2 * 1024 * 1024; // 2MB
export const PHOTO_ACCEPTED_TYPES = ["image/jpeg", "image/png", "image/webp"];

// Add project-specific constants below
```

---

## Step 5: Replace placeholders

| Placeholder | Replace with |
|-------------|-------------|
| `APP_NAME` | Project er actual name |
| `APP_DESCRIPTION` | Project er description |
| `MAIN_ROUTE` | Root redirect route (e.g., `/dashboard`) |
| Sidebar navItems | Actual nav items add koro |
| types/index.ts | Project-specific types add koro |
| constants/index.ts | Project-specific constants add koro |

## Step 6: Verify

```bash
cd frontend && npm run build
```

0 errors hole setup complete.
