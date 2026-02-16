"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { apiService, BusinessCategory, RotatingText, User } from "@/lib/api";
import DashboardLayout from "@/components/DashboardLayout";

export default function AdminDashboard() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [categories, setCategories] = useState<BusinessCategory[]>([]);
  const [rotatingTexts, setRotatingTexts] = useState<RotatingText[]>([]);
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [editingCategory, setEditingCategory] = useState<BusinessCategory | null>(null);
  const [editingText, setEditingText] = useState<RotatingText | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        if (!apiService.isAuthenticated()) {
          router.push("/login");
          return;
        }

        const data = await apiService.getAdminDashboard();
        setUser(data.user);
        setCategories(data.categories);
        setRotatingTexts(data.rotating_texts);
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

  const handleUpdateCategory = async (category: BusinessCategory) => {
    try {
      await apiService.updateCategory(category.id, category);
      const data = await apiService.getAdminDashboard();
      setCategories(data.categories);
      setEditingCategory(null);
    } catch (error) {
      console.error("Failed to update category:", error);
    }
  };

  const handleDeleteCategory = async (id: number) => {
    if (!confirm("Are you sure you want to delete this category?")) return;
    
    try {
      await apiService.deleteCategory(id);
      const data = await apiService.getAdminDashboard();
      setCategories(data.categories);
    } catch (error) {
      console.error("Failed to delete category:", error);
    }
  };

  const handleUpdateRotatingText = async (text: RotatingText) => {
    try {
      await apiService.updateRotatingText(text.id, text);
      const data = await apiService.getAdminDashboard();
      setRotatingTexts(data.rotating_texts);
      setEditingText(null);
    } catch (error) {
      console.error("Failed to update text:", error);
    }
  };

  const handleDeleteRotatingText = async (id: number) => {
    if (!confirm("Are you sure you want to delete this rotating text?")) return;
    
    try {
      await apiService.deleteRotatingText(id);
      const data = await apiService.getAdminDashboard();
      setRotatingTexts(data.rotating_texts);
    } catch (error) {
      console.error("Failed to delete text:", error);
    }
  };

  return (
    <DashboardLayout title="Admin Dashboard">
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="mt-4 text-gray-600 dark:text-gray-400">Loading dashboard...</p>
          </div>
        </div>
      ) : (
        <>
          <div className="space-y-8">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Admin Dashboard
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Welcome, <span className="font-semibold text-blue-600 dark:text-blue-400">{user?.username}</span> ({user?.role_display})
          </p>
        </motion.div>

        {/* Stats Cards */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Users</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total_users}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                  <span className="text-2xl">👥</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Active Users</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.active_users}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-green-100 dark:bg-green-900 flex items-center justify-center">
                  <span className="text-2xl">✅</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Categories</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.total_categories}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                  <span className="text-2xl">📂</span>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-md">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Rotating Texts</p>
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats.rotating_texts_count}</p>
                </div>
                <div className="h-12 w-12 rounded-lg bg-brand-primaryLight/20 dark:bg-brand-neon/20 flex items-center justify-center">
                  <span className="text-2xl">🔄</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Business Categories Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-brand-dark dark:text-white mb-6">
            Manage Business Categories
          </h2>
          <div className="space-y-4">
            {categories.map((category) => (
              <div
                key={category.id}
                className="rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-colors"
              >
                {editingCategory?.id === category.id ? (
                  <div className="space-y-4">
                    <input
                      type="text"
                      value={editingCategory.name}
                      onChange={(e) => setEditingCategory({ ...editingCategory, name: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-brand-border dark:border-zinc-700 bg-white dark:bg-zinc-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon"
                      placeholder="Category Name"
                    />
                    <input
                      type="url"
                      value={editingCategory.redirect_url}
                      onChange={(e) => setEditingCategory({ ...editingCategory, redirect_url: e.target.value })}
                      className="w-full px-4 py-2 rounded-lg border border-brand-border dark:border-zinc-700 bg-white dark:bg-zinc-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon"
                      placeholder="Redirect URL"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleUpdateCategory(editingCategory)}
                        className="px-4 py-2 rounded-lg bg-brand-accent dark:bg-brand-neon text-white dark:text-black font-semibold hover:opacity-90"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingCategory(null)}
                        className="px-4 py-2 rounded-lg border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-gray-300 hover:bg-slate-100 dark:hover:bg-zinc-800"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="text-3xl">{category.icon}</span>
                      <div>
                        <h3 className="text-lg font-bold text-brand-dark dark:text-white">{category.name}</h3>
                        <p className="text-sm text-slate-600 dark:text-gray-400">{category.redirect_url}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingCategory(category)}
                        className="px-4 py-2 rounded-lg border border-brand-accent dark:border-brand-neon text-brand-accent dark:text-brand-neon hover:bg-brand-accent/10 dark:hover:bg-brand-neon/10"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(category.id)}
                        className="px-4 py-2 rounded-lg border border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Rotating Texts Management */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-brand-dark dark:text-white mb-6">
            Manage Rotating Texts
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rotatingTexts.map((text) => (
              <div
                key={text.id}
                className="rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-4 shadow-xl backdrop-blur-sm transition-colors"
              >
                {editingText?.id === text.id ? (
                  <div className="space-y-3">
                    <input
                      type="text"
                      value={editingText.text}
                      onChange={(e) => setEditingText({ ...editingText, text: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-brand-border dark:border-zinc-700 bg-white dark:bg-zinc-800 text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon"
                    />
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleUpdateRotatingText(editingText)}
                        className="px-3 py-1 rounded-lg bg-brand-accent dark:bg-brand-neon text-white dark:text-black text-sm font-semibold"
                      >
                        Save
                      </button>
                      <button
                        onClick={() => setEditingText(null)}
                        className="px-3 py-1 rounded-lg border border-slate-300 dark:border-zinc-700 text-slate-700 dark:text-gray-300 text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div>
                    <p className="text-brand-dark dark:text-white font-medium mb-3">{text.text}</p>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingText(text)}
                        className="px-3 py-1 rounded-lg border border-brand-accent dark:border-brand-neon text-brand-accent dark:text-brand-neon text-sm hover:bg-brand-accent/10 dark:hover:bg-brand-neon/10"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteRotatingText(text.id)}
                        className="px-3 py-1 rounded-lg border border-red-500 text-red-500 text-sm hover:bg-red-50 dark:hover:bg-red-900/20"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Quick Access Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-2xl font-bold text-brand-dark dark:text-white mb-6">
            CMS & Payment Management
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href="/dashboard/admin/cms"
              className="group rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-all hover:scale-105 hover:shadow-2xl dark:neon-glow"
            >
              <div className="text-4xl mb-3">🎨</div>
              <h3 className="text-lg font-bold text-brand-dark dark:text-white mb-2">
                CMS Editor
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-400">
                Manage site settings, theme, and appearance
              </p>
            </a>

            <a
              href="/dashboard/admin/content"
              className="group rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-all hover:scale-105 hover:shadow-2xl dark:neon-glow"
            >
              <div className="text-4xl mb-3">📝</div>
              <h3 className="text-lg font-bold text-brand-dark dark:text-white mb-2">
                Content
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-400">
                Manage features, testimonials, and FAQs
              </p>
            </a>

            <a
              href="/dashboard/admin/pricing"
              className="group rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-all hover:scale-105 hover:shadow-2xl dark:neon-glow"
            >
              <div className="text-4xl mb-3">💲</div>
              <h3 className="text-lg font-bold text-brand-dark dark:text-white mb-2">
                Pricing Plans
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-400">
                Create and manage subscription plans
              </p>
            </a>

            <a
              href="/dashboard/admin/subscriptions"
              className="group rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-6 shadow-xl backdrop-blur-sm transition-all hover:scale-105 hover:shadow-2xl dark:neon-glow"
            >
              <div className="text-4xl mb-3">💳</div>
              <h3 className="text-lg font-bold text-brand-dark dark:text-white mb-2">
                Subscriptions
              </h3>
              <p className="text-sm text-slate-600 dark:text-gray-400">
                View and manage user subscriptions
              </p>
            </a>

            <a
              href="/dashboard/admin/payments"
              className="group rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-6 shadow-md hover:shadow-lg transition-all"
            >
              <div className="text-4xl mb-3">💰</div>
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                Payments
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                View transactions and invoices
              </p>
            </a>
          </div>
        </motion.div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
