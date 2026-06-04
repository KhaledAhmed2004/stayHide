# Dashboard Blueprint

> Last synced: 2026-03-30 | Reference: shadcnuikit.com/dashboard/project-management

## Quick Start
```
/dashboard [name]   → ei command diye scaffold koro
```

---

## Page Structure (top → bottom)

```
┌─────────────────────────────────────────────────┐
│ Page Header: Title + Description + Actions       │
│   - h1 title, p description                     │
│   - Date range picker (Button outline)           │
│   - Export dropdown                              │
├─────────────────────────────────────────────────┤
│ Stat Cards Row: 4x MetricCard (grid 4 cols)      │
│   - MetricCard from @/components/shared/         │
│   - Props: title, value, change, changeLabel,    │
│     icon                                         │
├─────────────────────────────────────────────────┤
│ Tabs: Overview | Reports | Activity              │
│ ┌─────────────────────────────────────────────┐ │
│ │ Charts Row: 2 cards (lg:grid-cols-7)        │ │
│ │   - Left (lg:col-span-4): Bar/Area chart    │ │
│ │   - Right (lg:col-span-3): Pie/Donut chart  │ │
│ ├─────────────────────────────────────────────┤ │
│ │ Info Row: 2 cards (lg:grid-cols-7)          │ │
│ │   - Left (lg:col-span-4): List card         │ │
│ │   - Right (lg:col-span-3): Team/Stats card  │ │
│ ├─────────────────────────────────────────────┤ │
│ │ Data Table: Card wrapper                    │ │
│ │   - TanStack Table + shadcn Table           │ │
│ │   - Filter, Columns toggle, Pagination      │ │
│ │   - Row selection, Status badges, Actions    │ │
│ └─────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────┘
```

---

## Required shadcn Components
```bash
cd frontend && npx shadcn@latest add button card chart checkbox dialog dropdown-menu input pagination progress table tabs
```

Already installed (check `registry.md`):
avatar | badge | separator | skeleton | sonner | scroll-area | select | tooltip

## Required Packages
```bash
npm install @tanstack/react-table recharts
```

---

## File Structure
```
frontend/src/
├── app/(dashboard)/[feature]/
│   └── page.tsx                    ← Dashboard page
├── components/[feature]/
│   ├── index.ts                    ← Barrel exports
│   ├── stat-cards.tsx              ← MetricCard grid (uses shared)
│   ├── [name]-chart.tsx            ← Recharts chart in Card
│   ├── [name]-table.tsx            ← TanStack data table in Card
│   ├── [name]-card.tsx             ← Info/list card
│   └── ...
└── components/shared/
    └── metric-card.tsx             ← Reusable stat card
```

---

## Component Patterns

### 1. MetricCard (Reusable — `@/components/shared/metric-card`)
```tsx
import { MetricCard } from "@/components/shared/metric-card";

<MetricCard
  title="Active Projects"
  value={12}
  change={8.2}
  changeLabel="from last month"
  icon={FolderKanban}
/>
```
- Grid: `grid gap-4 md:grid-cols-2 lg:grid-cols-4`
- Auto green/red trend indicators

### 2. Chart Card (Recharts + shadcn Card)
```tsx
<Card className="lg:col-span-4">
  <CardHeader>
    <CardTitle>Chart Title</CardTitle>
    <CardDescription>Subtitle</CardDescription>
  </CardHeader>
  <CardContent>
    <ChartContainer config={chartConfig}>
      <BarChart | AreaChart | PieChart ... />
    </ChartContainer>
  </CardContent>
</Card>
```
- Uses `@/components/ui/chart` (ChartContainer, ChartTooltip, ChartLegend)
- Chart colors: `--chart-1` through `--chart-5` CSS vars

