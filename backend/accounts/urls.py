from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    register_view, login_view, logout_view, current_user_view, update_profile_view, change_password_view,
    user_dashboard_view, support_dashboard_view, admin_dashboard_view, super_admin_dashboard_view,
    BusinessCategoryViewSet, RotatingTextViewSet, HeroSettingsView, UserManagementViewSet
)

router = DefaultRouter()
router.register(r'categories', BusinessCategoryViewSet, basename='category')
router.register(r'rotating-texts', RotatingTextViewSet, basename='rotating-text')
router.register(r'users', UserManagementViewSet, basename='user-management')

urlpatterns = [
    # Authentication endpoints
    path('auth/register/', register_view, name='register'),
    path('auth/login/', login_view, name='login'),
    path('auth/logout/', logout_view, name='logout'),
    path('auth/me/', current_user_view, name='current-user'),
    path('auth/update-profile/', update_profile_view, name='update-profile'),
    path('auth/change-password/', change_password_view, name='change-password'),
    
    # Dashboard endpoints
    path('dashboard/user/', user_dashboard_view, name='user-dashboard'),
    path('dashboard/support/', support_dashboard_view, name='support-dashboard'),
    path('dashboard/admin/', admin_dashboard_view, name='admin-dashboard'),
    path('dashboard/super-admin/', super_admin_dashboard_view, name='super-admin-dashboard'),
    
    # Hero settings
    path('hero-settings/', HeroSettingsView.as_view(), name='hero-settings'),
    
    # Router URLs
    path('', include(router.urls)),
]
