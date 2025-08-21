import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Activity, User, Clock } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

export default function RecentActivity({ users = [] }) {
  const getRecentActivity = () => {
    // Sort users by last login and take the most recent ones
    const recentUsers = [...users]
      .sort((a, b) => new Date(b.last_login) - new Date(a.last_login))
      .slice(0, 6);
    
    return recentUsers.map(user => ({
      ...user,
      activity: user.status === 'online' ? 'Connected' : 'Disconnected',
      time: formatDistanceToNow(new Date(user.last_login), { addSuffix: true })
    }));
  };

  const recentActivity = getRecentActivity();

  return (
    <Card className="shadow-lg border-0">
      <CardHeader>
        <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
          <Activity className="w-5 h-5" />
          Recent Activity
        </CardTitle>
        <p className="text-sm text-slate-600">Latest user connections</p>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {recentActivity.length > 0 ? (
            recentActivity.map((activity, index) => (
              <div key={activity.id || index} className="flex items-center gap-4 p-3 hover:bg-slate-50 rounded-lg transition-colors">
                <Avatar className="w-10 h-10">
                  <AvatarFallback className="bg-blue-100 text-blue-600 font-semibold">
                    {activity.username.substring(0, 2).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-medium text-slate-900">{activity.username}</p>
                    <Badge 
                      variant={activity.status === 'online' ? 'default' : 'secondary'}
                      className={`text-xs ${
                        activity.status === 'online' 
                          ? 'bg-green-100 text-green-700 hover:bg-green-100' 
                          : 'bg-slate-100 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {activity.activity}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                    <Clock className="w-3 h-3" />
                    {activity.time}
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="text-xs text-slate-500">Logins</p>
                  <p className="text-sm font-semibold text-slate-900">{activity.login_count}</p>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8">
              <User className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 text-sm">No recent activity</p>
              <p className="text-slate-400 text-xs">User connections will appear here</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}