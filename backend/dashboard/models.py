from django.db import models
from django.core.validators import URLValidator


class BusinessCategory(models.Model):
    """
    Business software categories like Restaurant Management, Super Shop, etc.
    Admins can manage these categories and their redirect links
    """
    name = models.CharField(max_length=255, unique=True)
    slug = models.SlugField(max_length=255, unique=True)
    description = models.TextField(blank=True)
    icon = models.CharField(max_length=100, help_text="Icon class or emoji")
    redirect_url = models.URLField(
        max_length=500,
        help_text="URL to redirect when category is clicked",
        validators=[URLValidator()]
    )
    is_active = models.BooleanField(default=True)
    order = models.IntegerField(default=0, help_text="Display order")
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Business Category'
        verbose_name_plural = 'Business Categories'
    
    def __str__(self):
        return self.name


class RotatingText(models.Model):
    """
    Rotating text items that appear in the hero section
    Admins can add/edit/delete these texts
    """
    text = models.CharField(max_length=255)
    order = models.IntegerField(default=0, help_text="Display order")
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['order', 'created_at']
        verbose_name = 'Rotating Text'
        verbose_name_plural = 'Rotating Texts'
    
    def __str__(self):
        return self.text


class HeroSettings(models.Model):
    """
    Hero section settings (singleton model)
    """
    static_text_before = models.CharField(
        max_length=255,
        default="The modern cloud platform for"
    )
    rotating_interval = models.IntegerField(
        default=3000,
        help_text="Interval in milliseconds between text rotations"
    )
    hero_pill_text = models.CharField(
        max_length=100,
        default="Cloud on your terms"
    )
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = 'Hero Settings'
        verbose_name_plural = 'Hero Settings'
    
    def __str__(self):
        return "Hero Settings"
    
    def save(self, *args, **kwargs):
        # Ensure only one instance exists (singleton pattern)
        self.pk = 1
        super().save(*args, **kwargs)
    
    @classmethod
    def load(cls):
        obj, created = cls.objects.get_or_create(pk=1)
        return obj


class DashboardStats(models.Model):
    """
    Dashboard statistics for different user roles
    """
    user = models.ForeignKey('accounts.User', on_delete=models.CASCADE, related_name='stats')
    total_projects = models.IntegerField(default=0)
    active_subscriptions = models.IntegerField(default=0)
    storage_used_mb = models.FloatField(default=0)
    api_calls_this_month = models.IntegerField(default=0)
    last_login = models.DateTimeField(auto_now=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        verbose_name = 'Dashboard Stats'
        verbose_name_plural = 'Dashboard Stats'
    
    def __str__(self):
        return f"Stats for {self.user.username}"


class AdminNotification(models.Model):
    """
    Notifications for admins and support staff
    """
    title = models.CharField(max_length=255)
    message = models.TextField()
    notification_type = models.CharField(
        max_length=50,
        choices=[
            ('INFO', 'Information'),
            ('WARNING', 'Warning'),
            ('ERROR', 'Error'),
            ('SUCCESS', 'Success')
        ],
        default='INFO'
    )
    target_roles = models.JSONField(
        default=list,
        help_text="List of roles that should see this notification"
    )
    is_read = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    expires_at = models.DateTimeField(null=True, blank=True)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Admin Notification'
        verbose_name_plural = 'Admin Notifications'
    
    def __str__(self):
        return self.title


class UserActivity(models.Model):
    """
    Track user activity for admin monitoring
    """
    user = models.ForeignKey('accounts.User', on_delete=models.CASCADE, related_name='activities')
    action = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    ip_address = models.GenericIPAddressField(null=True, blank=True)
    user_agent = models.TextField(blank=True)
    timestamp = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-timestamp']
        verbose_name = 'User Activity'
        verbose_name_plural = 'User Activities'
    
    def __str__(self):
        return f"{self.user.username} - {self.action}"
