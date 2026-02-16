from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import (
    SiteSettingsViewSet, ThemeSettingsViewSet, LandingPageSectionViewSet, 
    FeatureViewSet, TestimonialViewSet, FAQViewSet, PendingChangeViewSet,
    MediaFileViewSet, NavigationMenuViewSet
)

router = DefaultRouter()
router.register('sections', LandingPageSectionViewSet, basename='section')
router.register('features', FeatureViewSet, basename='feature')
router.register('testimonials', TestimonialViewSet, basename='testimonial')
router.register('faqs', FAQViewSet, basename='faq')
router.register('pending-changes', PendingChangeViewSet, basename='pending-change')
router.register('media', MediaFileViewSet, basename='media')
router.register('navigation', NavigationMenuViewSet, basename='navigation')

urlpatterns = [
    # Singleton endpoints for settings
    path('site-settings/', SiteSettingsViewSet.as_view({'get': 'retrieve', 'put': 'update', 'patch': 'update'}), name='site-settings'),
    path('theme-settings/', ThemeSettingsViewSet.as_view({'get': 'retrieve', 'put': 'update', 'patch': 'update'}), name='theme-settings'),
    path('', include(router.urls)),
]