### 3. Data Table (TanStack + shadcn Table + Card)
```tsx
// Structure inside Card:
<Card>
  <CardHeader><CardTitle>Title</CardTitle></CardHeader>
  <CardContent className="space-y-4">
    {/* Toolbar */}
    <div className="flex items-center justify-between gap-4">
      <Input placeholder="Filter..." className="max-w-sm" />
      <DropdownMenu>  {/* Columns toggle */}
        <DropdownMenuTrigger render={<Button variant="outline" />}>
          Columns <ChevronDown />
        </DropdownMenuTrigger>
      </DropdownMenu>
    </div>
    {/* Table */}
    <Table>...</Table>
    {/* Footer */}
    <div className="flex items-center justify-between">
      <p>X of Y row(s) selected.</p>
      <div className="flex gap-1">
        <Button variant="outline" size="icon">prev</Button>
        <Button variant="outline" size="icon">next</Button>
      </div>
    </div>
  </CardContent>
</Card>
```

Key features:
- `useReactTable` from `@tanstack/react-table`
- Columns: select (Checkbox), data cols, status (Badge), progress (Progress), actions (DropdownMenu)
- `getCoreRowModel`, `getFilteredRowModel`, `getPaginationRowModel`

### 4. Status Badge Pattern
```tsx
const statusConfig = {
  active:    { label: "Active",    className: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400" },
  completed: { label: "Completed", className: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400" },
  on_hold:   { label: "On Hold",   className: "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400" },
  pending:   { label: "Pending",   className: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400" },
  cancelled: { label: "Cancelled", className: "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400" },
};

<span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", status.className)}>
  {status.label}
</span>
```

### 5. Page Header Pattern
```tsx
<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
  <div>
    <h1 className="text-2xl font-bold tracking-tight">Title</h1>
    <p className="text-sm text-muted-foreground">Description</p>
  </div>
  <div className="flex items-center gap-2">
    <Button variant="outline" size="sm">Date Range</Button>
    <DropdownMenu>Export</DropdownMenu>
  </div>
</div>
```

---

## Reference Files (copy patterns from)
| Pattern | File | What to copy |
|---|---|---|
| Stat cards | `components/dashboard/stat-cards.tsx` | MetricCard grid layout |
| Bar chart | `components/dashboard/project-overview-chart.tsx` | Recharts + ChartContainer |
| Donut chart | `components/dashboard/phase-distribution-chart.tsx` | PieChart config |
| Data table | `components/dashboard/recent-projects-table.tsx` | TanStack Table full setup |
| Reminders | `components/dashboard/reminders-card.tsx` | List card pattern |
| Team list | `components/dashboard/team-members-card.tsx` | Avatar + status list |
| Full page | `app/(dashboard)/page.tsx` | Page layout + all sections |

---

## Shared Components (100% Same-to-Same)

**ALWAYS import from `@/components/shared/` — NEVER re-write these.**

| Component | Import | When to use |
|---|---|---|
| `MetricCard` | `@/components/shared/metric-card` | Stat cards row (title, value, change%, icon) |
| `StatusBadge` | `@/components/shared/status-badge` | Any status display (auto-colored: active, completed, pending, on_hold, cancelled, draft, available, busy, away) |
| `PageHeader` | `@/components/shared/page-header` | Every page top (title + description + actions slot) |
| `DataTableCard` | `@/components/shared/data-table-card` | Any data table (pass columns + data, get filter/pagination/select/columns toggle for free) |
| `ChartCard` | `@/components/shared/chart-card` | Any chart wrapper (title + description + children) |

### What YOU define per dashboard (only these change):
- `columns` array — column definitions specific to the data
- `data` array — the actual data
- Chart content inside `ChartCard` — Recharts components
- `MetricCard` props — which stats to show
- `PageHeader` actions — which buttons in the header

### What is ALWAYS same (never re-write):
- Table infrastructure (filter, pagination, row select, column toggle, empty state, footer)
- Status badge colors and styles
- Page header layout (h1 + p + actions flex)
- Chart card wrapper (Card + CardHeader + CardContent)
- Metric card layout (icon, value, trend)

## Changelog
| Date | Change |
|---|---|
| 2026-03-31 | Added 4 shared components (StatusBadge, PageHeader, DataTableCard, ChartCard) — 100% same-to-same guarantee |
| 2026-03-30 | Initial blueprint — MetricCard, TanStack data table, Forest Whisper theme, all patterns documented |
