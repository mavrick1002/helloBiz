"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiService } from "@/lib/api";

interface PendingChange {
  id: number;
  content_type: string;
  object_id: number;
  change_type: string;
  field_changes: any;
  status: string;
  submitted_by: {
    id: number;
    username: string;
    email: string;
  };
  reviewed_by: {
    id: number;
    username: string;
  } | null;
  reason: string;
  created_at: string;
  reviewed_at: string | null;
}

export default function SuperAdminApprovalsPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [pendingChanges, setPendingChanges] = useState<PendingChange[]>([]);
  const [filter, setFilter] = useState<string>('pending');
  const [selectedChange, setSelectedChange] = useState<PendingChange | null>(null);
  const [reviewComment, setReviewComment] = useState("");

  useEffect(() => {
    loadData();
  }, [filter]);

  const loadData = async () => {
    try {
      if (!apiService.isAuthenticated()) {
        router.push("/login");
        return;
      }

      const data = await apiService.getPendingChanges();
      const filtered = data.filter((change: PendingChange) => 
        filter === 'all' ? true : change.status === filter
      );
      setPendingChanges(filtered);
    } catch (error) {
      console.error("Failed to load pending changes:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async (changeId: number) => {
    if (!confirm("Are you sure you want to approve this change?")) return;

    try {
      await apiService.approvePendingChange(changeId);
      alert("Change approved successfully!");
      await loadData();
      setSelectedChange(null);
    } catch (error: any) {
      alert(`Failed to approve: ${error.message || 'Unknown error'}`);
    }
  };

  const handleReject = async (changeId: number) => {
    const reason = prompt("Please provide a reason for rejection:");
    if (!reason) return;

    try {
      await apiService.rejectPendingChange(changeId, reason);
      alert("Change rejected successfully!");
      await loadData();
      setSelectedChange(null);
    } catch (error: any) {
      alert(`Failed to reject: ${error.message || 'Unknown error'}`);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'approved': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'rejected': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const getChangeTypeColor = (type: string) => {
    switch (type) {
      case 'create': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'update': return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200';
      case 'delete': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const formatFieldChanges = (changes: any) => {
    if (!changes) return null;
    
    return Object.entries(changes).map(([field, value]: [string, any]) => (
      <div key={field} className="mb-2">
        <span className="font-semibold text-gray-700 dark:text-gray-300">{field}:</span>
        <div className="ml-4 text-gray-600 dark:text-gray-400">
          {typeof value === 'object' ? (
            <div>
              {value.old !== undefined && (
                <div className="text-red-600 dark:text-red-400">
                  Old: {JSON.stringify(value.old)}
                </div>
              )}
              {value.new !== undefined && (
                <div className="text-green-600 dark:text-green-400">
                  New: {JSON.stringify(value.new)}
                </div>
              )}
            </div>
          ) : (
            <div>{JSON.stringify(value)}</div>
          )}
        </div>
      </div>
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
        Content Change Approvals
      </h1>

      {/* Filter Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setFilter('pending')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              filter === 'pending'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Pending ({pendingChanges.filter(c => c.status === 'pending').length})
          </button>
          <button
            onClick={() => setFilter('approved')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              filter === 'approved'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Approved
          </button>
          <button
            onClick={() => setFilter('rejected')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              filter === 'rejected'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Rejected
          </button>
          <button
            onClick={() => setFilter('all')}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              filter === 'all'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            All
          </button>
        </nav>
      </div>

      {/* Changes List */}
      {pendingChanges.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            No {filter !== 'all' ? filter : ''} changes found.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {pendingChanges.map((change) => (
            <div
              key={change.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center space-x-2 mb-2">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getChangeTypeColor(change.change_type)}`}>
                      {change.change_type}
                    </span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(change.status)}`}>
                      {change.status}
                    </span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {change.content_type} (ID: {change.object_id})
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Submitted by: {change.submitted_by.username} ({change.submitted_by.email})
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Date: {new Date(change.created_at).toLocaleString()}
                  </p>
                </div>

                {change.status === 'pending' && (
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleApprove(change.id)}
                      className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                    >
                      Approve
                    </button>
                    <button
                      onClick={() => handleReject(change.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
                    >
                      Reject
                    </button>
                  </div>
                )}
              </div>

              {change.reason && (
                <div className="mb-4 p-3 bg-gray-100 dark:bg-gray-700 rounded">
                  <p className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1">
                    Reason:
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {change.reason}
                  </p>
                </div>
              )}

              {change.field_changes && (
                <div className="mb-4">
                  <button
                    onClick={() => setSelectedChange(selectedChange?.id === change.id ? null : change)}
                    className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
                  >
                    {selectedChange?.id === change.id ? 'Hide' : 'Show'} Field Changes
                  </button>

                  {selectedChange?.id === change.id && (
                    <div className="mt-3 p-4 bg-gray-50 dark:bg-gray-700 rounded border border-gray-200 dark:border-gray-600">
                      {formatFieldChanges(change.field_changes)}
                    </div>
                  )}
                </div>
              )}

              {change.reviewed_by && (
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Reviewed by: {change.reviewed_by.username} on{' '}
                  {change.reviewed_at && new Date(change.reviewed_at).toLocaleString()}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
