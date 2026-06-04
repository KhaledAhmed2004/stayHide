"use client";

import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Terminal, Globe, Clock, CheckCircle2, Pencil } from "lucide-react";
import { DeploymentInfo, DeploymentPlatform } from "@/types";
import { cn } from "@/lib/utils";

interface ProjectDeploymentCardProps {
  deployment: DeploymentInfo;
  onEdit: (type: "frontend" | "backend", data: DeploymentPlatform) => void;
}

export function ProjectDeploymentCard({ deployment, onEdit }: ProjectDeploymentCardProps) {
  const platforms = [
    { 
      id: "frontend" as const, 
      name: "Frontend", 
      icon: Globe, 
      data: deployment.frontend,
      color: "blue"
    },
    { 
      id: "backend" as const, 
      name: "Backend", 
      icon: Terminal, 
      data: deployment.backend,
      color: "purple"
    }
  ];

  return (
    <Card className="border-none shadow-sm bg-white overflow-hidden">
      <CardHeader className="border-b bg-slate-50/50 py-4 flex flex-row items-center justify-between space-y-0">
        <CardTitle className="text-sm font-bold uppercase tracking-widest text-slate-500">
          Deployment Status
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-slate-100">
          {platforms.map((platform) => {
            const Icon = platform.icon;
            const data = platform.data;

            return (
              <div key={platform.id} className="p-5 hover:bg-slate-50 transition-colors group">
                <div className="flex flex-col gap-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "size-9 rounded-lg flex items-center justify-center",
                        platform.id === "frontend" ? "bg-blue-50 text-blue-600" : "bg-purple-50 text-purple-600"
                      )}>
                        <Icon className="size-5" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Platform</span>
                        <span className="text-sm font-bold text-slate-800">{platform.name}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      {data?.status === "live" ? (
                        <Badge className="bg-emerald-500 text-white border-none text-[10px] uppercase font-bold tracking-wider">
                          <CheckCircle2 className="size-3 mr-1" />
                          Live
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                          Offline
                        </Badge>
                      )}
                      
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        onClick={() => onEdit(platform.id, data || { status: "offline", url: "", lastDeployed: "Never" })}
                        className="size-7 opacity-0 group-hover:opacity-100 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all rounded-full"
                      >
                        <Pencil className="size-3.5" />
                      </Button>
                    </div>
                  </div>

                  {data ? (
                    <div className="space-y-3">
                      <div className="flex flex-col gap-1">
                        <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Production URL</span>
                        <div className="flex items-center justify-between gap-2 p-2 rounded-md bg-slate-50 border border-slate-100 group">
                          <span className="text-xs font-medium text-slate-600 truncate underline decoration-slate-200">
                            {data.url}
                          </span>
                          <a 
                            href={data.url.startsWith("http") ? data.url : `https://${data.url}`} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="bg-white border p-1 rounded hover:bg-blue-50 hover:text-blue-600 transition-colors"
                          >
                            <ExternalLink className="size-3" />
                          </a>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-4 text-xs font-medium text-slate-500">
                        <span className="flex items-center gap-1">
                          <Clock className="size-3 text-slate-400" />
                          Last deployed: {data.lastDeployed}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="p-3 rounded-lg border border-dashed border-slate-200 text-center">
                      <p className="text-[10px] font-medium text-slate-400 uppercase tracking-widest">No deployment info</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
