from django.db import models
from django.conf import settings
from django.core.cache import cache


class SiteSettings(models.Model):
    """Global site configuration - Singleton model"""
    site_name = models.CharField(max_length=100, default='HelloBIZ')
    site_tagline = models.CharField(max_length=255, default='Grow Your Business with Ease')
    site_description = models.TextField(default='Complete business management platform')
    logo_url = models.CharField(max_length=500, blank=True)
    favicon_url = models.CharField(max_length=500, blank=True)
    
    # SEO
    meta_title = models.CharField(max_length=150, blank=True)
    meta_description = models.TextField(max_length=300, blank=True)
    meta_keywords = models.TextField(blank=True)
    
    # Social Media
    facebook_url = models.CharField(max_length=255, blank=True)
    twitter_url = models.CharField(max_length=255, blank=True)
    linkedin_url = models.CharField(max_length=255, blank=True)
    instagram_url = models.CharField(max_length=255, blank=True)
    
    # Contact
    contact_email = models.EmailField(blank=True)
    contact_phone = models.CharField(max_length=50, blank=True)
    contact_address = models.TextField(blank=True)
    
    # Features
    maintenance_mode = models.BooleanField(default=False)
    allow_registration = models.BooleanField(default=True)
    require_email_verification = models.BooleanField(default=False)
    
    # Analytics
    google_analytics_id = models.CharField(max_length=50, blank=True)
    
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Site Settings"
        verbose_name_plural = "Site Settings"
    
    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)
        cache.delete('site_settings')
    
    def delete(self, *args, **kwargs):
        pass
    
    @classmethod
    def load(cls):
        cached = cache.get('site_settings')
        if cached:
            return cached
        obj, created = cls.objects.get_or_create(pk=1)
        cache.set('site_settings', obj, 3600)
        return obj
    
    def __str__(self):
        return self.site_name


class ThemeSettings(models.Model):
    """Theme and visual customization - Singleton model"""
    # Colors
    primary_color = models.CharField(max_length=7, default='#3B82F6')
    secondary_color = models.CharField(max_length=7, default='#8B5CF6')
    accent_color = models.CharField(max_length=7, default='#EC4899')
    success_color = models.CharField(max_length=7, default='#10B981')
    warning_color = models.CharField(max_length=7, default='#F59E0B')
    error_color = models.CharField(max_length=7, default='#EF4444')
    
    # Text Colors
    text_primary = models.CharField(max_length=7, default='#1F2937')
    text_secondary = models.CharField(max_length=7, default='#6B7280')
    
    # Background Colors
    background_color = models.CharField(max_length=7, default='#FFFFFF')
    surface_color = models.CharField(max_length=7, default='#F9FAFB')
    
    # Dark Mode Colors
    dark_background = models.CharField(max_length=7, default='#000000')
    dark_surface = models.CharField(max_length=7, default='#18181B')
    dark_text_primary = models.CharField(max_length=7, default='#FFFFFF')
    dark_text_secondary = models.CharField(max_length=7, default='#D1D5DB')
    
    # Typography
    font_family = models.CharField(max_length=100, default='Inter, sans-serif')
    heading_font = models.CharField(max_length=100, default='Inter, sans-serif')
    
    # Layout
    border_radius = models.CharField(max_length=20, default='0.5rem')
    container_max_width = models.CharField(max_length=20, default='1280px')
    
    # Custom CSS
    custom_css = models.TextField(blank=True, help_text="Add custom CSS code")
    
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = "Theme Settings"
        verbose_name_plural = "Theme Settings"
    
    def save(self, *args, **kwargs):
        self.pk = 1
        super().save(*args, **kwargs)
        cache.delete('theme_settings')
    
    def delete(self, *args, **kwargs):
        pass
    
    @classmethod
    def load(cls):
        cached = cache.get('theme_settings')
        if cached:
            return cached
        obj, created = cls.objects.get_or_create(pk=1)
        cache.set('theme_settings', obj, 3600)
        return obj
    
    def __str__(self):
        return "Theme Settings"


class LandingPageSection(models.Model):
    """Dynamic content sections for the landing page"""
    SECTION_TYPE_CHOICES = [
        ('hero', 'Hero Section'),
        ('features', 'Features Section'),
        ('stats', 'Stats Section'),
        ('testimonial', 'Testimonial'),
        ('cta', 'Call to Action'),
        ('highlight', 'Highlight Section'),
    ]
    
    section_type = models.CharField(max_length=20, choices=SECTION_TYPE_CHOICES)
    identifier = models.SlugField(unique=True, help_text="Unique identifier for this section")
    title = models.CharField(max_length=255, blank=True)
    subtitle = models.CharField(max_length=255, blank=True)
    content = models.TextField(blank=True)
    data = models.JSONField(
        default=dict,
        blank=True,
        help_text="Additional structured data for the section"
    )
    image_url = models.CharField(max_length=500, blank=True)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['section_type', 'order']
        
    def __str__(self):
        return f"{self.get_section_type_display()} - {self.identifier}"


