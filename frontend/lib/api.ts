// API configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export interface User {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  role: string;
  role_display: string;
  phone?: string;
  avatar?: string;
  company?: string;
  is_active: boolean;
  is_verified: boolean;
  created_at: string;
  updated_at: string;
}

export interface LoginResponse {
  user: User;
  token: string;
  dashboard_route: string;
  message: string;
}

export interface BusinessCategory {
  id: number;
  name: string;
  slug: string;
  description: string;
  icon: string;
  redirect_url: string;
  is_active: boolean;
  order: number;
  created_at: string;
  updated_at: string;
}

export interface RotatingText {
  id: number;
  text: string;
  order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  total_projects?: number;
  active_subscriptions?: number;
  storage_used_mb?: number;
  api_calls_this_month?: number;
  total_users?: number;
  active_users?: number;
  total_categories?: number;
  rotating_texts_count?: number;
  total_activities?: number;
  unread_notifications?: number;
}

class ApiService {
  private getAuthHeader(): HeadersInit {
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    return token ? { Authorization: `Token ${token}` } : {};
  }

  async login(username: string, password: string): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/api/auth/login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ username, password }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Login failed');
    }

    const data = await response.json();
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  }

  async register(userData: {
    username: string;
    email: string;
    password: string;
    password_confirm: string;
    first_name?: string;
    last_name?: string;
    company?: string;
    phone?: string;
  }): Promise<LoginResponse> {
    const response = await fetch(`${API_BASE_URL}/api/auth/register/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(JSON.stringify(error));
    }

    const data = await response.json();
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data;
  }

  async logout(): Promise<void> {
    try {
      await fetch(`${API_BASE_URL}/api/auth/logout/`, {
        method: 'POST',
        headers: {
          ...this.getAuthHeader(),
        },
      });
    } finally {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
      }
    }
  }

  async getCurrentUser(): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/api/auth/me/`, {
      headers: {
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user');
    }

    return response.json();
  }

  async getUserDashboard(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/user/`, {
      headers: {
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch dashboard');
    }

    return response.json();
  }

  async getSupportDashboard(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/support/`, {
      headers: {
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch dashboard');
    }

    return response.json();
  }

  async getAdminDashboard(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/admin/`, {
      headers: {
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch dashboard');
    }

    return response.json();
  }

  async getSuperAdminDashboard(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/dashboard/super-admin/`, {
      headers: {
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch dashboard');
    }

    return response.json();
  }

  async getCategories(): Promise<BusinessCategory[]> {
    const response = await fetch(`${API_BASE_URL}/api/categories/`, {
      headers: {
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch categories');
    }

    return response.json();
  }

  async createCategory(category: Partial<BusinessCategory>): Promise<BusinessCategory> {
    const response = await fetch(`${API_BASE_URL}/api/categories/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(category),
    });

    if (!response.ok) {
      throw new Error('Failed to create category');
    }

    return response.json();
  }

  async updateCategory(id: number, category: Partial<BusinessCategory>): Promise<BusinessCategory> {
    const response = await fetch(`${API_BASE_URL}/api/categories/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(category),
    });

    if (!response.ok) {
      throw new Error('Failed to update category');
    }

    return response.json();
  }

  async deleteCategory(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/categories/${id}/`, {
      method: 'DELETE',
      headers: {
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to delete category');
    }
  }

  async getRotatingTexts(): Promise<RotatingText[]> {
    const response = await fetch(`${API_BASE_URL}/api/rotating-texts/`);

    if (!response.ok) {
      throw new Error('Failed to fetch rotating texts');
    }

    return response.json();
  }

  async createRotatingText(text: Partial<RotatingText>): Promise<RotatingText> {
    const response = await fetch(`${API_BASE_URL}/api/rotating-texts/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(text),
    });

    if (!response.ok) {
      throw new Error('Failed to create rotating text');
    }

    return response.json();
  }

  async updateRotatingText(id: number, text: Partial<RotatingText>): Promise<RotatingText> {
    const response = await fetch(`${API_BASE_URL}/api/rotating-texts/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(text),
    });

    if (!response.ok) {
      throw new Error('Failed to update rotating text');
    }

    return response.json();
  }

  async deleteRotatingText(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/rotating-texts/${id}/`, {
      method: 'DELETE',
      headers: {
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to delete rotating text');
    }
  }

  async updateUserRole(userId: number, role: string): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/api/users/${userId}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify({ role }),
    });

    if (!response.ok) {
      throw new Error('Failed to update user role');
    }

    return response.json();
  }

  async deleteUser(userId: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/users/${userId}/`, {
      method: 'DELETE',
      headers: {
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) {
      throw new Error('Failed to delete user');
    }
  }

  getStoredUser(): User | null {
    if (typeof window === 'undefined') return null;
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }

  isAuthenticated(): boolean {
    if (typeof window === 'undefined') return false;
    return !!localStorage.getItem('token');
  }

  // Profile Management
  async updateProfile(userData: Partial<User>): Promise<User> {
    const response = await fetch(`${API_BASE_URL}/api/auth/update-profile/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(userData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to update profile');
    }

    const data = await response.json();
    if (typeof window !== 'undefined') {
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    return data.user;
  }

  async changePassword(oldPassword: string, newPassword: string): Promise<{ token: string }> {
    const response = await fetch(`${API_BASE_URL}/api/auth/change-password/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify({ old_password: oldPassword, new_password: newPassword }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to change password');
    }

    const data = await response.json();
    if (typeof window !== 'undefined') {
      localStorage.setItem('token', data.token);
    }
    return data;
  }

  // Payment & Subscription Management
  async getPricingPlans(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/payments/plans/`);
    if (!response.ok) throw new Error('Failed to fetch pricing plans');
    return response.json();
  }

  async createPricingPlan(planData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/payments/plans/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(planData),
    });
    if (!response.ok) throw new Error('Failed to create pricing plan');
    return response.json();
  }

  async updatePricingPlan(planId: number, planData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/payments/plans/${planId}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(planData),
    });
    if (!response.ok) throw new Error('Failed to update pricing plan');
    return response.json();
  }

  async deletePricingPlan(planId: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/payments/plans/${planId}/`, {
      method: 'DELETE',
      headers: this.getAuthHeader(),
    });
    if (!response.ok) throw new Error('Failed to delete pricing plan');
  }

  async getSubscriptions(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/payments/subscriptions/`, {
      headers: this.getAuthHeader(),
    });
    if (!response.ok) throw new Error('Failed to fetch subscriptions');
    return response.json();
  }

  async createSubscription(subscriptionData: { plan: number; auto_renew?: boolean; payment_method_id?: number }): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/payments/subscriptions/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(subscriptionData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to create subscription');
    }
    return response.json();
  }

  async updateSubscription(subscriptionId: number, updateData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/payments/subscriptions/${subscriptionId}/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(updateData),
    });

    if (!response.ok) throw new Error('Failed to update subscription');
    return response.json();
  }

  async cancelSubscription(subscriptionId: number): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/payments/subscriptions/${subscriptionId}/cancel_subscription/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
    });

    if (!response.ok) throw new Error('Failed to cancel subscription');
    return response.json();
  }

  async getPaymentMethods(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/payments/payment-methods/`, {
      headers: this.getAuthHeader(),
    });
    if (!response.ok) throw new Error('Failed to fetch payment methods');
    return response.json();
  }

  async addPaymentMethod(paymentData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/payments/payment-methods/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(paymentData),
    });

    if (!response.ok) throw new Error('Failed to add payment method');
    return response.json();
  }

  async getTransactions(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/payments/transactions/`, {
      headers: this.getAuthHeader(),
    });
    if (!response.ok) throw new Error('Failed to fetch transactions');
    return response.json();
  }

  async processPayment(paymentData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/payments/transactions/process_payment/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(paymentData),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Payment failed');
    }
    return response.json();
  }

  async getInvoices(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/payments/invoices/`, {
      headers: this.getAuthHeader(),
    });
    if (!response.ok) throw new Error('Failed to fetch invoices');
    return response.json();
  }

  async downloadInvoice(invoiceId: number): Promise<Blob> {
    const response = await fetch(`${API_BASE_URL}/api/payments/invoices/${invoiceId}/download/`, {
      headers: this.getAuthHeader(),
    });
    if (!response.ok) throw new Error('Failed to download invoice');
    return response.blob();
  }

  // Content Management
  async getLandingSections(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/content/sections/`);
    if (!response.ok) throw new Error('Failed to fetch landing sections');
    return response.json();
  }

  async createLandingSection(sectionData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/sections/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(sectionData),
    });

    if (!response.ok) throw new Error('Failed to create section');
    return response.json();
  }

  async updateLandingSection(id: number, sectionData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/sections/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(sectionData),
    });

    if (!response.ok) throw new Error('Failed to update section');
    return response.json();
  }

  async getFeatures(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/content/features/`);
    if (!response.ok) throw new Error('Failed to fetch features');
    return response.json();
  }

  async getTestimonials(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/content/testimonials/`);
    if (!response.ok) throw new Error('Failed to fetch testimonials');
    return response.json();
  }

  async getFAQs(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/content/faqs/`);
    if (!response.ok) throw new Error('Failed to fetch FAQs');
    return response.json();
  }

  // Approval Workflow
  async getPendingChanges(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/content/pending-changes/`, {
      headers: this.getAuthHeader(),
    });
    if (!response.ok) throw new Error('Failed to fetch pending changes');
    return response.json();
  }

  async submitChange(changeData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/pending-changes/submit_change/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(changeData),
    });

    if (!response.ok) throw new Error('Failed to submit change');
    return response.json();
  }

  async reviewChange(changeId: number, action: 'approve' | 'reject', notes?: string): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/pending-changes/${changeId}/review/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify({ action, review_notes: notes }),
    });

    if (!response.ok) throw new Error('Failed to review change');
    return response.json();
  }

  async approvePendingChange(changeId: number): Promise<any> {
    return this.reviewChange(changeId, 'approve');
  }

  async rejectPendingChange(changeId: number, reason: string): Promise<any> {
    return this.reviewChange(changeId, 'reject', reason);
  }

  // Site & Theme Settings
  async getSiteSettings(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/site-settings/`);
    if (!response.ok) throw new Error('Failed to fetch site settings');
    return response.json();
  }

  async updateSiteSettings(settings: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/site-settings/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(settings),
    });

    if (!response.ok) throw new Error('Failed to update site settings');
    return response.json();
  }

  async getThemeSettings(): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/theme-settings/`);
    if (!response.ok) throw new Error('Failed to fetch theme settings');
    return response.json();
  }

  async updateThemeSettings(theme: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/theme-settings/`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(theme),
    });

    if (!response.ok) throw new Error('Failed to update theme settings');
    return response.json();
  }

  // Media Management
  async getMediaFiles(): Promise<any[]> {
    const response = await fetch(`${API_BASE_URL}/api/content/media/`, {
      headers: this.getAuthHeader(),
    });
    if (!response.ok) throw new Error('Failed to fetch media files');
    return response.json();
  }

  async uploadMedia(mediaData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/media/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(mediaData),
    });

    if (!response.ok) throw new Error('Failed to upload media');
    return response.json();
  }

  async deleteMedia(mediaId: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/content/media/${mediaId}/`, {
      method: 'DELETE',
      headers: this.getAuthHeader(),
    });

    if (!response.ok) throw new Error('Failed to delete media');
  }

  // Navigation Menu
  async getNavigationMenu(location?: string): Promise<any[]> {
    let url = `${API_BASE_URL}/api/content/navigation/`;
    if (location) {
      url = `${API_BASE_URL}/api/content/navigation/by_location/?location=${location}`;
    }
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch navigation');
    return response.json();
  }

  async createNavigationItem(itemData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/navigation/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(itemData),
    });

    if (!response.ok) throw new Error('Failed to create navigation item');
    return response.json();
  }

  async updateNavigationItem(id: number, itemData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/navigation/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(itemData),
    });

    if (!response.ok) throw new Error('Failed to update navigation item');
    return response.json();
  }

  async deleteNavigationItem(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/content/navigation/${id}/`, {
      method: 'DELETE',
      headers: this.getAuthHeader(),
    });

    if (!response.ok) throw new Error('Failed to delete navigation item');
  }

  // Bulk Operations for Content
  async createFeature(featureData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/features/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(featureData),
    });

    if (!response.ok) throw new Error('Failed to create feature');
    return response.json();
  }

  async updateFeature(id: number, featureData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/features/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(featureData),
    });

    if (!response.ok) throw new Error('Failed to update feature');
    return response.json();
  }

  async deleteFeature(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/content/features/${id}/`, {
      method: 'DELETE',
      headers: this.getAuthHeader(),
    });

    if (!response.ok) throw new Error('Failed to delete feature');
  }

  async createTestimonial(testimonialData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/testimonials/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(testimonialData),
    });

    if (!response.ok) throw new Error('Failed to create testimonial');
    return response.json();
  }

  async updateTestimonial(id: number, testimonialData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/testimonials/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(testimonialData),
    });

    if (!response.ok) throw new Error('Failed to update testimonial');
    return response.json();
  }

  async deleteTestimonial(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/content/testimonials/${id}/`, {
      method: 'DELETE',
      headers: this.getAuthHeader(),
    });

    if (!response.ok) throw new Error('Failed to delete testimonial');
  }

  async createFAQ(faqData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/faqs/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(faqData),
    });

    if (!response.ok) throw new Error('Failed to create FAQ');
    return response.json();
  }

  async updateFAQ(id: number, faqData: any): Promise<any> {
    const response = await fetch(`${API_BASE_URL}/api/content/faqs/${id}/`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        ...this.getAuthHeader(),
      },
      body: JSON.stringify(faqData),
    });

    if (!response.ok) throw new Error('Failed to update FAQ');
    return response.json();
  }

  async deleteFAQ(id: number): Promise<void> {
    const response = await fetch(`${API_BASE_URL}/api/content/faqs/${id}/`, {
      method: 'DELETE',
      headers: this.getAuthHeader(),
    });

    if (!response.ok) throw new Error('Failed to delete FAQ');
  }
}

export const apiService = new ApiService();
