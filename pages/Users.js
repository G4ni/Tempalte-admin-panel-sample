import React, { useState, useEffect } from "react";
import { VpnUser } from "@/entities/all";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Search, 
  RefreshCw, 
  UserPlus, 
  Download,
  Filter,
  Users as UsersIcon
} from "lucide-react";

import UserTable from "../components/users/UserTable";
import UserFilters from "../components/users/UserFilters";
import UserStats from "../components/users/UserStats";
import CreateUserModal from "../components/users/CreateUserModal";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    status: "all",
    sortBy: "username",
    sortOrder: "asc"
  });
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [users, searchTerm, filters]);

  const loadUsers = async () => {
    setIsLoading(true);
    try {
      const userData = await VpnUser.list();
      setUsers(userData.length > 0 ? userData : generateMockUsers());
    } catch (error) {
      console.error("Error loading users:", error);
      // Generate mock users for demo
      setUsers(generateMockUsers());
    }
    setIsLoading(false);
  };

  const generateMockUsers = () => [
    {
      id: 1,
      username: "user001",
      status: "online",
      last_login: new Date(Date.now() - 3600000).toISOString(),
      login_count: 15,
      bytes_sent: 1024 * 1024 * 150,
      bytes_received: 1024 * 1024 * 300,
      packets_sent: 12500,
      packets_received: 25000,
      created_date: new Date(Date.now() - 86400000 * 30).toISOString(),
      is_active: true
    },
    {
      id: 2,
      username: "user002",
      status: "offline", 
      last_login: new Date(Date.now() - 86400000).toISOString(),
      login_count: 8,
      bytes_sent: 1024 * 1024 * 80,
      bytes_received: 1024 * 1024 * 120,
      packets_sent: 8000,
      packets_received: 12000,
      created_date: new Date(Date.now() - 86400000 * 15).toISOString(),
      is_active: true
    },
    {
      id: 3,
      username: "user003",
      status: "online",
      last_login: new Date(Date.now() - 1800000).toISOString(),
      login_count: 25,
      bytes_sent: 1024 * 1024 * 200,
      bytes_received: 1024 * 1024 * 450,
      packets_sent: 20000,
      packets_received: 45000,
      created_date: new Date(Date.now() - 86400000 * 45).toISOString(),
      is_active: true
    },
    {
      id: 4,
      username: "user004",
      status: "offline",
      last_login: new Date(Date.now() - 86400000 * 5).toISOString(),
      login_count: 3,
      bytes_sent: 1024 * 1024 * 25,
      bytes_received: 1024 * 1024 * 50,
      packets_sent: 2500,
      packets_received: 5000,
      created_date: new Date(Date.now() - 86400000 * 60).toISOString(),
      is_active: false
    }
  ];

  const applyFilters = () => {
    let filtered = [...users];

    // Apply search filter
    if (searchTerm) {
      filtered = filtered.filter(user =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Apply status filter
    if (filters.status !== "all") {
      filtered = filtered.filter(user => user.status === filters.status);
    }

    // Apply sorting
    filtered.sort((a, b) => {
      let aValue = a[filters.sortBy];
      let bValue = b[filters.sortBy];

      if (filters.sortBy === "last_login" || filters.sortBy === "created_date") {
        aValue = new Date(aValue);
        bValue = new Date(bValue);
      }

      if (filters.sortOrder === "asc") {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });

    setFilteredUsers(filtered);
  };

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await loadUsers();
    setIsRefreshing(false);
  };

  const exportUsers = () => {
    const csvContent = [
      ["Username", "Status", "Last Login", "Login Count", "Data Sent", "Data Received"].join(","),
      ...filteredUsers.map(user => [
        user.username,
        user.status,
        new Date(user.last_login).toLocaleString(),
        user.login_count,
        formatBytes(user.bytes_sent),
        formatBytes(user.bytes_received)
      ].join(","))
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `vpn-users-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 B';
    const k = 1024;
    const sizes = ['B', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <UsersIcon className="w-8 h-8" />
            VPN Users
          </h1>
          <p className="text-slate-600 mt-1">Manage and monitor VPN user accounts</p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <Button
            variant="outline"
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="flex-1 md:flex-none"
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </Button>
          <Button
            variant="outline"
            onClick={exportUsers}
            className="flex-1 md:flex-none"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button
            onClick={() => setShowCreateModal(true)}
            className="flex-1 md:flex-none bg-blue-600 hover:bg-blue-700"
          >
            <UserPlus className="w-4 h-4 mr-2" />
            Add User
          </Button>
        </div>
      </div>

      {/* User Statistics */}
      <UserStats users={users} />

      {/* Search and Filters */}
      <Card className="shadow-lg border-0">
        <CardHeader>
          <CardTitle className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <Filter className="w-5 h-5" />
            Search & Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <UserFilters filters={filters} setFilters={setFilters} />
          </div>
        </CardContent>
      </Card>

      {/* User Table */}
      <UserTable
        users={filteredUsers}
        isLoading={isLoading}
        onRefresh={loadUsers}
      />

      {/* Create User Modal */}
      <CreateUserModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onUserCreated={loadUsers}
      />
    </div>
  );
}