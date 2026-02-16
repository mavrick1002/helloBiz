from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated, AllowAny
from django.utils import timezone
from django.apps import apps

from .models import (
    SiteSettings, ThemeSettings, LandingPageSection, Feature, 
    Testimonial, FAQ, PendingChange, MediaFile, NavigationMenu
)
from .serializers import (
    SiteSettingsSerializer, ThemeSettingsSerializer, LandingPageSectionSerializer, 
    FeatureSerializer, TestimonialSerializer, FAQSerializer, PendingChangeSerializer, 
    SubmitChangeSerializer, ReviewChangeSerializer, MediaFileSerializer, NavigationMenuSerializer
)
from .security import ContentValidator, sanitize_html
from accounts.permissions import IsAdmin, IsSuperAdmin


class SiteSettingsViewSet(viewsets.ViewSet):
    """ViewSet for site settings (singleton)"""
    
    def get_permissions(self):
        if self.action == 'retrieve':
            return [AllowAny()]
        return [IsAuthenticated(), IsSuperAdmin()]
    
    def retrieve(self, request):
        """Get site settings"""
        settings = SiteSettings.load()
        serializer = SiteSettingsSerializer(settings)
        return Response(serializer.data)
    
    def update(self, request):
        """Update site settings (super admin only)"""
        settings = SiteSettings.load()
        
        # Validate input
        is_valid, error_msg = ContentValidator.validate_site_settings(request.data)
        if not is_valid:
            return Response({'error': error_msg}, status=status.HTTP_400_BAD_REQUEST)
        
        serializer = SiteSettingsSerializer(settings, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class ThemeSettingsViewSet(viewsets.ViewSet):
    """ViewSet for theme settings (singleton)"""
    
    def get_permissions(self):
        if self.action == 'retrieve':
            return [AllowAny()]
        return [IsAuthenticated(), IsSuperAdmin()]
    
    def retrieve(self, request):
        """Get theme settings"""
        theme = ThemeSettings.load()
        serializer = ThemeSettingsSerializer(theme)
        return Response(serializer.data)
    
    def update(self, request):
        """Update theme settings (super admin only)"""
        theme = ThemeSettings.load()
        
        # Validate input
        is_valid, error_msg = ContentValidator.validate_theme_settings(request.data)
        if not is_valid:
            return Response({'error': error_msg}, status=status.HTTP_400_BAD_REQUEST)
        
        serializer = ThemeSettingsSerializer(theme, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()
        return Response(serializer.data)


class LandingPageSectionViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing landing page sections
    - List and retrieve are public
    - Create, update, delete require admin permissions and go through approval
    """
    queryset = LandingPageSection.objects.filter(is_active=True)
    serializer_class = LandingPageSectionSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAuthenticated(), IsAdmin()]
    
    def get_queryset(self):
        if self.request.user.is_authenticated and (
            self.request.user.role in ['admin', 'super_admin']
        ):
            return LandingPageSection.objects.all()
        return LandingPageSection.objects.filter(is_active=True)
    
    def create(self, request, *args, **kwargs):
        """Create goes through approval for admins"""
        if request.user.role == 'super_admin':
            # Super admin can create directly
            return super().create(request, *args, **kwargs)
        
        # Admin creates a pending change
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        pending_change = PendingChange.objects.create(
            submitted_by=request.user,
            model_name='landingpagesection',
            change_type='create',
            new_data=serializer.validated_data,
            reason=request.data.get('reason', '')
        )
        
        return Response(
            {
                'message': 'Change submitted for approval',
                'pending_change_id': pending_change.id
            },
            status=status.HTTP_202_ACCEPTED
        )
    
    def update(self, request, *args, **kwargs):
        """Update goes through approval for admins"""
        instance = self.get_object()
        
        if request.user.role == 'super_admin':
            # Super admin can update directly
            return super().update(request, *args, **kwargs)
        
        # Admin creates a pending change
        serializer = self.get_serializer(instance, data=request.data, partial=kwargs.get('partial', False))
        serializer.is_valid(raise_exception=True)
        
        old_serializer = self.get_serializer(instance)
        
        pending_change = PendingChange.objects.create(
            submitted_by=request.user,
            model_name='landingpagesection',
            change_type='update',
            object_id=instance.id,
            old_data=old_serializer.data,
            new_data=serializer.validated_data,
            reason=request.data.get('reason', '')
        )
        
        return Response(
            {
                'message': 'Change submitted for approval',
                'pending_change_id': pending_change.id
            },
            status=status.HTTP_202_ACCEPTED
        )


class FeatureViewSet(viewsets.ModelViewSet):
    """ViewSet for managing features"""
    queryset = Feature.objects.filter(is_active=True)
    serializer_class = FeatureSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAuthenticated(), IsAdmin()]
    
    def create(self, request, *args, **kwargs):
        # Validate input
        is_valid, error_msg = ContentValidator.validate_feature(request.data)
        if not is_valid:
            return Response({'error': error_msg}, status=status.HTTP_400_BAD_REQUEST)
        
        return super().create(request, *args, **kwargs)
    
    def update(self, request, *args, **kwargs):
        # Validate input
        is_valid, error_msg = ContentValidator.validate_feature(request.data)
        if not is_valid:
            return Response({'error': error_msg}, status=status.HTTP_400_BAD_REQUEST)
        
        return super().update(request, *args, **kwargs)


class TestimonialViewSet(viewsets.ModelViewSet):
    """ViewSet for managing testimonials"""
    queryset = Testimonial.objects.filter(is_active=True)
    serializer_class = TestimonialSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAuthenticated(), IsAdmin()]


class FAQViewSet(viewsets.ModelViewSet):
    """ViewSet for managing FAQs"""
    queryset = FAQ.objects.filter(is_active=True)
    serializer_class = FAQSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAuthenticated(), IsAdmin()]


class PendingChangeViewSet(viewsets.ModelViewSet):
    """ViewSet for managing pending changes and approval workflow"""
    serializer_class = PendingChangeSerializer
    permission_classes = [IsAuthenticated, IsAdmin]
    
    def get_queryset(self):
        user = self.request.user
        if user.role == 'super_admin':
            # Super admin sees all pending changes
            return PendingChange.objects.all()
        else:
            # Admin sees only their own submitted changes
            return PendingChange.objects.filter(submitted_by=user)
    
    @action(detail=True, methods=['post'], permission_classes=[IsAuthenticated, IsSuperAdmin])
    def review(self, request, pk=None):
        """Super admin reviews and approves/rejects a change"""
        pending_change = self.get_object()
        
        if pending_change.status != 'pending':
            return Response(
                {'error': 'This change has already been reviewed'},
                status=status.HTTP_400_BAD_REQUEST
            )
        
        serializer = ReviewChangeSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        action_type = serializer.validated_data['action']
        review_notes = serializer.validated_data.get('review_notes', '')
        
        if action_type == 'approve':
            # Apply the change
            try:
                self._apply_change(pending_change)
                pending_change.status = 'approved'
                pending_change.reviewed_by = request.user
                pending_change.reviewed_at = timezone.now()
                pending_change.review_notes = review_notes
                pending_change.save()
                
                return Response(
                    {
                        'message': 'Change approved and applied',
                        'pending_change': PendingChangeSerializer(pending_change).data
                    },
                    status=status.HTTP_200_OK
                )
            except Exception as e:
                return Response(
                    {'error': f'Failed to apply change: {str(e)}'},
                    status=status.HTTP_400_BAD_REQUEST
                )
        else:  # reject
            pending_change.status = 'rejected'
            pending_change.reviewed_by = request.user
            pending_change.reviewed_at = timezone.now()
            pending_change.review_notes = review_notes
            pending_change.save()
            
            return Response(
                {
                    'message': 'Change rejected',
                    'pending_change': PendingChangeSerializer(pending_change).data
                },
                status=status.HTTP_200_OK
            )
    
    def _apply_change(self, pending_change):
        """Apply an approved change to the actual model"""
        model_map = {
            'landingpagesection': LandingPageSection,
            'feature': Feature,
            'testimonial': Testimonial,
            'faq': FAQ,
        }
        
        model_class = model_map.get(pending_change.model_name)
        if not model_class:
            # Try to get from other apps
            try:
                model_class = apps.get_model('dashboard', pending_change.model_name)
            except:
                try:
                    model_class = apps.get_model('payments', pending_change.model_name)
                except:
                    raise ValueError(f"Unknown model: {pending_change.model_name}")
        
        if pending_change.change_type == 'create':
            model_class.objects.create(**pending_change.new_data)
        elif pending_change.change_type == 'update':
            obj = model_class.objects.get(id=pending_change.object_id)
            for key, value in pending_change.new_data.items():
                setattr(obj, key, value)
            obj.save()
        elif pending_change.change_type == 'delete':
            obj = model_class.objects.get(id=pending_change.object_id)
            obj.delete()
    
    @action(detail=False, methods=['post'])
    def submit_change(self, request):
        """Submit a change for approval"""
        serializer = SubmitChangeSerializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        
        # Get old data if it's an update or delete
        old_data = None
        if serializer.validated_data['change_type'] in ['update', 'delete']:
            object_id = serializer.validated_data.get('object_id')
            if not object_id:
                return Response(
                    {'error': 'object_id is required for update/delete operations'},
                    status=status.HTTP_400_BAD_REQUEST
                )
            
            # Get the object and serialize it
            model_name = serializer.validated_data['model_name']
            # This would need proper implementation based on model_name
        
        pending_change = PendingChange.objects.create(
            submitted_by=request.user,
            model_name=serializer.validated_data['model_name'],
            change_type=serializer.validated_data['change_type'],
            object_id=serializer.validated_data.get('object_id'),
            old_data=old_data,
            new_data=serializer.validated_data['new_data'],
            reason=serializer.validated_data.get('reason', '')
        )
        
        return Response(
            PendingChangeSerializer(pending_change).data,
            status=status.HTTP_201_CREATED
        )


class MediaFileViewSet(viewsets.ModelViewSet):
    """ViewSet for media file management"""
    serializer_class = MediaFileSerializer
    permission_classes = [IsAuthenticated, IsAdmin]
    
    def get_queryset(self):
        if self.request.user.role in ['admin', 'super_admin']:
            return MediaFile.objects.all()
        return MediaFile.objects.filter(uploaded_by=self.request.user)
    
    def perform_create(self, serializer):
        serializer.save(uploaded_by=self.request.user)
    
    @action(detail=False, methods=['get'], permission_classes=[AllowAny])
    def public(self, request):
        """Get all public media files"""
        files = MediaFile.objects.filter(is_public=True)
        serializer = self.get_serializer(files, many=True)
        return Response(serializer.data)


class NavigationMenuViewSet(viewsets.ModelViewSet):
    """ViewSet for navigation menu management"""
    serializer_class = NavigationMenuSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            return [AllowAny()]
        return [IsAuthenticated(), IsAdmin()]
    
    def get_queryset(self):
        if self.request.user.is_authenticated and self.request.user.role in ['admin', 'super_admin']:
            return NavigationMenu.objects.all()
        return NavigationMenu.objects.filter(is_active=True)
    
    @action(detail=False, methods=['get'])
    def by_location(self, request):
        """Get menu items by location"""
        location = request.query_params.get('location', 'header')
        items = NavigationMenu.objects.filter(
            location=location,
            is_active=True,
            parent__isnull=True
        )
        
        # Filter by role if authenticated
        if request.user.is_authenticated:
            user_role = request.user.role
        else:
            user_role = None
        
        filtered_items = []
        for item in items:
            if item.requires_auth and not request.user.is_authenticated:
                continue
            if item.allowed_roles and user_role not in item.allowed_roles:
                continue
            filtered_items.append(item)
        
        serializer = self.get_serializer(filtered_items, many=True)
        return Response(serializer.data)
