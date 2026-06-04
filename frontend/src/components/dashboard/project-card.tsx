"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { 
  MoreVertical, 
  Calendar, 
  DollarSign, 
  Users, 
  ArrowRightCircle,
  FileText
} from "lucide-react";
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuTrigger 
} from "@/components/ui/dropdown-menu";
import { Project } from "@/types";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ProjectCardProps {
  project: Project;
  onEdit?: (id: string) => void;
  onArchive?: (id: string) => void;
  isLeader?: boolean;
}

const statusColors: Record<string, string> = {
  draft: "bg-slate-100 text-slate-700 border-slate-200",
  active: "bg-emerald-100 text-emerald-700 border-emerald-200",
  on_hold: "bg-amber-100 text-amber-700 border-amber-200",
  completed: "bg-blue-100 text-blue-700 border-blue-200",
  archived: "bg-gray-100 text-gray-700 border-gray-200",
};

const priorityColors: Record<string, string> = {
  low: "bg-green-100 text-green-700 border-green-200",
  medium: "bg-orange-100 text-orange-700 border-orange-200",
  high: "bg-red-100 text-red-700 border-red-200",
  urgent: "bg-purple-100 text-purple-700 border-purple-200",
};

const deliveryColors: Record<string, string> = {
  not_started: "bg-slate-100 text-slate-700 border-slate-200",
  on_track: "bg-emerald-100 text-emerald-700 border-emerald-200",
  at_risk: "bg-amber-100 text-amber-700 border-amber-200",
  delayed: "bg-red-100 text-red-700 border-red-200",
  delivered: "bg-blue-100 text-blue-700 border-blue-200",
};

export function ProjectCard({ 
  project, 
  onEdit, 
  onArchive, 
  isLeader = false 
}: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.id}`}>
      <Card className="group relative overflow-hidden transition-all hover:shadow-md cursor-pointer border-slate-200">
        <CardHeader className="p-4 pb-2">
          <div className="flex items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap gap-1.5">
              <Badge variant="outline" className={cn("text-[10px] font-bold px-1.5 py-0 uppercase tracking-wider", statusColors[project.status])}>
                {project.status.replace("_", " ")}
              </Badge>
              <Badge variant="outline" className={cn("text-[10px] font-bold px-1.5 py-0 uppercase tracking-wider", priorityColors[project.priority])}>
                {project.priority}
              </Badge>
              <Badge variant="outline" className={cn("text-[10px] font-bold px-1.5 py-0 uppercase tracking-wider", deliveryColors[project.deliveryStatus])}>
                {project.deliveryStatus.replace("_", " ")}
              </Badge>
            </div>
            
            {isLeader && (
              <DropdownMenu>
                <DropdownMenuTrigger onClick={(e) => e.preventDefault()}>
                  <Button variant="ghost" size="icon" className="size-8 rounded-full -mr-2">
                    <MoreVertical className="size-4 text-slate-400" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => onEdit?.(project.id)}>
                    Edit Project
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    className="text-red-600 focus:text-red-600"
                    onClick={() => onArchive?.(project.id)}
                  >
                    Archive Project
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
          
          <div className="space-y-1">
            <h3 className="font-bold text-slate-900 line-clamp-1 transition-colors">
              {project.name}
            </h3>
            <p className="text-xs font-medium text-slate-500">
              Client: {project.client}
            </p>
            {project.fiverrOrderId && (
              <p className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                <FileText className="size-3" />
                {project.fiverrOrderId}
              </p>
            )}
          </div>
        </CardHeader>
        
        <CardContent className="p-4 pt-2">
          <div className="mb-4 space-y-2">
            <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500">
              <span>Phase: {project.phase}</span>
              <span>{project.progress}%</span>
            </div>
            <Progress value={project.progress} className="h-1.5 bg-slate-100" />
          </div>
          
          <div className="grid grid-cols-2 gap-3 py-2 border-y border-slate-50">
            <div className="space-y-0.5">
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <DollarSign className="size-3" />
                Budget
              </p>
              <p className="text-xs font-bold text-slate-700">৳{project.budget.toLocaleString()}</p>
            </div>
            <div className="space-y-0.5">
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <Calendar className="size-3" />
                Timeline
              </p>
              <p className="text-xs font-bold text-slate-700">Jan - Jun '24</p>
            </div>
          </div>
        </CardContent>
        
        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <div className="flex -space-x-2">
            {project.members.slice(0, 3).map((member, i) => (
              <Avatar key={member.id} className="size-7 border-2 border-background ring-1 ring-slate-100">
                <AvatarImage src={member.photo || ""} />
                <AvatarFallback className="text-[10px] font-bold bg-slate-100">
                  {member.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
            ))}
            {project.memberCount > 3 && (
              <div className="flex size-7 items-center justify-center rounded-full bg-slate-100 border-2 border-background ring-1 ring-slate-100 text-[10px] font-bold text-slate-500">
                +{project.memberCount - 3}
              </div>
            )}
            {project.memberCount === 0 && (
              <div className="flex items-center gap-1 text-[10px] font-medium text-slate-400 italic">
                <Users className="size-3" />
                No team assigned
              </div>
            )}
          </div>
          
          {project.nextMilestone && (
            <div className="text-right">
              <p className="flex items-center justify-end gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                <ArrowRightCircle className="size-3" />
                Next
              </p>
              <p className="text-[10px] font-bold text-slate-600 truncate max-w-[120px]">
                {project.nextMilestone.name}
              </p>
            </div>
          )}
        </CardFooter>
      </Card>
    </Link>
  );
}
