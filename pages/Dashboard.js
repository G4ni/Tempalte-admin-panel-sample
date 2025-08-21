import React, { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ServerStats, VpnUser } from "@/entities/all";
import { 
  Activity, 
  HardDrive, 
  Cpu, 
  Clock, 
  Users, 
  UserCheck, 
  UserX,
  TrendingUp,
  TrendingDown,
  Download,
  Upload
} from "lucide-react";

import StatsCard from "../components/dashboard/StatsCard";
import SystemMetrics from "../components/dashboard/SystemMetrics";
import BandwidthChart from "../components/dashboard/BandwidthChart";
import UserActivityChart from "../components/dashboard/UserActivityChart";
import RecentActivity from "../components/dashboard/RecentActivity";

export default function DashboardPage() {
  const [serverStats, setServerStats] = useState(null);
  const [vpnUsers, setVpnUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadDashboardData();
    
    // Set up polling for real-time updates
    const interval = setInterval(loadDashboardData, 30000); // Update every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const loadDashboardData = async () => {
    try {
      const [stats, users] = await Promise.all([
        ServerStats.list("-timestamp", 1),
        VpnUser.list()
      ]);
      
      setServerStats(stats[0] || generateMockStats());
      setVpnUsers(users);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
      // Generate mock data for demo
      setServerStats(generateMockStats());
      setVpnUsers(generateMockUsers());
    }
    setIsLoading(false);
  };

  const generateMockStats = () => ({
    cpu_usage: Math.floor(Math.random() * 40) + 20,
    memory_usage: Math.floor(Math.random() * 30) + 40,
    disk_usage: Math.floor(Math.random() * 20) + 60,
    uptime: Math.floor(Date.now() / 1000) - Math.floor(Math.random() * 86400 * 30),
    bandwidth_rx: Math.floor(Math.random() * 1000000000),
    bandwidth_tx: Math.floor(Math.random() * 500000000),
    timestamp: new Date().toISOString()
  });

  const generateMockUsers = () => [
    {
      id: 1,
      username: "user001",
      status: "online",
      last_login: new Date(Date.now() - 3600000).toISOString(),
      login_count: 15,
      bytes_sent: 1024 * 1024 * 150,
      bytes_received: 1024 * 1024 * 300
    },
    {
      id: 2,
      username: "user002", 
      status: "offline",
      last_login: new Date(Date.now() - 86400000).toISOString(),
      login_count: 8,
      bytes_sent: 1024 * 1024 * 80,
      bytes_received: 1024 * 1024 * 120
    },
    {
      id: 3,
      username: "user003",
      status: "online",
      last_login: new Date(Date.now() - 1800000).toISOString(),
      login_count: 25,
      bytes_sent: 1024 * 1024 * 200,
      bytes_received: 1024 * 1024 * 450
    }
  ];

  const formatUptime = (seconds) => {
    const days = Math.floor(seconds / 86400);
    const hours = Math.floor((seconds % 86400) / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    return `${days}d ${hours}h ${minutes}m`;
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const onlineUsers = vpnUsers.filter(user => user.status === 'online').length;
  const offlineUsers = vpnUsers.filter(user => user.status === 'offline').length;

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array(8).fill(0).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardContent className="p-6">
                <div className="h-4 bg-slate-200 rounded mb-2" />
                <div className="h-8 bg-slate-200 rounded" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">SoftEther VPN Server Monitoring</p>
        </div>
        <div className="text-sm text-slate-500">
          Last updated: {new Date().toLocaleTimeString()}
        </div>
      </div>

      {/* System Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="CPU Usage"
          value={`${serverStats?.cpu_usage || 0}%`}
          icon={Cpu}
          color="blue"
          trend={serverStats?.cpu_usage > 80 ? "high" : "normal"}
        />
        <StatsCard
          title="Memory Usage" 
          value={`${serverStats?.memory_usage || 0}%`}
          icon={Activity}
          color="green"
          trend={serverStats?.memory_usage > 90 ? "high" : "normal"}
        />
        <StatsCard
          title="Disk Usage"
          value={`${serverStats?.disk_usage || 0}%`}
          icon={HardDrive}
          color="purple"
          trend={serverStats?.disk_usage > 85 ? "high" : "normal"}
        />
        <StatsCard
          title="Uptime"
          value={formatUptime(serverStats?.uptime || 0)}
          icon={Clock}
          color="orange"
        />
      </div>

      {/* User Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard
          title="Total Users"
          value={vpnUsers.length.toString()}
          icon={Users}
          color="indigo"
        />
        <StatsCard
          title="Online Users"
          value={onlineUsers.toString()}
          icon={UserCheck}
          color="green"
          trend="active"
        />
        <StatsCard
          title="Offline Users" 
          value={offlineUsers.toString()}
          icon={UserX}
          color="red"
        />
      </div>

      {/* Bandwidth Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <StatsCard
          title="Bandwidth RX"
          value={formatBytes(serverStats?.bandwidth_rx || 0)}
          icon={Download}
          color="blue"
          subtitle="Total received"
        />
        <StatsCard
          title="Bandwidth TX"
          value={formatBytes(serverStats?.bandwidth_tx || 0)}
          icon={Upload}
          color="green" 
          subtitle="Total transmitted"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SystemMetrics stats={serverStats} />
        <BandwidthChart stats={serverStats} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <UserActivityChart users={vpnUsers} />
        <RecentActivity users={vpnUsers} />
      </div>
    </div>
  );
}