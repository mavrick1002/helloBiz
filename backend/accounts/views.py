from rest_framework import status, viewsets, generics
from rest_framework.decorators import api_view, permission_classes, action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.authtoken.models import Token
from django.contrib.auth import get_user_model
from django.db.models import Q
from .serializers import (
    UserSerializer, UserRegistrationSerializer, LoginSerializer,
    BusinessCategorySerializer, RotatingTextSerializer, HeroSettingsSerializer,
    DashboardStatsSerializer, AdminNotificationSerializer, UserActivitySerializer
)
from .permissions import IsSuperAdmin, IsAdmin, IsSupportStaff, CanEditContent, IsOwnerOrAdmin
from dashboard.models import (
    BusinessCategory, RotatingText, HeroSettings,
    DashboardStats, AdminNotification, UserActivity
)

User = get_user_model()


@api_view(['POST'])
@permission_classes([AllowAny])
def register_view(request):
    """
    User registration endpoint
    """
    serializer = UserRegistrationSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.save()
        token, created = Token.objects.get_or_create(user=user)
        
        # Create dashboard stats for new user
        DashboardStats.objects.create(user=user)
        
        # Log activity
        UserActivity.objects.create(
            user=user,
            action='User Registration',
            description=f'New user registered: {user.username}',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response({
            'user': UserSerializer(user).data,
            'token': token.key,
            'message': 'Registration successful'
        }, status=status.HTTP_201_CREATED)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([AllowAny])
def login_view(request):
    """
    Unified login endpoint for all user types
    Automatically determines user role and returns appropriate dashboard route
    """
    serializer = LoginSerializer(data=request.data)
    if serializer.is_valid():
        user = serializer.validated_data['user']
        token, created = Token.objects.get_or_create(user=user)
        
        # Determine dashboard route based on role
        dashboard_routes = {
            User.UserRole.SUPER_ADMIN: '/dashboard/super-admin',
            User.UserRole.ADMIN: '/dashboard/admin',
            User.UserRole.SUPPORT_STAFF: '/dashboard/support',
            User.UserRole.USER: '/dashboard/user'
        }
        
        # Log activity
        UserActivity.objects.create(
            user=user,
            action='User Login',
            description=f'User logged in: {user.username} ({user.get_role_display()})',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response({
            'user': UserSerializer(user).data,
            'token': token.key,
            'dashboard_route': dashboard_routes.get(user.role, '/dashboard/user'),
            'message': 'Login successful'
        }, status=status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_401_UNAUTHORIZED)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def logout_view(request):
    """
    Logout endpoint - deletes the user's token
    """
    try:
        request.user.auth_token.delete()
        
        # Log activity
        UserActivity.objects.create(
            user=request.user,
            action='User Logout',
            description=f'User logged out: {request.user.username}',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response({'message': 'Logout successful'}, status=status.HTTP_200_OK)
    except Exception as e:
        return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def current_user_view(request):
    """
    Get current authenticated user details
    """
    serializer = UserSerializer(request.user)
    return Response(serializer.data)


@api_view(['PUT', 'PATCH'])
@permission_classes([IsAuthenticated])
def update_profile_view(request):
    """
    Update user profile
    """
    user = request.user
    serializer = UserSerializer(user, data=request.data, partial=True)
    
    if serializer.is_valid():
        # Prevent users from changing their own role
        if 'role' in request.data and user.role != 'super_admin':
            return Response(
                {'error': 'You cannot change your own role'},
                status=status.HTTP_403_FORBIDDEN
            )
        
        updated_user = serializer.save()
        
        # Log activity
        UserActivity.objects.create(
            user=user,
            action='Profile Update',
            description=f'User updated profile: {user.username}',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response({
            'user': UserSerializer(updated_user).data,
            'message': 'Profile updated successfully'
        }, status=status.HTTP_200_OK)
    
    return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['POST'])
@permission_classes([IsAuthenticated])
def change_password_view(request):
    """
    Change user password
    """
    user = request.user
    old_password = request.data.get('old_password')
    new_password = request.data.get('new_password')
    
    if not old_password or not new_password:
        return Response(
            {'error': 'Both old_password and new_password are required'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    if not user.check_password(old_password):
        return Response(
            {'error': 'Current password is incorrect'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    if len(new_password) < 8:
        return Response(
            {'error': 'Password must be at least 8 characters long'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    user.set_password(new_password)
    user.save()
    
    # Create new token
    Token.objects.filter(user=user).delete()
    token = Token.objects.create(user=user)
    
    # Log activity
    UserActivity.objects.create(
        user=user,
        action='Password Change',
        description=f'User changed password: {user.username}',
        ip_address=request.META.get('REMOTE_ADDR'),
        user_agent=request.META.get('HTTP_USER_AGENT', '')
    )
    
    return Response({
        'message': 'Password changed successfully',
        'token': token.key
    }, status=status.HTTP_200_OK)


@api_view(['GET'])
@permission_classes([IsAuthenticated])
def user_dashboard_view(request):
    """
    User dashboard - shows business categories and user stats
    """
    categories = BusinessCategory.objects.filter(is_active=True)
    stats, created = DashboardStats.objects.get_or_create(user=request.user)
    
    return Response({
        'user': UserSerializer(request.user).data,
        'categories': BusinessCategorySerializer(categories, many=True).data,
        'stats': DashboardStatsSerializer(stats).data,
        'message': 'Welcome to your dashboard'
    })


@api_view(['GET'])
@permission_classes([IsSupportStaff])
def support_dashboard_view(request):
    """
    Support staff dashboard - view user activities and notifications
    """
    recent_activities = UserActivity.objects.all()[:50]
    notifications = AdminNotification.objects.filter(
        Q(target_roles__contains=['SUPPORT_STAFF']) | 
        Q(target_roles__contains=[request.user.role])
    )[:20]
    
    return Response({
        'user': UserSerializer(request.user).data,
        'recent_activities': UserActivitySerializer(recent_activities, many=True).data,
        'notifications': AdminNotificationSerializer(notifications, many=True).data,
        'message': 'Support Staff Dashboard'
    })


@api_view(['GET'])
@permission_classes([IsAdmin])
def admin_dashboard_view(request):
    """
    Admin dashboard - full access to manage content
    """
    users_count = User.objects.count()
    active_users = User.objects.filter(is_active=True).count()
    categories = BusinessCategory.objects.all()
    rotating_texts = RotatingText.objects.filter(is_active=True)
    recent_activities = UserActivity.objects.all()[:30]
    
    return Response({
        'user': UserSerializer(request.user).data,
        'stats': {
            'total_users': users_count,
            'active_users': active_users,
            'total_categories': categories.count(),
            'rotating_texts_count': rotating_texts.count()
        },
        'categories': BusinessCategorySerializer(categories, many=True).data,
        'rotating_texts': RotatingTextSerializer(rotating_texts, many=True).data,
        'recent_activities': UserActivitySerializer(recent_activities, many=True).data,
        'message': 'Admin Dashboard'
    })


@api_view(['GET'])
@permission_classes([IsSuperAdmin])
def super_admin_dashboard_view(request):
    """
    Super Admin dashboard - complete system overview and control
    """
    users = User.objects.all()
    categories = BusinessCategory.objects.all()
    rotating_texts = RotatingText.objects.all()
    hero_settings = HeroSettings.load()
    all_activities = UserActivity.objects.all()[:100]
    
    # Role distribution
    role_stats = {}
    for role_choice in User.UserRole.choices:
        role_code = role_choice[0]
        role_stats[role_code] = User.objects.filter(role=role_code).count()
    
    return Response({
        'user': UserSerializer(request.user).data,
        'stats': {
            'total_users': users.count(),
            'active_users': users.filter(is_active=True).count(),
            'total_categories': categories.count(),
            'role_distribution': role_stats
        },
        'users': UserSerializer(users, many=True).data,
        'categories': BusinessCategorySerializer(categories, many=True).data,
        'rotating_texts': RotatingTextSerializer(rotating_texts, many=True).data,
        'hero_settings': HeroSettingsSerializer(hero_settings).data,
        'recent_activities': UserActivitySerializer(all_activities, many=True).data,
        'message': 'Super Admin Dashboard'
    })


class BusinessCategoryViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing business categories
    - List/Read: Authenticated users
    - Create/Update/Delete: Admin and Super Admin only
    """
    queryset = BusinessCategory.objects.all()
    serializer_class = BusinessCategorySerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            permission_classes = [IsAuthenticated]
        else:
            permission_classes = [CanEditContent]
        return [permission() for permission in permission_classes]
    
    def perform_create(self, serializer):
        instance = serializer.save()
        UserActivity.objects.create(
            user=self.request.user,
            action='Create Business Category',
            description=f'Created category: {instance.name}',
            ip_address=self.request.META.get('REMOTE_ADDR'),
            user_agent=self.request.META.get('HTTP_USER_AGENT', '')
        )
    
    def perform_update(self, serializer):
        instance = serializer.save()
        UserActivity.objects.create(
            user=self.request.user,
            action='Update Business Category',
            description=f'Updated category: {instance.name}',
            ip_address=self.request.META.get('REMOTE_ADDR'),
            user_agent=self.request.META.get('HTTP_USER_AGENT', '')
        )


class RotatingTextViewSet(viewsets.ModelViewSet):
    """
    ViewSet for managing rotating texts in hero section
    - List/Read: All users
    - Create/Update/Delete: Admin and Super Admin only
    """
    queryset = RotatingText.objects.all()
    serializer_class = RotatingTextSerializer
    
    def get_permissions(self):
        if self.action in ['list', 'retrieve']:
            permission_classes = [AllowAny]
        else:
            permission_classes = [CanEditContent]
        return [permission() for permission in permission_classes]
    
    def get_queryset(self):
        if self.action == 'list' and not (self.request.user.is_authenticated and self.request.user.is_admin()):
            return RotatingText.objects.filter(is_active=True)
        return RotatingText.objects.all()
    
    def perform_create(self, serializer):
        instance = serializer.save()
        UserActivity.objects.create(
            user=self.request.user,
            action='Create Rotating Text',
            description=f'Created rotating text: {instance.text}',
            ip_address=self.request.META.get('REMOTE_ADDR'),
            user_agent=self.request.META.get('HTTP_USER_AGENT', '')
        )


class HeroSettingsView(generics.RetrieveUpdateAPIView):
    """
    View for hero settings (singleton)
    - Read: All users
    - Update: Admin and Super Admin only
    """
    serializer_class = HeroSettingsSerializer
    
    def get_permissions(self):
        if self.request.method == 'GET':
            permission_classes = [AllowAny]
        else:
            permission_classes = [CanEditContent]
        return [permission() for permission in permission_classes]
    
    def get_object(self):
        return HeroSettings.load()
    
    def perform_update(self, serializer):
        instance = serializer.save()
        UserActivity.objects.create(
            user=self.request.user,
            action='Update Hero Settings',
            description='Updated hero section settings',
            ip_address=self.request.META.get('REMOTE_ADDR'),
            user_agent=self.request.META.get('HTTP_USER_AGENT', '')
        )


class UserManagementViewSet(viewsets.ModelViewSet):
    """
    ViewSet for user management (Super Admin only)
    """
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [IsSuperAdmin]
    
    @action(detail=True, methods=['post'])
    def change_role(self, request, pk=None):
        """Change user role"""
        user = self.get_object()
        new_role = request.data.get('role')
        
        if new_role not in dict(User.UserRole.choices):
            return Response({'error': 'Invalid role'}, status=status.HTTP_400_BAD_REQUEST)
        
        old_role = user.get_role_display()
        user.role = new_role
        user.save()
        
        UserActivity.objects.create(
            user=request.user,
            action='Change User Role',
            description=f'Changed role of {user.username} from {old_role} to {user.get_role_display()}',
            ip_address=request.META.get('REMOTE_ADDR'),
            user_agent=request.META.get('HTTP_USER_AGENT', '')
        )
        
        return Response(UserSerializer(user).data)
