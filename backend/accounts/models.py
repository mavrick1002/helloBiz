from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    """
    Custom User model with role-based access control
    Roles: SUPER_ADMIN, ADMIN, SUPPORT_STAFF, USER
    """
    class UserRole(models.TextChoices):
        SUPER_ADMIN = 'SUPER_ADMIN', 'Super Admin'
        ADMIN = 'ADMIN', 'Admin'
        SUPPORT_STAFF = 'SUPPORT_STAFF', 'Support Staff'
        USER = 'USER', 'User'
    
    role = models.CharField(
        max_length=20,
        choices=UserRole.choices,
        default=UserRole.USER,
        help_text="User role for permission management"
    )
    phone = models.CharField(max_length=20, blank=True, null=True)
    avatar = models.ImageField(upload_to='avatars/', blank=True, null=True)
    company = models.CharField(max_length=255, blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_verified = models.BooleanField(default=False)
    
    class Meta:
        ordering = ['-created_at']
        verbose_name = 'User'
        verbose_name_plural = 'Users'
    
    def __str__(self):
        return f"{self.username} ({self.get_role_display()})"
    
    def is_super_admin(self):
        return self.role == self.UserRole.SUPER_ADMIN
    
    def is_admin(self):
        return self.role in [self.UserRole.SUPER_ADMIN, self.UserRole.ADMIN]
    
    def is_support_staff(self):
        return self.role in [self.UserRole.SUPER_ADMIN, self.UserRole.ADMIN, self.UserRole.SUPPORT_STAFF]
    
    def can_edit_content(self):
        """Check if user can edit dashboard content"""
        return self.role in [self.UserRole.SUPER_ADMIN, self.UserRole.ADMIN]
