"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiService } from "@/lib/api";
import DashboardLayout from "@/components/DashboardLayout";

interface PricingPlan {
  id: number;
  name: string;
  description: string;
  price: string;
  billing_period: string;
  features: string[];
}

interface Subscription {
  id: number;
  plan: PricingPlan;
  status: string;
  start_date: string;
  end_date: string;
  auto_renew: boolean;
  next_billing_date: string | null;
}

export default function UserSubscriptionsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [availablePlans, setAvailablePlans] = useState<PricingPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<number | null>(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      if (!apiService.isAuthenticated()) {
        router.push("/login");
        return;
      }

      const [subs, plans] = await Promise.all([
        apiService.getSubscriptions(),
        apiService.getPricingPlans()
      ]);

      setSubscriptions(subs);
      setAvailablePlans(plans);
    } catch (error) {
      console.error("Failed to load data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubscribe = async (planId: number) => {
    try {
      await apiService.createSubscription({
        plan: planId,
        auto_renew: true
      });
      
      alert("Subscription created successfully!");
      await loadData();
      setSelectedPlan(null);
    } catch (error: any) {
      alert(`Failed to subscribe: ${error.message || 'Unknown error'}`);
    }
  };

  const handleCancelSubscription = async (subscriptionId: number) => {
    if (!confirm("Are you sure you want to cancel this subscription?")) return;

    try {
      await apiService.cancelSubscription(subscriptionId);
      alert("Subscription cancelled successfully!");
      await loadData();
    } catch (error: any) {
      alert(`Failed to cancel: ${error.message || 'Unknown error'}`);
    }
  };

  const handleToggleAutoRenew = async (subscriptionId: number, autoRenew: boolean) => {
    try {
      await apiService.updateSubscription(subscriptionId, { auto_renew: autoRenew });
      setSubscriptions(subscriptions.map(sub => 
        sub.id === subscriptionId ? { ...sub, auto_renew: autoRenew } : sub
      ));
    } catch (error: any) {
      alert(`Failed to update: ${error.message || 'Unknown error'}`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'expired': return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
      default: return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
    }
  };

  return (
    <DashboardLayout title="Subscriptions Management">
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
            My Subscriptions
          </h1>

      {/* Active Subscriptions */}
      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
          Active Subscriptions
        </h2>
        
        {subscriptions.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              You don&apos;t have any active subscriptions yet.
            </p>
            <button
              onClick={() => setSelectedPlan(availablePlans[0]?.id)}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Browse Plans
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {subscriptions.map((sub) => (
              <div
                key={sub.id}
                className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-2 border-gray-200 dark:border-gray-700"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                    {sub.plan.name}
                  </h3>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(sub.status)}`}>
                    {sub.status}
                  </span>
                </div>
                
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {sub.plan.description}
                </p>
                
                <div className="space-y-2 mb-4 text-sm">
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong>Price:</strong> ${sub.plan.price}/{sub.plan.billing_period}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong>Start Date:</strong> {new Date(sub.start_date).toLocaleDateString()}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong>End Date:</strong> {new Date(sub.end_date).toLocaleDateString()}
                  </p>
                  {sub.next_billing_date && (
                    <p className="text-gray-700 dark:text-gray-300">
                      <strong>Next Billing:</strong> {new Date(sub.next_billing_date).toLocaleDateString()}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm text-gray-700 dark:text-gray-300">Auto-renew</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={sub.auto_renew}
                      onChange={(e) => handleToggleAutoRenew(sub.id, e.target.checked)}
                      className="sr-only peer"
                      disabled={sub.status !== 'active'}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                  </label>
                </div>

                {sub.status === 'active' && (
                  <button
                    onClick={() => handleCancelSubscription(sub.id)}
                    className="w-full px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
                  >
                    Cancel Subscription
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Available Plans */}
      <div>
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-200 mb-4">
          Available Plans
        </h2>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {availablePlans.map((plan) => (
            <div
              key={plan.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700"
            >
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                {plan.name}
              </h3>
              
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                ${plan.price}
                <span className="text-sm text-gray-600 dark:text-gray-400">/{plan.billing_period}</span>
              </p>
              
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                {plan.description}
              </p>
              
              <ul className="space-y-2 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-700 dark:text-gray-300">
                    <span className="text-green-500 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button
                onClick={() => handleSubscribe(plan.id)}
                disabled={subscriptions.some(sub => sub.plan.id === plan.id && sub.status === 'active')}
                className="w-full px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {subscriptions.some(sub => sub.plan.id === plan.id && sub.status === 'active')
                  ? 'Currently Subscribed'
                  : 'Subscribe Now'}
              </button>
            </div>
          ))}
        </div>
      </div>
        </>
      )}
    </DashboardLayout>
  );
}
