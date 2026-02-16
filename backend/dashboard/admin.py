from django.contrib import admin
from .models import (
    BusinessCategory, RotatingText, HeroSettings,
    DashboardStats, AdminNotification, UserActivity
)


@admin.register(BusinessCategory)
class BusinessCategoryAdmin(admin.ModelAdmin):
    list_display = ['name', 'slug', 'is_active', 'order', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['name', 'description']
    prepopulated_fields = {'slug': ('name',)}
    ordering = ['order', 'name']
    list_editable = ['is_active', 'order']


@admin.register(RotatingText)
class RotatingTextAdmin(admin.ModelAdmin):
    list_display = ['text', 'order', 'is_active', 'created_at']
    list_filter = ['is_active', 'created_at']
    search_fields = ['text']
    ordering = ['order', 'created_at']
    list_editable = ['order', 'is_active']


@admin.register(HeroSettings)
class HeroSettingsAdmin(admin.ModelAdmin):
    list_display = ['static_text_before', 'rotating_interval', 'hero_pill_text', 'updated_at']
    
    def has_add_permission(self, request):
        # Only allow one instance
        return not HeroSettings.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        # Don't allow deletion
        return False


@admin.register(DashboardStats)
class DashboardStatsAdmin(admin.ModelAdmin):
    list_display = ['user', 'total_projects', 'active_subscriptions', 'storage_used_mb', 'api_calls_this_month', 'last_login']
    list_filter = ['created_at', 'last_login']
    search_fields = ['user__username', 'user__email']
    readonly_fields = ['created_at', 'updated_at', 'last_login']
    ordering = ['-last_login']


@admin.register(AdminNotification)
class AdminNotificationAdmin(admin.ModelAdmin):
    list_display = ['title', 'notification_type', 'is_read', 'created_at', 'expires_at']
    list_filter = ['notification_type', 'is_read', 'created_at']
    search_fields = ['title', 'message']
    ordering = ['-created_at']
    list_editable = ['is_read']


@admin.register(UserActivity)
class UserActivityAdmin(admin.ModelAdmin):
    list_display = ['user', 'action', 'timestamp', 'ip_address']
    list_filter = ['action', 'timestamp']
    search_fields = ['user__username', 'action', 'description', 'ip_address']
    readonly_fields = ['user', 'action', 'description', 'ip_address', 'user_agent', 'timestamp']
    ordering = ['-timestamp']
    
    def has_add_permission(self, request):
        # Don't allow manual creation
        return False