class Feature(models.Model):
    """Individual features displayed on the landing page"""
    title = models.CharField(max_length=200)
    description = models.TextField()
    icon = models.CharField(max_length=100, help_text="Icon class or emoji")
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order']
        
    def __str__(self):
        return self.title


class Testimonial(models.Model):
    """Customer testimonials"""
    author_name = models.CharField(max_length=100)
    author_title = models.CharField(max_length=150, blank=True)
    author_company = models.CharField(max_length=150, blank=True)
    author_avatar = models.CharField(max_length=500, blank=True)
    content = models.TextField()
    rating = models.IntegerField(default=5)
    is_active = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order', '-created_at']
        
    def __str__(self):
        return f"{self.author_name} - {self.author_company}"


class FAQ(models.Model):
    """Frequently Asked Questions"""
    question = models.CharField(max_length=500)
    answer = models.TextField()
    category = models.CharField(max_length=100, blank=True)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order']
        verbose_name = "FAQ"
        verbose_name_plural = "FAQs"
        
    def __str__(self):
        return self.question


class PendingChange(models.Model):
    """Tracks changes made by admins pending super admin approval"""
    STATUS_CHOICES = [
        ('pending', 'Pending Approval'),
        ('approved', 'Approved'),
        ('rejected', 'Rejected'),
    ]
    
    CHANGE_TYPE_CHOICES = [
        ('create', 'Create'),
        ('update', 'Update'),
        ('delete', 'Delete'),
    ]
    
    MODEL_CHOICES = [
        ('landingpagesection', 'Landing Page Section'),
        ('feature', 'Feature'),
        ('testimonial', 'Testimonial'),
        ('faq', 'FAQ'),
        ('pricingplan', 'Pricing Plan'),
        ('businesscategory', 'Business Category'),
        ('rotatingtext', 'Rotating Text'),
    ]
    
    submitted_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='submitted_changes'
    )
    reviewed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
        related_name='reviewed_changes'
    )
    model_name = models.CharField(max_length=50, choices=MODEL_CHOICES)
    change_type = models.CharField(max_length=20, choices=CHANGE_TYPE_CHOICES)
    object_id = models.IntegerField(null=True, blank=True, help_text="ID of the object being changed")
    old_data = models.JSONField(null=True, blank=True, help_text="Original data before change")
    new_data = models.JSONField(help_text="New/updated data")
    status = models.CharField(max_length=20, choices=STATUS_CHOICES, default='pending')
    reason = models.TextField(blank=True, help_text="Reason for the change")
    review_notes = models.TextField(blank=True, help_text="Notes from reviewer")
    created_at = models.DateTimeField(auto_now_add=True)
    reviewed_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']
        
    def __str__(self):
        return f"{self.get_change_type_display()} {self.model_name} - {self.status}"


class MediaFile(models.Model):
    """Media file management for images, documents, etc."""
    FILE_TYPE_CHOICES = [
        ('image', 'Image'),
        ('document', 'Document'),
        ('video', 'Video'),
        ('other', 'Other'),
    ]
    
    uploaded_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        related_name='uploaded_files'
    )
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    file_url = models.CharField(max_length=500)
    file_type = models.CharField(max_length=20, choices=FILE_TYPE_CHOICES, default='image')
    file_size = models.IntegerField(help_text="Size in bytes")
    mime_type = models.CharField(max_length=100)
    alt_text = models.CharField(max_length=255, blank=True, help_text="For images")
    is_public = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
        
    def __str__(self):
        return self.title


class NavigationMenu(models.Model):
    """Dynamic navigation menu items"""
    MENU_LOCATION_CHOICES = [
        ('header', 'Header'),
        ('footer', 'Footer'),
        ('sidebar', 'Sidebar'),
    ]
    
    title = models.CharField(max_length=100)
    url = models.CharField(max_length=500)
    location = models.CharField(max_length=20, choices=MENU_LOCATION_CHOICES, default='header')
    parent = models.ForeignKey('self', null=True, blank=True, on_delete=models.CASCADE, related_name='children')
    icon = models.CharField(max_length=100, blank=True)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
    open_in_new_tab = models.BooleanField(default=False)
    requires_auth = models.BooleanField(default=False)
    allowed_roles = models.JSONField(default=list, blank=True, help_text="List of roles that can see this menu item")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['location', 'order']
        
    def __str__(self):
        return f"{self.title} ({self.get_location_display()})"
