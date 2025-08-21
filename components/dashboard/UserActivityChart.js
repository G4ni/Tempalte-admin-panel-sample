import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Users } from "lucide-react";

export default function UserActivityChart({ users = [] }) {
  // Generate activity data based on users
  const getActivityData = () => {
    const hours = [];
    const now = new Date();
    
    for (let i = 23; i >= 0; i--) {
      const hour = new Date(now.getTime() - i * 60 * 60 * 1000);
      const hourLabel = hour.toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });
      
      // Simulate user activity based on time of day
      let activeUsers;
      const currentHour = hour.getHours();
      
      if (currentHour >= 9 && currentHour <= 17) {
        // Business hours - higher activity
        activeUsers = Math.floor(Math.random() * users.length * 0.8) + 1;
      } else if (currentHour >= 18 && currentHour <= 23) {
        // Evening - medium activity  
        activeUsers = Math.floor(Math.random() * users.length * 0.6);
      } else {
        // Night/early morning - low activity
        activeUsers = Math.floor(Math.random() * users.length * 0.2);
      }
      
      hours.push({
        time: hourLabel,
        users: Math.min(activeUsers, users.length)
      });
    }
    
    return hours;
  };

  const activityData = getActivityData();
  const maxUsers = Math.max(...activityData.map(d => d.users), 1);

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Users className="w-5 h-5" />
          User Activity (24h)
        </CardTitle>
        <p className="text-sm text-slate-600">Active users per hour</p>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={activityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="time" 
                stroke="#64748b"
                fontSize={12}
                tickLine={false}
                interval={3}
              />
              <YAxis 
                stroke="#64748b"
                fontSize={12}
                tickLine={false}
                domain={[0, maxUsers + 1]}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e2e8f0',
                  borderRadius: '8px',
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                }}
                formatter={(value) => [`${value}`, 'Active Users']}
              />
              <Bar
                dataKey="users"
                fill="#8b5cf6"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}