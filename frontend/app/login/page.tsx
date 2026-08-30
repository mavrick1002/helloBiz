"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { apiService } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await apiService.login(username, password);
      router.push(response.dashboard_route);
    } catch (err: any) {
      setError(err.message || "Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-brand-surfaceAlt to-brand-accentLight/10 dark:from-black dark:via-black dark:to-black px-4 py-12">
      {/* Background Gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-brand-primaryLight/20 dark:bg-brand-neon/20 blur-3xl" />
        <div className="absolute top-1/3 right-1/4 h-72 w-72 rounded-full bg-brand-accentSoft/20 dark:bg-brand-neon/10 blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="relative rounded-2xl border border-brand-accent/30 dark:border-brand-neon/40 bg-white/80 dark:bg-zinc-900/80 dark:dark-glass p-8 shadow-2xl soft-shadow backdrop-blur-sm transition-colors dark:neon-glow">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-primaryLight/30 to-brand-accentSoft/30 dark:from-brand-neon/30 dark:to-brand-neon/10 opacity-75 blur" />
          
          <div className="relative">
            {/* Logo/Title */}
            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold text-brand-dark dark:text-white mb-2">
                Welcome Back
              </h1>
              <p className="text-slate-600 dark:text-gray-400">
                Sign in to access your dashboard
              </p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-4 p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
                {error}
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2"
                >
                  Username
                </label>
                <input
                  type="text"
                  id="username"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-brand-border dark:border-zinc-700 bg-white dark:bg-zinc-800 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon focus:border-transparent transition-all"
                  placeholder="Enter your username"
                />
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700 dark:text-gray-300 mb-2"
                >
                  Password
                </label>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-brand-border dark:border-zinc-700 bg-white dark:bg-zinc-800 text-slate-800 dark:text-white placeholder-slate-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-accent dark:focus:ring-brand-neon focus:border-transparent transition-all"
                  placeholder="Enter your password"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full inline-flex items-center justify-center rounded-lg bg-gradient-primary dark:bg-gradient-neon px-6 py-3 font-semibold text-white dark:text-black transition-all hover:scale-105 hover:shadow-xl hover:shadow-brand-primary/40 dark:hover:shadow-brand-neon/60 dark:neon-glow focus:outline-none focus:ring-2 focus:ring-brand-primary dark:focus:ring-brand-neon focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-black glossy inner-glow disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
              >
                {loading ? (
                  <>
                    <svg
                      className="animate-spin -ml-1 mr-3 h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            {/* Register Link */}
            <div className="mt-6 text-center">
              <p className="text-sm text-slate-600 dark:text-gray-400">
                Don&apos;t have an account?{" "}
                <Link
                  href="/register"
                  className="font-semibold text-brand-accent dark:text-brand-neon hover:underline"
                >
                  Sign up
                </Link>
              </p>
            </div>

            {/* Back to Home */}
            <div className="mt-4 text-center">
              <Link
                href="/"
                className="text-sm text-slate-500 dark:text-gray-500 hover:text-brand-accent dark:hover:text-brand-neon"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </div>

        {/* Test Credentials Info */}
        <div className="mt-6 p-4 rounded-lg bg-brand-accentLight/20 dark:bg-brand-neon/10 border border-brand-accent/30 dark:border-brand-neon/30">
          <p className="text-xs text-slate-600 dark:text-gray-400 font-semibold mb-2">
            Test Accounts:
          </p>
          <div className="text-xs text-slate-500 dark:text-gray-500 space-y-1">
            <p>Super Admin: <code className="text-brand-accent dark:text-brand-neon">superadmin / admin123</code></p>
            <p>Admin: <code className="text-brand-accent dark:text-brand-neon">admin / admin123</code></p>
            <p>Support: <code className="text-brand-accent dark:text-brand-neon">support / support123</code></p>
            <p>User: <code className="text-brand-accent dark:text-brand-neon">user / user123</code></p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
