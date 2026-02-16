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
  is_active: boolean;
}

export default function AdminPricingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [plans, setPlans] = useState<PricingPlan[]>([]);
  const [editingPlan, setEditingPlan] = useState<PricingPlan | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [featureInput, setFeatureInput] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      if (!apiService.isAuthenticated()) {
        router.push("/login");
        return;
      }

      const data = await apiService.getPricingPlans();
      setPlans(data);
    } catch (error) {
      console.error("Failed to load pricing plans:", error);
    } finally {
      setLoading(false);
    }
  };

  const startCreating = () => {
    setIsCreating(true);
    setEditingPlan({
      id: 0,
      name: '',
      description: '',
      price: '0.00',
      billing_period: 'monthly',
      features: [],
      is_active: true
    });
  };

  const handleSave = async () => {
    if (!editingPlan) return;

    try {
      if (editingPlan.id === 0) {
        await apiService.createPricingPlan(editingPlan);
      } else {
        await apiService.updatePricingPlan(editingPlan.id, editingPlan);
      }
      await loadData();
      setEditingPlan(null);
      setIsCreating(false);
      setFeatureInput("");
    } catch (error: any) {
      alert(`Failed to save: ${error.message || 'Unknown error'}`);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this pricing plan?")) return;

    try {
      await apiService.deletePricingPlan(id);
      await loadData();
    } catch (error: any) {
      alert(`Failed to delete: ${error.message || 'Unknown error'}`);
    }
  };

  const addFeature = () => {
    if (!editingPlan || !featureInput.trim()) return;

    setEditingPlan({
      ...editingPlan,
      features: [...editingPlan.features, featureInput.trim()]
    });
    setFeatureInput("");
  };

  const removeFeature = (index: number) => {
    if (!editingPlan) return;

    setEditingPlan({
      ...editingPlan,
      features: editingPlan.features.filter((_, i) => i !== index)
    });
  };

  const cancelEditing = () => {
    setEditingPlan(null);
    setIsCreating(false);
    setFeatureInput("");
  };

  return (
    <DashboardLayout title="Pricing Plans Management">
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Pricing Plans Management
            </h1>
        <button
          onClick={startCreating}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          + Create New Plan
        </button>
      </div>

      {/* Create/Edit Form */}
      {editingPlan && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-8 border-2 border-blue-500">
          <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
            {isCreating ? 'Create New Plan' : 'Edit Plan'}
          </h2>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Plan Name
                </label>
                <input
                  type="text"
                  value={editingPlan.name}
                  onChange={(e) => setEditingPlan({ ...editingPlan, name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="e.g., Basic Plan"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Price
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={editingPlan.price}
                  onChange={(e) => setEditingPlan({ ...editingPlan, price: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Description
              </label>
              <textarea
                value={editingPlan.description}
                onChange={(e) => setEditingPlan({ ...editingPlan, description: e.target.value })}
                className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                rows={3}
                placeholder="Plan description..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Billing Period
              </label>
              <select
                value={editingPlan.billing_period}
                onChange={(e) => setEditingPlan({ ...editingPlan, billing_period: e.target.value })}
                className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
              >
                <option value="monthly">Monthly</option>
                <option value="yearly">Yearly</option>
                <option value="weekly">Weekly</option>
                <option value="lifetime">Lifetime</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Features
              </label>
              <div className="flex space-x-2 mb-2">
                <input
                  type="text"
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addFeature()}
                  className="flex-1 px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  placeholder="Add a feature..."
                />
                <button
                  onClick={addFeature}
                  className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                >
                  Add
                </button>
              </div>

              {editingPlan.features.length > 0 && (
                <ul className="space-y-2">
                  {editingPlan.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center justify-between bg-gray-100 dark:bg-gray-700 px-3 py-2 rounded"
                    >
                      <span className="text-gray-800 dark:text-gray-200">{feature}</span>
                      <button
                        onClick={() => removeFeature(index)}
                        className="text-red-500 hover:text-red-700"
                      >
                        ✕
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="is-active"
                checked={editingPlan.is_active}
                onChange={(e) => setEditingPlan({ ...editingPlan, is_active: e.target.checked })}
                className="mr-2"
              />
              <label htmlFor="is-active" className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Active (Visible to users)
              </label>
            </div>

            <div className="flex space-x-2 pt-4">
              <button
                onClick={handleSave}
                className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                {isCreating ? 'Create Plan' : 'Save Changes'}
              </button>
              <button
                onClick={cancelEditing}
                className="px-6 py-2 bg-gray-300 dark:bg-gray-600 text-gray-800 dark:text-white rounded-md hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Plans List */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-2 ${
              plan.is_active ? 'border-green-500' : 'border-gray-300 dark:border-gray-600'
            }`}
          >
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                {plan.name}
              </h3>
              {!plan.is_active && (
                <span className="px-2 py-1 bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200 text-xs rounded-full">
                  Inactive
                </span>
              )}
            </div>

            <div className="mb-4">
              <span className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                ${plan.price}
              </span>
              <span className="text-gray-600 dark:text-gray-400 text-sm ml-2">
                / {plan.billing_period}
              </span>
            </div>

            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {plan.description}
            </p>

            <div className="mb-6">
              <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Features:
              </h4>
              <ul className="space-y-1">
                {plan.features.map((feature, idx) => (
                  <li
                    key={idx}
                    className="flex items-start text-sm text-gray-700 dark:text-gray-300"
                  >
                    <span className="text-green-500 mr-2">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex space-x-2">
              <button
                onClick={() => {
                  setEditingPlan(plan);
                  setIsCreating(false);
                }}
                className="flex-1 px-4 py-2 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-50 dark:hover:bg-blue-900/20"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(plan.id)}
                className="flex-1 px-4 py-2 border border-red-500 text-red-500 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {plans.length === 0 && !editingPlan && (
        <div className="text-center py-12">
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            No pricing plans created yet.
          </p>
          <button
            onClick={startCreating}
            className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Create Your First Plan
          </button>
        </div>
      )}
        </>
      )}
    </DashboardLayout>
  );
}
