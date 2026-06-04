"use client";

import { cn } from "@/lib/utils";
import { ProjectPhase } from "@/types";
import { Search, Filter, ZoomIn, ZoomOut } from "lucide-react";

interface TimelinePhase {
  id: string;
  name: string;
  label: string;
  status: "done" | "in_progress" | "upcoming";
  startOffset: number; // 0 to 100
  width: number; // 0 to 100
}

interface MasterTimelineProps {
  currentPhase: ProjectPhase;
}

const PHASES_DATA: Record<string, { order: number; label: string }> = {
  design: { order: 1, label: "Phase 1: Design" },
  frontend: { order: 2, label: "Phase 2: Frontend" },
  backend: { order: 3, label: "Phase 3: Backend" },
  deployment: { order: 4, label: "Phase 4: Deployment" },
};

export function MasterTimeline({ currentPhase }: MasterTimelineProps) {
  // Map current phase to our simplified list if it's one of the removed ones
  let effectivePhase = currentPhase;
  if (currentPhase === "planning") effectivePhase = "design" as any;
  if (currentPhase === "testing") effectivePhase = "backend" as any;
  if (currentPhase === "maintenance") effectivePhase = "deployment" as any;

  const currentOrder = PHASES_DATA[effectivePhase as string]?.order || 1;

  const timelinePhases: TimelinePhase[] = Object.entries(PHASES_DATA).map(([key, data]) => {
    let status: "done" | "in_progress" | "upcoming" = "upcoming";
    if (data.order < currentOrder) status = "done";
    else if (data.order === currentOrder) status = "in_progress";

    // Simple mock calculation for visualization
    const width = 25;
    const startOffset = (data.order - 1) * 18;

    return {
      id: key,
      name: key,
      label: data.label,
      status,
      startOffset,
      width,
    };
  });

  const dates = ["SEP 18", "SEP 25", "OCT 02", "OCT 09", "OCT 16", "OCT 23"];

  return (
    <div className="w-full bg-card rounded-2xl overflow-hidden border shadow-xl">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b">
        <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-foreground">
          Master Timeline
        </h3>
        <div className="flex items-center gap-4 text-muted-foreground">
          <ZoomIn className="size-4 cursor-pointer hover:text-foreground transition-colors" />
          <ZoomOut className="size-4 cursor-pointer hover:text-foreground transition-colors" />
          <Filter className="size-4 cursor-pointer hover:text-foreground transition-colors" />
        </div>
      </div>

      {/* Timeline Grid */}
      <div className="p-6">
        <div className="relative">
          {/* Grid Header / Dates */}
          <div className="flex mb-10">
            <div className="w-1/3" /> {/* Spacer for labels */}
            <div className="flex-1 flex justify-between px-4">
              {dates.map((date) => (
                <span key={date} className="text-[10px] font-bold tracking-wider text-muted-foreground">
                  {date}
                </span>
              ))}
            </div>
          </div>

          {/* Vertical Grid Lines */}
          <div className="absolute top-6 left-[33.33%] right-0 bottom-0 flex justify-between px-4 pointer-events-none">
            {dates.map((_, i) => (
              <div key={i} className="w-px h-full bg-border/30" />
            ))}
          </div>

          {/* Phase Rows */}
          <div className="space-y-12 relative z-10">
            {timelinePhases.map((phase, index) => (
              <div key={phase.id} className="flex items-center group">
                {/* Phase Label */}
                <div className="w-1/3">
                  <span className={cn(
                    "text-sm font-bold transition-colors",
                    phase.status === "in_progress" ? "text-foreground" : "text-muted-foreground group-hover:text-foreground"
                  )}>
                    {phase.label}
                  </span>
                </div>

                {/* Progress Bar Container */}
                <div className="flex-1 relative h-12 flex items-center">
                  <div 
                    className={cn(
                      "absolute h-10 rounded-xl flex items-center px-4 transition-all duration-500 border shadow-lg",
                      phase.status === "done" && "bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400 shadow-emerald-500/5",
                      phase.status === "in_progress" && "bg-primary/10 border-primary/30 text-primary shadow-primary/10",
                      phase.status === "upcoming" && "bg-muted/40 border-border text-muted-foreground"
                    )}
                    style={{ 
                      left: `${phase.startOffset}%`, 
                      width: `${phase.width}%` 
                    }}
                  >
                    <span className="text-[10px] font-black uppercase tracking-widest truncate">
                      {phase.status.replace("_", " ")}
                    </span>
                    
                    {/* Connection Line to next phase */}
                    {index < timelinePhases.length - 1 && (
                      <div className="absolute -right-10 top-1/2 w-10 h-px bg-border pointer-events-none" />
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
