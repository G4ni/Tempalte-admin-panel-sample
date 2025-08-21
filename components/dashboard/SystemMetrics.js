import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Cpu, Activity, HardDrive } from "lucide-react";

export default function SystemMetrics({ stats }) {
  const getProgressColor = (value) => {
    if (value >= 90) return "bg-red-500";
    if (value >= 70) return "bg-yellow-500";
    return "bg-green-500";
  };

  const getProgressBg = (value) => {
    if (value >= 90) return "bg-red-100";
    if (value >= 70) return "bg-yellow-100";
    return "bg-green-100";
  };

  const metrics = [
    {
      title: "CPU Usage",
      value: stats?.cpu_usage || 0,
      icon: Cpu,
      color: "blue"
    },
    {
      title: "Memory Usage",
      value: stats?.memory_usage || 0,
      icon: Activity, 
      color: "green"
    },
    {
      title: "Disk Usage",
      value: stats?.disk_usage || 0,
      icon: HardDrive,
      color: "purple"
    }
  ];

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-slate-900">System Metrics</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {metrics.map((metric) => (
          <div key={metric.title} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <metric.icon className="w-4 h-4 text-slate-600" />
                <span className="text-sm font-medium text-slate-700">{metric.title}</span>
              </div>
              <span className="text-sm font-bold text-slate-900">{metric.value}%</span>
            </div>
            
            <div className={`w-full ${getProgressBg(metric.value)} rounded-full h-2`}>
              <div 
                className={`h-2 ${getProgressColor(metric.value)} rounded-full transition-all duration-500`}
                style={{ width: `${metric.value}%` }}
              />
            </div>
            
            <div className="flex justify-between text-xs text-slate-500">
              <span>0%</span>
              <span className={metric.value >= 80 ? "text-red-500 font-medium" : ""}>
                {metric.value >= 80 ? "High usage" : "Normal"}
              </span>
              <span>100%</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}