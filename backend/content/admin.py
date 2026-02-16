from django.contrib import admin
from .models import (
    SiteSettings, ThemeSettings, LandingPageSection, Feature, 
    Testimonial, FAQ, PendingChange, MediaFile, NavigationMenu
)


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not SiteSettings.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        return False
    
    fieldsets = (
        ('Basic Information', {
            'fields': ('site_name', 'site_tagline', 'site_description', 'logo_url', 'favicon_url')
        }),
        ('SEO', {
            'fields': ('meta_title', 'meta_description', 'meta_keywords')
        }),
        ('Social Media', {
            'fields': ('facebook_url', 'twitter_url', 'linkedin_url', 'instagram_url')
        }),
        ('Contact Information', {
            'fields': ('contact_email', 'contact_phone', 'contact_address')
        }),
        ('Features', {
            'fields': ('maintenance_mode', 'allow_registration', 'require_email_verification')
        }),
        ('Analytics', {
            'fields': ('google_analytics_id',)
        }),
    )


@admin.register(ThemeSettings)
class ThemeSettingsAdmin(admin.ModelAdmin):
    def has_add_permission(self, request):
        return not ThemeSettings.objects.exists()
    
    def has_delete_permission(self, request, obj=None):
        return False
    
    fieldsets = (
        ('Primary Colors', {
            'fields': ('primary_color', 'secondary_color', 'accent_color')
        }),
        ('Status Colors', {
            'fields': ('success_color', 'warning_color', 'error_color')
        }),
        ('Light Mode', {
            'fields': ('text_primary', 'text_secondary', 'background_color', 'surface_color')
        }),
        ('Dark Mode', {
            'fields': ('dark_background', 'dark_surface', 'dark_text_primary', 'dark_text_secondary')
        }),
        ('Typography', {
            'fields': ('font_family', 'heading_font')
        }),
        ('Layout', {
            'fields': ('border_radius', 'container_max_width')
        }),
        ('Custom CSS', {
            'fields': ('custom_css',),
            'classes': ('collapse',)
        }),
    )


@admin.register(LandingPageSection)
class LandingPageSectionAdmin(admin.ModelAdmin):
    list_display = ['identifier', 'section_type', 'title', 'is_active', 'order']
    list_filter = ['section_type', 'is_active']
    search_fields = ['identifier', 'title', 'subtitle', 'content']
    prepopulated_fields = {'identifier': ('title',)}
    ordering = ['section_type', 'order']


@admin.register(Feature)
class FeatureAdmin(admin.ModelAdmin):
    list_display = ['title', 'icon', 'is_active', 'order']
    list_filter = ['is_active']
    search_fields = ['title', 'description']
    ordering = ['order']


@admin.register(Testimonial)
class TestimonialAdmin(admin.ModelAdmin):
    list_display = ['author_name', 'author_company', 'rating', 'is_active', 'order']
    list_filter = ['is_active', 'rating']
    search_fields = ['author_name', 'author_company', 'content']
    ordering = ['order']


@admin.register(FAQ)
class FAQAdmin(admin.ModelAdmin):
    list_display = ['question', 'category', 'is_active', 'order']
    list_filter = ['is_active', 'category']
    search_fields = ['question', 'answer']
    ordering = ['order']


@admin.register(PendingChange)
class PendingChangeAdmin(admin.ModelAdmin):
    list_display = ['model_name', 'change_type', 'submitted_by', 'status', 'created_at']
    list_filter = ['status', 'change_type', 'model_name']
    search_fields = ['submitted_by__username', 'reason']
    date_hierarchy = 'created_at'
    raw_id_fields = ['submitted_by', 'reviewed_by']
    readonly_fields = ['created_at', 'reviewed_at']


@admin.register(MediaFile)
class MediaFileAdmin(admin.ModelAdmin):
    list_display = ['title', 'file_type', 'uploaded_by', 'file_size', 'is_public', 'created_at']
    list_filter = ['file_type', 'is_public']
    search_fields = ['title', 'description', 'alt_text']
    date_hierarchy = 'created_at'
    raw_id_fields = ['uploaded_by']
    readonly_fields = ['created_at', 'updated_at']


@admin.register(NavigationMenu)
class NavigationMenuAdmin(admin.ModelAdmin):
    list_display = ['title', 'location', 'url', 'order', 'is_active', 'requires_auth']
    list_filter = ['location', 'is_active', 'requires_auth']
    search_fields = ['title', 'url']
    ordering = ['location', 'order']
