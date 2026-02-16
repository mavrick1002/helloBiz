'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiService } from '@/lib/api';

interface DashboardLayoutProps {
  children: React.ReactNode;
  title: string;
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      if (!apiService.isAuthenticated()) {
        router.push('/login');
        return;
      }

      try {
        const userData = await apiService.getCurrentUser();
        setUser(userData);
      } catch (error) {
        console.error('Failed to fetch user:', error);
        router.push('/login');
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  const handleLogout = async () => {
    try {
      await apiService.logout();
      router.push('/');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Top Navigation */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                HelloBIZ
              </h1>
              <span className="ml-4 text-sm text-gray-500 dark:text-gray-400">
                {title}
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700 dark:text-gray-300">
                {user?.username} ({user?.role_display})
              </span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-sm font-medium text-white bg-red-600 hover:bg-red-700 rounded-md transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Sidebar Navigation */}
      <div className="flex">
        <aside className="w-64 bg-white dark:bg-gray-800 min-h-[calc(100vh-4rem)] shadow-sm">
          <nav className="p-4 space-y-2">
            <a
              href={`/dashboard/${user?.role === 'super_admin' ? 'super-admin' : user?.role === 'admin' ? 'admin' : user?.role === 'support' ? 'support' : 'user'}`}
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
            >
              📊 Dashboard
            </a>
            <a
              href={`/dashboard/${user?.role === 'super_admin' ? 'super-admin' : user?.role === 'admin' ? 'admin' : user?.role === 'support' ? 'support' : 'user'}/profile`}
              className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
            >
              👤 Profile
            </a>
            
            {user?.role !== 'support' && (
              <>
                <a
                  href={`/dashboard/${user?.role === 'super_admin' ? 'super-admin' : user?.role === 'admin' ? 'admin' : 'user'}/subscriptions`}
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                >
                  💳 Subscriptions
                </a>
                <a
                  href={`/dashboard/${user?.role === 'super_admin' ? 'super-admin' : user?.role === 'admin' ? 'admin' : 'user'}/payments`}
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                >
                  💰 Payments
                </a>
              </>
            )}
            
            {(user?.role === 'admin' || user?.role === 'super_admin') && (
              <>
                <a
                  href={`/dashboard/${user?.role === 'super_admin' ? 'super-admin' : 'admin'}/cms`}
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                >
                  🎨 CMS Editor
                </a>
                <a
                  href={`/dashboard/${user?.role === 'super_admin' ? 'super-admin' : 'admin'}/content`}
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                >
                  📝 Content Management
                </a>
                <a
                  href={`/dashboard/${user?.role === 'super_admin' ? 'super-admin' : 'admin'}/pricing`}
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                >
                  💲 Pricing Plans
                </a>
              </>
            )}
            
            {user?.role === 'super_admin' && (
              <>
                <a
                  href="/dashboard/super-admin/approvals"
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                >
                  ✅ Pending Approvals
                </a>
                <a
                  href="/dashboard/super-admin/users"
                  className="block px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md"
                >
                  👥 User Management
                </a>
              </>
            )}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
