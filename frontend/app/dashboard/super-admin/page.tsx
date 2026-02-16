"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { apiService, User, DashboardStats } from "@/lib/api";

export default function SuperAdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [users, setUsers] = useState<User[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [editingUserId, setEditingUserId] = useState<number | null>(null);
  const [editingRole, setEditingRole] = useState("");

  useEffect(() => {
    const loadData = async () => {
      if (!apiService.isAuthenticated()) {
        router.push("/login");
        return;
      }

      try {
        const data = await apiService.getSuperAdminDashboard();
        setUsers(data.users);
        setStats(data.stats);
        setLoading(false);
      } catch (error) {
        console.error("Error loading dashboard:", error);
        router.push("/login");
      }
    };

    loadData();
  }, [router]);

  const handleUpdateUserRole = async (userId: number, newRole: string) => {
    try {
      await apiService.updateUserRole(userId, newRole);
      setUsers(
        users.map((u) => (u.id === userId ? { ...u, role: newRole } : u))
      );
      setEditingUserId(null);
    } catch (error) {
      console.error("Error updating user role:", error);
      alert("Failed to update user role");
    }
  };

  const handleDeleteUser = async (userId: number) => {
    if (!confirm("Are you sure you want to delete this user?")) return;

    try {
      await apiService.deleteUser(userId);
      setUsers(users.filter((u) => u.id !== userId));
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Failed to delete user");
    }
  };

  const handleLogout = async () => {
    try {
      await apiService.logout();
      router.push("/");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case "super_admin":
        return "bg-purple-500 text-white";
      case "admin":
        return "bg-blue-500 text-white";
      case "support_staff":
        return "bg-green-500 text-white";
      case "user":
        return "bg-gray-500 text-white";
      default:
        return "bg-gray-500 text-white";
    }
  };

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case "super_admin":
        return "Super Admin";
      case "admin":
        return "Admin";
      case "support_staff":
        return "Support Staff";
      case "user":
        return "User";
      default:
        return role;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-black dark:via-slate-900 dark:to-blue-950 flex items-center justify-center">
        <div className="text-xl text-slate-700 dark:text-slate-300">
          Loading...
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50 dark:from-black dark:via-slate-900 dark:to-blue-950">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 flex items-center justify-between"
        >
          <div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-2">
              Super Admin Dashboard
            </h1>
            <p className="text-slate-600 dark:text-slate-400">
              Manage all users and system settings
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="px-6 py-2 rounded-lg bg-red-500 text-white font-semibold hover:bg-red-600 transition-colors"
          >
            Logout
          </button>
        </motion.div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="glass-card p-6 rounded-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                    Total Users
                  </p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">
                    {stats.total_users}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-blue-500/10 dark:bg-blue-500/20">
                  <svg
                    className="w-8 h-8 text-blue-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6 rounded-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                    Active Users
                  </p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">
                    {stats.active_users}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-green-500/10 dark:bg-green-500/20">
                  <svg
                    className="w-8 h-8 text-green-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6 rounded-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                    Total Categories
                  </p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">
                    {stats.total_categories}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-purple-500/10 dark:bg-purple-500/20">
                  <svg
                    className="w-8 h-8 text-purple-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6 rounded-xl"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">
                    Rotating Texts
                  </p>
                  <p className="text-3xl font-bold text-slate-900 dark:text-white">
                    {stats.rotating_texts_count}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-orange-500/10 dark:bg-orange-500/20">
                  <svg
                    className="w-8 h-8 text-orange-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                </div>
              </div>
            </motion.div>
          </div>
        )}

        {/* Users Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="glass-card rounded-xl overflow-hidden"
        >
          <div className="p-6 border-b border-slate-200 dark:border-slate-700">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              All Users
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-800/50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Username
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Email
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Active
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/30">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-900 dark:text-white">
                      {user.id}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900 dark:text-white">
                      {user.username}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 dark:text-slate-400">
                      {user.first_name} {user.last_name}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {editingUserId === user.id ? (
                        <select
                          value={editingRole}
                          onChange={(e) => setEditingRole(e.target.value)}
                          className="px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white text-sm"
                        >
                          <option value="user">User</option>
                          <option value="support_staff">Support Staff</option>
                          <option value="admin">Admin</option>
                          <option value="super_admin">Super Admin</option>
                        </select>
                      ) : (
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold ${getRoleBadgeColor(
                            user.role
                          )}`}
                        >
                          {getRoleDisplayName(user.role)}
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {user.is_active ? (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                          Active
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400">
                          Inactive
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {editingUserId === user.id ? (
                        <div className="flex gap-2">
                          <button
                            onClick={() =>
                              handleUpdateUserRole(user.id, editingRole)
                            }
                            className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingUserId(null)}
                            className="px-3 py-1 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingUserId(user.id);
                              setEditingRole(user.role);
                            }}
                            className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
                          >
                            Edit Role
                          </button>
                          <button
                            onClick={() => handleDeleteUser(user.id)}
                            className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick Access Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8"
        >
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">
            CMS & System Management
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/dashboard/super-admin/approvals"
              className="group glass-card p-6 rounded-xl transition-all hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              <div className="text-4xl mb-3">✅</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Approve Changes
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Review and approve admin content changes
              </p>
            </a>

            <a
              href="/dashboard/super-admin/cms"
              className="group glass-card p-6 rounded-xl transition-all hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              <div className="text-4xl mb-3">🎨</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                CMS Editor
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Manage site settings, theme, and appearance
              </p>
            </a>

            <a
              href="/dashboard/super-admin/content"
              className="group glass-card p-6 rounded-xl transition-all hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              <div className="text-4xl mb-3">📝</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Content
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Manage features, testimonials, and FAQs
              </p>
            </a>

            <a
              href="/dashboard/super-admin/pricing"
              className="group glass-card p-6 rounded-xl transition-all hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              <div className="text-4xl mb-3">💲</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Pricing Plans
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Create and manage subscription plans
              </p>
            </a>

            <a
              href="/dashboard/super-admin/subscriptions"
              className="group glass-card p-6 rounded-xl transition-all hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              <div className="text-4xl mb-3">💳</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Subscriptions
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                View and manage all user subscriptions
              </p>
            </a>

            <a
              href="/dashboard/super-admin/payments"
              className="group glass-card p-6 rounded-xl transition-all hover:scale-105 hover:shadow-xl cursor-pointer"
            >
              <div className="text-4xl mb-3">💰</div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Payments
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                View all transactions and invoices
              </p>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
