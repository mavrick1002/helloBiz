"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiService } from "@/lib/api";
import DashboardLayout from "@/components/DashboardLayout";

interface Feature {
  id: number;
  title: string;
  description: string;
  icon: string;
  order: number;
  is_active: boolean;
}

interface Testimonial {
  id: number;
  author_name: string;
  author_title: string;
  content: string;
  rating: number;
  is_active: boolean;
}

interface FAQ {
  id: number;
  question: string;
  answer: string;
  order: number;
  is_active: boolean;
}

type TabType = 'features' | 'testimonials' | 'faqs';

export default function AdminContentPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabType>('features');
  
  const [features, setFeatures] = useState<Feature[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [faqs, setFaqs] = useState<FAQ[]>([]);
  
  const [editingFeature, setEditingFeature] = useState<Feature | null>(null);
  const [editingTestimonial, setEditingTestimonial] = useState<Testimonial | null>(null);
  const [editingFaq, setEditingFaq] = useState<FAQ | null>(null);
  
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      if (!apiService.isAuthenticated()) {
        router.push("/login");
        return;
      }

      const [featuresData, testimonialsData, faqsData] = await Promise.all([
        apiService.getFeatures(),
        apiService.getTestimonials(),
        apiService.getFAQs()
      ]);

      setFeatures(featuresData);
      setTestimonials(testimonialsData);
      setFaqs(faqsData);
    } catch (error) {
      console.error("Failed to load content:", error);
    } finally {
      setLoading(false);
    }
  };

  // Feature handlers
  const handleSaveFeature = async (feature: Partial<Feature>) => {
    try {
      if (feature.id) {
        await apiService.updateFeature(feature.id, feature);
      } else {
        await apiService.createFeature(feature);
      }
      await loadData();
      setEditingFeature(null);
      setIsCreating(false);
    } catch (error: any) {
      alert(`Failed to save: ${error.message || 'Unknown error'}`);
    }
  };

  const handleDeleteFeature = async (id: number) => {
    if (!confirm("Are you sure you want to delete this feature?")) return;
    try {
      await apiService.deleteFeature(id);
      await loadData();
    } catch (error: any) {
      alert(`Failed to delete: ${error.message || 'Unknown error'}`);
    }
  };

  // Testimonial handlers
  const handleSaveTestimonial = async (testimonial: Partial<Testimonial>) => {
    try {
      if (testimonial.id) {
        await apiService.updateTestimonial(testimonial.id, testimonial);
      } else {
        await apiService.createTestimonial(testimonial);
      }
      await loadData();
      setEditingTestimonial(null);
      setIsCreating(false);
    } catch (error: any) {
      alert(`Failed to save: ${error.message || 'Unknown error'}`);
    }
  };

  const handleDeleteTestimonial = async (id: number) => {
    if (!confirm("Are you sure you want to delete this testimonial?")) return;
    try {
      await apiService.deleteTestimonial(id);
      await loadData();
    } catch (error: any) {
      alert(`Failed to delete: ${error.message || 'Unknown error'}`);
    }
  };

  // FAQ handlers
  const handleSaveFAQ = async (faq: Partial<FAQ>) => {
    try {
      if (faq.id) {
        await apiService.updateFAQ(faq.id, faq);
      } else {
        await apiService.createFAQ(faq);
      }
      await loadData();
      setEditingFaq(null);
      setIsCreating(false);
    } catch (error: any) {
      alert(`Failed to save: ${error.message || 'Unknown error'}`);
    }
  };

  const handleDeleteFAQ = async (id: number) => {
    if (!confirm("Are you sure you want to delete this FAQ?")) return;
    try {
      await apiService.deleteFAQ(id);
      await loadData();
    } catch (error: any) {
      alert(`Failed to delete: ${error.message || 'Unknown error'}`);
    }
  };

  const startCreating = () => {
    setIsCreating(true);
    if (activeTab === 'features') {
      setEditingFeature({ id: 0, title: '', description: '', icon: '✨', order: 0, is_active: true });
    } else if (activeTab === 'testimonials') {
      setEditingTestimonial({ id: 0, author_name: '', author_title: '', content: '', rating: 5, is_active: true });
    } else {
      setEditingFaq({ id: 0, question: '', answer: '', order: 0, is_active: true });
    }
  };

  const cancelEditing = () => {
    setEditingFeature(null);
    setEditingTestimonial(null);
    setEditingFaq(null);
    setIsCreating(false);
  };

  return (
    <DashboardLayout title="Content Management">
      {loading ? (
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      ) : (
        <>
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Content Management
            </h1>
        <button
          onClick={startCreating}
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          + Add New
        </button>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => { setActiveTab('features'); cancelEditing(); }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'features'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Features ({features.length})
          </button>
          <button
            onClick={() => { setActiveTab('testimonials'); cancelEditing(); }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'testimonials'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Testimonials ({testimonials.length})
          </button>
          <button
            onClick={() => { setActiveTab('faqs'); cancelEditing(); }}
            className={`py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'faqs'
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            FAQs ({faqs.length})
          </button>
        </nav>
      </div>

      {/* Features Tab */}
      {activeTab === 'features' && (
        <div className="space-y-4">
          {(editingFeature && isCreating) && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-2 border-blue-500">
              <h3 className="text-lg font-semibold mb-4">Create New Feature</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Title"
                  value={editingFeature.title}
                  onChange={(e) => setEditingFeature({ ...editingFeature, title: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
                <textarea
                  placeholder="Description"
                  value={editingFeature.description}
                  onChange={(e) => setEditingFeature({ ...editingFeature, description: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  rows={3}
                />
                <input
                  type="text"
                  placeholder="Icon (emoji)"
                  value={editingFeature.icon}
                  onChange={(e) => setEditingFeature({ ...editingFeature, icon: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={editingFeature.is_active}
                      onChange={(e) => setEditingFeature({ ...editingFeature, is_active: e.target.checked })}
                      className="mr-2"
                    />
                    Active
                  </label>
                  <input
                    type="number"
                    placeholder="Order"
                    value={editingFeature.order}
                    onChange={(e) => setEditingFeature({ ...editingFeature, order: parseInt(e.target.value) })}
                    className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 w-24"
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleSaveFeature(editingFeature)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Create
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {features.map((feature) => (
            <div key={feature.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              {editingFeature?.id === feature.id && !isCreating ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editingFeature.title}
                    onChange={(e) => setEditingFeature({ ...editingFeature, title: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                  <textarea
                    value={editingFeature.description}
                    onChange={(e) => setEditingFeature({ ...editingFeature, description: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                    rows={3}
                  />
                  <input
                    type="text"
                    value={editingFeature.icon}
                    onChange={(e) => setEditingFeature({ ...editingFeature, icon: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleSaveFeature(editingFeature)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-md"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex items-start justify-between">
                  <div className="flex items-start space-x-4">
                    <span className="text-3xl">{feature.icon}</span>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {feature.title}
                        {!feature.is_active && (
                          <span className="ml-2 text-xs text-red-500">(Inactive)</span>
                        )}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setEditingFeature(feature)}
                      className="px-3 py-1 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteFeature(feature.id)}
                      className="px-3 py-1 border border-red-500 text-red-500 rounded-md hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Testimonials Tab */}
      {activeTab === 'testimonials' && (
        <div className="space-y-4">
          {(editingTestimonial && isCreating) && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-2 border-blue-500">
              <h3 className="text-lg font-semibold mb-4">Create New Testimonial</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Author Name"
                  value={editingTestimonial.author_name}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, author_name: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
                <input
                  type="text"
                  placeholder="Author Title"
                  value={editingTestimonial.author_title}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, author_title: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
                <textarea
                  placeholder="Testimonial Content"
                  value={editingTestimonial.content}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, content: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  rows={4}
                />
                <input
                  type="number"
                  placeholder="Rating (1-5)"
                  min="1"
                  max="5"
                  value={editingTestimonial.rating}
                  onChange={(e) => setEditingTestimonial({ ...editingTestimonial, rating: parseInt(e.target.value) })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={editingTestimonial.is_active}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, is_active: e.target.checked })}
                    className="mr-2"
                  />
                  Active
                </label>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleSaveTestimonial(editingTestimonial)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Create
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {testimonials.map((testimonial) => (
            <div key={testimonial.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              {editingTestimonial?.id === testimonial.id && !isCreating ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editingTestimonial.author_name}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, author_name: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                  <input
                    type="text"
                    value={editingTestimonial.author_title}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, author_title: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                  <textarea
                    value={editingTestimonial.content}
                    onChange={(e) => setEditingTestimonial({ ...editingTestimonial, content: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                    rows={4}
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleSaveTestimonial(editingTestimonial)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-md"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between">
                  <div>
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        {testimonial.author_name}
                      </h3>
                      <span className="text-yellow-500">{'⭐'.repeat(testimonial.rating)}</span>
                      {!testimonial.is_active && (
                        <span className="text-xs text-red-500">(Inactive)</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                      {testimonial.author_title}
                    </p>
                    <p className="text-gray-700 dark:text-gray-300">{testimonial.content}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setEditingTestimonial(testimonial)}
                      className="px-3 py-1 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteTestimonial(testimonial.id)}
                      className="px-3 py-1 border border-red-500 text-red-500 rounded-md hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* FAQs Tab */}
      {activeTab === 'faqs' && (
        <div className="space-y-4">
          {(editingFaq && isCreating) && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 border-2 border-blue-500">
              <h3 className="text-lg font-semibold mb-4">Create New FAQ</h3>
              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Question"
                  value={editingFaq.question}
                  onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                />
                <textarea
                  placeholder="Answer"
                  value={editingFaq.answer}
                  onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                  className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  rows={4}
                />
                <div className="flex items-center space-x-4">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      checked={editingFaq.is_active}
                      onChange={(e) => setEditingFaq({ ...editingFaq, is_active: e.target.checked })}
                      className="mr-2"
                    />
                    Active
                  </label>
                  <input
                    type="number"
                    placeholder="Order"
                    value={editingFaq.order}
                    onChange={(e) => setEditingFaq({ ...editingFaq, order: parseInt(e.target.value) })}
                    className="px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 w-24"
                  />
                </div>
                <div className="flex space-x-2">
                  <button
                    onClick={() => handleSaveFAQ(editingFaq)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Create
                  </button>
                  <button
                    onClick={cancelEditing}
                    className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-md hover:bg-gray-400"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}

          {faqs.map((faq) => (
            <div key={faq.id} className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
              {editingFaq?.id === faq.id && !isCreating ? (
                <div className="space-y-4">
                  <input
                    type="text"
                    value={editingFaq.question}
                    onChange={(e) => setEditingFaq({ ...editingFaq, question: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                  />
                  <textarea
                    value={editingFaq.answer}
                    onChange={(e) => setEditingFaq({ ...editingFaq, answer: e.target.value })}
                    className="w-full px-4 py-2 border rounded-md dark:bg-gray-700 dark:border-gray-600"
                    rows={4}
                  />
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleSaveFAQ(editingFaq)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-md"
                    >
                      Save
                    </button>
                    <button
                      onClick={cancelEditing}
                      className="px-4 py-2 bg-gray-300 dark:bg-gray-600 rounded-md"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="flex justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      {faq.question}
                      {!faq.is_active && (
                        <span className="ml-2 text-xs text-red-500">(Inactive)</span>
                      )}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300">{faq.answer}</p>
                  </div>
                  <div className="flex space-x-2 ml-4">
                    <button
                      onClick={() => setEditingFaq(faq)}
                      className="px-3 py-1 border border-blue-500 text-blue-500 rounded-md hover:bg-blue-50"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDeleteFAQ(faq.id)}
                      className="px-3 py-1 border border-red-500 text-red-500 rounded-md hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
        </>
      )}
    </DashboardLayout>
  );
}
