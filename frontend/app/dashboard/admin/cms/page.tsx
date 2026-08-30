'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiService } from '@/lib/api';
import DashboardLayout from '@/components/DashboardLayout';

export default function AdminCMSPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('site-settings');
  const [siteSettings, setSiteSettings] = useState<any>(null);
  const [themeSettings, setThemeSettings] = useState<any>(null);
  const [features, setFeatures] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [faqs, setFAQs] = useState<any[]>([]);
  const [pricingPlans, setPricingPlans] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [site, theme, feat, test, faq, plans] = await Promise.all([
        apiService.getSiteSettings(),
        apiService.getThemeSettings(),
        apiService.getFeatures(),
        apiService.getTestimonials(),
        apiService.getFAQs(),
        apiService.getPricingPlans(),
      ]);

      setSiteSettings(site);
      setThemeSettings(theme);
      setFeatures(feat);
      setTestimonials(test);
      setFAQs(faq);
      setPricingPlans(plans);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveSiteSettings = async () => {
    setSaving(true);
    try {
      await apiService.updateSiteSettings(siteSettings);
      setMessage('Site settings saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const handleSaveThemeSettings = async () => {
    setSaving(true);
    try {
      await apiService.updateThemeSettings(themeSettings);
      setMessage('Theme settings saved successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to save theme');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteFeature = async (id: number) => {
    if (!confirm('Delete this feature?')) return;
    try {
      await apiService.deleteFeature(id);
      setFeatures(features.filter(f => f.id !== id));
      setMessage('Feature deleted!');
    } catch (error) {
      setMessage('Failed to delete feature');
    }
  };

  const handleDeleteTestimonial = async (id: number) => {
    if (!confirm('Delete this testimonial?')) return;
    try {
      await apiService.deleteTestimonial(id);
      setTestimonials(testimonials.filter(t => t.id !== id));
      setMessage('Testimonial deleted!');
    } catch (error) {
      setMessage('Failed to delete testimonial');
    }
  };

  if (loading) {
    return (
      <DashboardLayout title="Content Management System">
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading CMS...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="CMS - WordPress-Style Editor">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Content Management System
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Manage every aspect of your website from this central hub
          </p>
        </div>

        {/* Success Message */}
        {message && (
          <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
            {message}
          </div>
        )}

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg mb-6">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex -mb-px">
              {[
                { id: 'site-settings', label: '⚙️ Site Settings', icon: '⚙️' },
                { id: 'theme', label: '🎨 Theme & Colors', icon: '🎨' },
                { id: 'features', label: '⭐ Features', icon: '⭐' },
                { id: 'testimonials', label: '💬 Testimonials', icon: '💬' },
                { id: 'faqs', label: '❓ FAQs', icon: '❓' },
                { id: 'pricing', label: '💲 Pricing Plans', icon: '💲' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-4 text-sm font-medium border-b-2 ${
                    activeTab === tab.id
                      ? 'border-blue-600 text-blue-600'
                      : 'border-transparent text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
          {activeTab === 'site-settings' && siteSettings && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Site Settings</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Site Name
                  </label>
                  <input
                    type="text"
                    value={siteSettings.site_name}
                    onChange={(e) => setSiteSettings({ ...siteSettings, site_name: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={siteSettings.site_tagline}
                    onChange={(e) => setSiteSettings({ ...siteSettings, site_tagline: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Site Description
                  </label>
                  <textarea
                    value={siteSettings.site_description}
                    onChange={(e) => setSiteSettings({ ...siteSettings, site_description: e.target.value })}
                    rows={3}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={siteSettings.contact_email || ''}
                    onChange={(e) => setSiteSettings({ ...siteSettings, contact_email: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Contact Phone
                  </label>
                  <input
                    type="text"
                    value={siteSettings.contact_phone || ''}
                    onChange={(e) => setSiteSettings({ ...siteSettings, contact_phone: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={siteSettings.maintenance_mode}
                    onChange={(e) => setSiteSettings({ ...siteSettings, maintenance_mode: e.target.checked })}
                    className="h-4 w-4 text-blue-600 rounded"
                  />
                  <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Maintenance Mode
                  </label>
                </div>

                <div className="flex items-center">
                  <input
                    type="checkbox"
                    checked={siteSettings.allow_registration}
                    onChange={(e) => setSiteSettings({ ...siteSettings, allow_registration: e.target.checked })}
                    className="h-4 w-4 text-blue-600 rounded"
                  />
                  <label className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                    Allow Registration
                  </label>
                </div>
              </div>

              <button
                onClick={handleSaveSiteSettings}
                disabled={saving}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Site Settings'}
              </button>
            </div>
          )}

          {activeTab === 'theme' && themeSettings && (
            <div className="space-y-6">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Theme Settings</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { key: 'primary_color', label: 'Primary Color' },
                  { key: 'secondary_color', label: 'Secondary Color' },
                  { key: 'accent_color', label: 'Accent Color' },
                  { key: 'success_color', label: 'Success Color' },
                  { key: 'warning_color', label: 'Warning Color' },
                  { key: 'error_color', label: 'Error Color' },
                ].map((color) => (
                  <div key={color.key}>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {color.label}
                    </label>
                    <div className="flex items-center space-x-2">
                      <input
                        type="color"
                        value={themeSettings[color.key]}
                        onChange={(e) => setThemeSettings({ ...themeSettings, [color.key]: e.target.value })}
                        className="h-10 w-20 cursor-pointer rounded"
                      />
                      <input
                        type="text"
                        value={themeSettings[color.key]}
                        onChange={(e) => setThemeSettings({ ...themeSettings, [color.key]: e.target.value })}
                        className="flex-1 px-2 py-1 border border-gray-300 dark:border-gray-600 rounded text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={handleSaveThemeSettings}
                disabled={saving}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-md font-medium disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save Theme Settings'}
              </button>
            </div>
          )}

          {activeTab === 'features' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Features</h2>
                <button
                  onClick={() => router.push('/dashboard/admin/cms/features/new')}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md"
                >
                  + Add Feature
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {features.map((feature) => (
                  <div key={feature.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-3xl">{feature.icon}</span>
                      <button
                        onClick={() => handleDeleteFeature(feature.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        🗑️
                      </button>
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2">{feature.title}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{feature.description}</p>
                    <div className="mt-3 flex justify-between items-center">
                      <span className="text-xs text-gray-500">Order: {feature.order}</span>
                      <span className={`text-xs px-2 py-1 rounded ${feature.is_active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                        {feature.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'testimonials' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Testimonials</h2>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-md">
                  + Add Testimonial
                </button>
              </div>

              <div className="space-y-4">
                {testimonials.map((testimonial) => (
                  <div key={testimonial.id} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <div className="font-bold text-gray-900 dark:text-white">{testimonial.author_name}</div>
                          <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
                            - {testimonial.author_title} at {testimonial.author_company}
                          </span>
                        </div>
                        <p className="text-gray-700 dark:text-gray-300 mb-2">&quot;{testimonial.content}&quot;</p>
                        <div className="text-yellow-500">{'⭐'.repeat(testimonial.rating)}</div>
                      </div>
                      <button
                        onClick={() => handleDeleteTestimonial(testimonial.id)}
                        className="ml-4 text-red-600 hover:text-red-800"
                      >
                        🗑️
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'pricing' && (
            <div className="space-y-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Pricing Plans</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {pricingPlans.map((plan) => (
                  <div key={plan.id} className="border-2 border-gray-200 dark:border-gray-700 rounded-lg p-6">
                    {plan.is_popular && (
                      <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">Popular</span>
                    )}
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white mt-2">{plan.name}</h3>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">{plan.description}</p>
                    <div className="mt-4">
                      <span className="text-4xl font-bold text-gray-900 dark:text-white">${plan.price}</span>
                      <span className="text-gray-600 dark:text-gray-400">/{plan.billing_period}</span>
                    </div>
                    <ul className="mt-4 space-y-2">
                      {plan.features.map((feature: string, idx: number) => (
                        <li key={idx} className="flex items-center text-sm text-gray-700 dark:text-gray-300">
                          <span className="mr-2">✓</span> {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
