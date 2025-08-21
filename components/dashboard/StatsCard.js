import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp, TrendingDown, AlertTriangle } from "lucide-react";

const colorClasses = {
  blue: "from-blue-500 to-blue-600",
  green: "from-green-500 to-green-600", 
  purple: "from-purple-500 to-purple-600",
  orange: "from-orange-500 to-orange-600",
  indigo: "from-indigo-500 to-indigo-600",
  red: "from-red-500 to-red-600"
};

const trendColors = {
  high: "text-red-500",
  normal: "text-green-500", 
  active: "text-green-500"
};

export default function StatsCard({ 
  title, 
  value, 
  icon: Icon, 
  color = "blue", 
  trend,
  subtitle 
}) {
  const getTrendIcon = () => {
    if (trend === "high") return AlertTriangle;
    if (trend === "normal" || trend === "active") return TrendingUp;
    return null;
  };

  const TrendIcon = getTrendIcon();

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 border-0 bg-white shadow-md">
      <CardContent className="p-0">
        <div className="p-6 relative">
          <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${colorClasses[color]} rounded-full opacity-10 transform translate-x-6 -translate-y-6`} />
          
          <div className="flex items-start justify-between relative z-10">
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-600 mb-1">{title}</p>
              <p className="text-2xl font-bold text-slate-900">{value}</p>
              {subtitle && (
                <p className="text-xs text-slate-500 mt-1">{subtitle}</p>
              )}
              
              {trend && TrendIcon && (
                <div className="flex items-center gap-1 mt-2">
                  <TrendIcon className={`w-4 h-4 ${trendColors[trend]}`} />
                  <span className={`text-xs font-medium ${trendColors[trend]}`}>
                    {trend === "high" ? "High usage" : 
                     trend === "active" ? "Active" : "Normal"}
                  </span>
                </div>
              )}
            </div>
            
            <div className={`p-3 rounded-xl bg-gradient-to-br ${colorClasses[color]} shadow-lg`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}