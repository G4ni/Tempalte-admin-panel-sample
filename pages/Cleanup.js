import React, { useState, useEffect } from "react";
import { CleanupLog, VpnUser } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { 
  Trash2, 
  Clock, 
  Play, 
  AlertTriangle,
  History,
  Calendar,
  Users,
  RefreshCw
} from "lucide-react";

import CleanupSettings from "../components/cleanup/CleanupSettings";
import CleanupHistory from "../components/cleanup/CleanupHistory";
import InactiveUsers from "../components/cleanup/InactiveUsers";

export default function CleanupPage() {
  const [cleanupLogs, setCleanupLogs] = useState([]);
  const [inactiveUsers, setInactiveUsers] = useState([]);
  const [isRunningCleanup, setIsRunningCleanup] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [cleanupSettings, setCleanupSettings] = useState({
    inactiveDays: 30,
    autoCleanup: true,
    scheduleHour: 2
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [logs, users] = await Promise.all([
        CleanupLog.list("-execution_time"),
        VpnUser.list()
      ]);
      
      setCleanupLogs(logs.length > 0 ? logs : generateMockLogs());
      
      // Filter inactive users based on settings
      const cutoffDate = new Date();
      cutoffDate.setDate(cutoffDate.getDate() - cleanupSettings.inactiveDays);
      
      const inactive = (users.length > 0 ? users : []).filter(user => 
        new Date(user.last_login) < cutoffDate && user.status === 'offline'
      );
      setInactiveUsers(inactive);
      
    } catch (error) {
      console.error("Error loading cleanup data:", error);
      setCleanupLogs(generateMockLogs());
      setInactiveUsers([]);
    }
    setIsLoading(false);
  };

  const generateMockLogs = () => [
    {
      id: 1,
      cleanup_type: "automatic",
      users_removed: ["inactive_user1", "inactive_user2", "old_test_user"],
      users_count: 3,
      criteria: "Inactive for more than 30 days",
      executed_by: "system",
      execution_time: new Date(Date.now() - 86400000).toISOString()
    },
    {
      id: 2,
      cleanup_type: "manual",
      users_removed: ["spam_user", "test_account"],
      users_count: 2,
      criteria: "Manual cleanup by admin",
      executed_by: "admin",
      execution_time: new Date(Date.now() - 86400000 * 3).toISOString()
    },
    {
      id: 3,
      cleanup_type: "automatic",
      users_removed: ["temp_user1", "temp_user2", "temp_user3", "temp_user4"],
      users_count: 4,
      criteria: "Inactive for more than 30 days",
      executed_by: "system",
      execution_time: new Date(Date.now() - 86400000 * 7).toISOString()
    }
  ];

  const runManualCleanup = async () => {
    setIsRunningCleanup(true);
    
    try {
      // Simulate cleanup process
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // In a real implementation, this would call SoftEther VPN commands
      // to remove inactive users
      const usersToRemove = inactiveUsers.map(user => user.username);
      
      if (usersToRemove.length > 0) {
        // Log the cleanup
        await CleanupLog.create({
          cleanup_type: "manual",
          users_removed: usersToRemove,
          users_count: usersToRemove.length,
          criteria: `Inactive for more than ${cleanupSettings.inactiveDays} days`,
          executed_by: "admin",
          execution_time: new Date().toISOString()
        });

        // Remove users from VPN (in real implementation)
        // For demo, we'll just update the UI
        setInactiveUsers([]);
        await loadData();
      }
    } catch (error) {
      console.error("Cleanup error:", error);
    }
    
    setIsRunningCleanup(false);
  };

  const totalRemovedUsers = cleanupLogs.reduce((sum, log) => sum + log.users_count, 0);
  const lastCleanup = cleanupLogs[0]?.execution_time;

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <Trash2 className="w-8 h-8" />
            User Cleanup
          </h1>
          <p className="text-slate-600 mt-1">Manage inactive users and cleanup logs</p>
        </div>
        <Button
          onClick={loadData}
          variant="outline"
          className="flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh Data
        </Button>
      </div>

      {/* Cleanup Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Inactive Users</p>
                <p className="text-3xl font-bold text-orange-600">{inactiveUsers.length}</p>
              </div>
              <div className="p-3 bg-orange-100 rounded-xl">
                <Users className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Total Removed</p>
                <p className="text-3xl font-bold text-red-600">{totalRemovedUsers}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-xl">
                <Trash2 className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Cleanup Jobs</p>
                <p className="text-3xl font-bold text-blue-600">{cleanupLogs.length}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-xl">
                <History className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-0">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">Last Cleanup</p>
                <p className="text-lg font-bold text-slate-900">
                  {lastCleanup ? 
                    new Date(lastCleanup).toLocaleDateString() : 
                    "Never"
                  }
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-xl">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Manual Cleanup Section */}
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
            <Play className="w-5 h-5" />
            Manual Cleanup
          </CardTitle>
        </CardHeader>
        <CardContent>
          {inactiveUsers.length > 0 ? (
            <div className="space-y-4">
              <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertDescription>
                  Found {inactiveUsers.length} inactive users that haven't logged in for more than {cleanupSettings.inactiveDays} days.
                </AlertDescription>
              </Alert>
              
              <Button
                onClick={runManualCleanup}
                disabled={isRunningCleanup}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                {isRunningCleanup ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Running Cleanup...
                  </div>
                ) : (
                  <>
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remove {inactiveUsers.length} Inactive Users
                  </>
                )}
              </Button>
            </div>
          ) : (
            <div className="text-center py-8">
              <Clock className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-lg font-semibold text-slate-900 mb-2">All Clean!</p>
              <p className="text-slate-600">No inactive users found based on current settings.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Grid Layout for Settings and Data */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <CleanupSettings 
            settings={cleanupSettings}
            setSettings={setCleanupSettings}
            onSettingsChange={loadData}
          />
        </div>
        
        <div className="lg:col-span-2 space-y-6">
          <InactiveUsers users={inactiveUsers} isLoading={isLoading} />
          <CleanupHistory logs={cleanupLogs} isLoading={isLoading} />
        </div>
      </div>
    </div>
  );
}