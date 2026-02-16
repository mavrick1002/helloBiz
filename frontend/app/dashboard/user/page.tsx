"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { apiService, BusinessCategory, DashboardStats, User } from "@/lib/api";

export default function UserDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [categories, setCategories] = useState<BusinessCategory[]>([]);
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        if (!apiService.isAuthenticated()) {
          router.push("/login");
          return;
        }

        const data = await apiService.getUserDashboard();
        setUser(data.user);
        setCategories(data.categories);
        setStats(data.stats);
      } catch (error) {
        console.error("Failed to fetch dashboard:", error);
        router.push("/login");
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, [router]);

  const handleLogout = async () => {
    await apiService.logout();
    router.push("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-brand-surfaceAlt to-brand-accentLight/10 dark:from-black dark:via-black dark:to-black">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-brand-accent dark:border-brand-neon"></div>
          <p className="mt-4 text-slate-600 dark:text-gray-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-brand-surfaceAlt to-brand-accentLight/10 dark:from-black dark:via-black dark:to-black">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primaryLight/20 dark:bg-brand-neon/20 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-brand-accentSoft/20 dark:bg-brand-neon/10 blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex justify-between items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-brand-dark dark:text-white mb-2">
                Welcome, {user?.first_name || user?.username}!
              </h1>
              <p className="text-slate-600 dark:text-gray-400">
                Role: <span className="font-semibold text-brand-accent dark:text-brand-neon">{user?.role_display}</span>
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="px-6 py-2 rounded-lg border-2 border-brand-accent dark:border-brand-neon text-brand-accent dark:text-brand-neon transition-all hover:bg-brand-accent dark:hover:bg-brand-neon hover:text-white dark:hover:text-black focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon dark:glass-button"
            >
              Logout
            </button>
          </div>
        </motion.div>

        {/* Stats Cards */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <div className="rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-colors dark:neon-glow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-gray-400 mb-1">Total Projects</p>
                  <p className="text-3xl font-bold text-brand-dark dark:text-white">{stats.total_projects}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-brand-primaryLight/20 dark:bg-brand-neon/20 flex items-center justify-center">
                  <span className="text-2xl">📊</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-colors dark:neon-glow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-gray-400 mb-1">Active Subscriptions</p>
                  <p className="text-3xl font-bold text-brand-dark dark:text-white">{stats.active_subscriptions}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-brand-primaryLight/20 dark:bg-brand-neon/20 flex items-center justify-center">
                  <span className="text-2xl">✨</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-colors dark:neon-glow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-gray-400 mb-1">Storage Used</p>
                  <p className="text-3xl font-bold text-brand-dark dark:text-white">{stats.storage_used_mb} MB</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-brand-primaryLight/20 dark:bg-brand-neon/20 flex items-center justify-center">
                  <span className="text-2xl">💾</span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-colors dark:neon-glow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 dark:text-gray-400 mb-1">API Calls</p>
                  <p className="text-3xl font-bold text-brand-dark dark:text-white">{stats.api_calls_this_month}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-brand-primaryLight/20 dark:bg-brand-neon/20 flex items-center justify-center">
                  <span className="text-2xl">🚀</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Business Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-2xl font-bold text-brand-dark dark:text-white mb-6">
            Business Software Categories
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <motion.a
                key={category.id}
                href={category.redirect_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="group relative rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-all hover:scale-105 hover:shadow-2xl hover:border-brand-accent dark:hover:border-brand-neon dark:neon-glow"
              >
                <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-primaryLight/20 to-brand-accentSoft/20 dark:from-brand-neon/20 dark:to-brand-neon/10 opacity-0 group-hover:opacity-100 blur transition-opacity" />
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="h-12 w-12 rounded-lg bg-brand-accentLight/30 dark:bg-brand-neon/20 flex items-center justify-center text-3xl">
                      {category.icon}
                    </div>
                    <svg
                      className="h-5 w-5 text-slate-400 dark:text-gray-500 group-hover:text-brand-accent dark:group-hover:text-brand-neon transition-colors"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-bold text-brand-dark dark:text-white mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-gray-400">
                    {category.description}
                  </p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Quick Access Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8"
        >
          <h2 className="text-2xl font-bold text-brand-dark dark:text-white mb-6">
            My Account
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <a
              href="/dashboard/user/subscriptions"
              className="group rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-all hover:scale-105 hover:shadow-2xl dark:neon-glow"
            >
              <div className="text-4xl mb-3">💳</div>
              <h3 className="text-lg font-bold text-brand-dark dark:text-white mb-2">
                My Subscriptions
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-400">
                Manage your subscription plans
              </p>
            </a>

            <a
              href="/dashboard/user/payments"
              className="group rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-all hover:scale-105 hover:shadow-2xl dark:neon-glow"
            >
              <div className="text-4xl mb-3">💰</div>
              <h3 className="text-lg font-bold text-brand-dark dark:text-white mb-2">
                Payment History
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-400">
                View transactions and invoices
              </p>
            </a>

            <a
              href="/dashboard/user/profile"
              className="group rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-all hover:scale-105 hover:shadow-2xl dark:neon-glow"
            >
              <div className="text-4xl mb-3">👤</div>
              <h3 className="text-lg font-bold text-brand-dark dark:text-white mb-2">
                Profile Settings
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-400">
                Update your account information
              </p>
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
