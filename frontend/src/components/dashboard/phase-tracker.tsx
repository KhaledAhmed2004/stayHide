"use client";

import { 
  CheckCircle2, 
  Circle, 
  ChevronRight,
  Loader2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { ProjectPhase } from "@/types";

interface PhaseTrackerProps {
  currentPhase: ProjectPhase;
  onPhaseClick?: (phase: ProjectPhase) => void;
  isLeader?: boolean;
}

const PHASES: { value: ProjectPhase; label: string; order: number }[] = [
  { value: "planning", label: "Plan", order: 1 },
  { value: "design", label: "Design", order: 2 },
  { value: "frontend", label: "Front", order: 3 },
  { value: "backend", label: "Back", order: 4 },
  { value: "testing", label: "Test", order: 5 },
  { value: "deployment", label: "Deploy", order: 6 },
  { value: "maintenance", label: "Maint", order: 7 },
];

export function PhaseTracker({ 
  currentPhase, 
  onPhaseClick,
  isLeader = false 
}: PhaseTrackerProps) {
  const currentOrder = PHASES.find(p => p.value === currentPhase)?.order || 1;

  return (
    <div className="w-full py-6">
      <div className="relative flex items-center justify-between">
        {/* Background Line */}
        <div className="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-slate-100" />
        
        {/* Progress Line */}
        <div 
          className="absolute left-0 top-1/2 h-0.5 -translate-y-1/2 bg-blue-500 transition-all duration-500"
          style={{ width: `${((currentOrder - 1) / (PHASES.length - 1)) * 100}%` }}
        />

        {/* Phase Steps */}
        {PHASES.map((phase) => {
          const isCompleted = phase.order < currentOrder;
          const isActive = phase.order === currentOrder;
          const isFuture = phase.order > currentOrder;

          return (
            <div 
              key={phase.value} 
              className="relative flex flex-col items-center gap-2 group"
            >
              <button
                disabled={!isLeader}
                onClick={() => onPhaseClick?.(phase.value)}
                className={cn(
                  "relative z-10 flex size-8 items-center justify-center rounded-full border-2 transition-all duration-300",
                  isCompleted && "bg-blue-500 border-blue-500 text-white",
                  isActive && "bg-white border-blue-500 text-blue-500 ring-4 ring-blue-50",
                  isFuture && "bg-white border-slate-200 text-slate-300",
                  isLeader && "hover:scale-110 cursor-pointer"
                )}
              >
                {isCompleted ? (
                  <CheckCircle2 className="size-5" />
                ) : isActive ? (
                  <div className="size-2.5 rounded-full bg-blue-500 animate-pulse" />
                ) : (
                  <Circle className="size-5" />
                )}
              </button>
              
              <div className="absolute top-10 flex flex-col items-center">
                <span className={cn(
                  "text-[10px] font-bold uppercase tracking-wider transition-colors",
                  isActive ? "text-blue-600" : "text-slate-400"
                )}>
                  {phase.label}
                </span>
                {isActive && (
                  <span className="text-[9px] font-medium text-blue-400 italic">now</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
