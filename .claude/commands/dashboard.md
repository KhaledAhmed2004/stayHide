Read `.claude/dashboard-blueprint.md` for full patterns, component specs, and reference files.
Read `.claude/registry.md` for installed components list.

**$ARGUMENTS e dashboard name thakbe (e.g., "sales", "analytics"). Jodi empty, user ke jiggesh koro.**

## Step 1: Identify Sections
User ke jiggesh koro ba context theke bujho:
1. Ki ki stat cards lagbe? (MetricCard — title, value, change, icon)
2. Ki ki charts lagbe? (Bar, Area, Pie/Donut)
3. Data table lagbe? (Columns ki ki?)
4. Extra cards? (Reminders, Team list, etc.)

## Step 2: Check Dependencies
```bash
# registry.md check koro — ei gula MUST installed:
# button, card, chart, checkbox, dropdown-menu, input, pagination, progress, table, tabs
# Package: @tanstack/react-table, recharts
```
Missing hole install koro.

## Step 3: Scaffold Files
```
frontend/src/
├── app/(dashboard)/[feature]/page.tsx          ← "use client" optional
├── components/[feature]/
│   ├── index.ts                                ← barrel exports
│   ├── stat-cards.tsx                          ← import MetricCard from shared
│   ├── [name]-overview-chart.tsx               ← primary chart
│   ├── [name]-distribution-chart.tsx           ← secondary chart (optional)
│   ├── recent-[name]-table.tsx                 ← TanStack data table
│   └── [extra]-card.tsx                        ← additional cards
```

## Step 4: Build Order
1. **Types** — `types/index.ts` e interface add koro
2. **Stat Cards** — `MetricCard` from `@/components/shared/metric-card` use koro (NOTUN MetricCard banao na!)
3. **Charts** — Recharts + `@/components/ui/chart` (ChartContainer)
4. **Data Table** — TanStack + shadcn Table (blueprint er pattern follow koro)
5. **Page** — shob component import kore layout banao

## Step 5: Page Layout Template
```tsx
<div className="space-y-6">
  {/* Header: title + actions */}
  {/* Stat Cards: grid 4 cols */}
  <Tabs defaultValue="overview" className="space-y-4">
    <TabsList>...</TabsList>
    <TabsContent value="overview" className="space-y-4">
      {/* Charts Row: lg:grid-cols-7 */}
      {/* Info Row: lg:grid-cols-7 */}
      {/* Data Table: full width */}
    </TabsContent>
  </Tabs>
</div>
```

## Step 6: Quality Check
- [ ] 4 stat cards showing key metrics
- [ ] Charts have legends + tooltips
- [ ] Data table: filter, column toggle, pagination, row select, status badges, actions
- [ ] Responsive: mobile stacks, desktop grids
- [ ] Dark mode works (check theme vars)
- [ ] All text from constants (no hardcoded)
- [ ] `"use client"` only where hooks used

## Step 7: Registry Update (MANDATORY)
`.claude/registry.md` update koro:
- New components → correct section e add koro
- New page → Pages section e route add koro

## Step 8: Blueprint Sync
Notun pattern ba component add korle `.claude/dashboard-blueprint.md` er changelog e entry add koro.
