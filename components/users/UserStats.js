import React from "react";
import { Users, UserCheck, UserX, Activity } from "lucide-react";
import StatsCard from "../dashboard/StatsCard";

export default function UserStats({ users }) {
  const totalUsers = users.length;
  const onlineUsers = users.filter(user => user.status === 'online').length;
  const offlineUsers = users.filter(user => user.status === 'offline').length;
  const activeUsers = users.filter(user => user.is_active !== false).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        title="Total Users"
        value={totalUsers.toString()}
        icon={Users}
        color="blue"
      />
      <StatsCard
        title="Online Now"
        value={onlineUsers.toString()}
        icon={UserCheck}
        color="green"
        trend="active"
      />
      <StatsCard
        title="Offline"
        value={offlineUsers.toString()}
        icon={UserX}
        color="red"
      />
      <StatsCard
        title="Active Accounts"
        value={activeUsers.toString()}
        icon={Activity}
        color="indigo"
      />
    </div>
  );
}