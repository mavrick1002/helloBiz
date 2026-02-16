from rest_framework import serializers
from django.contrib.auth import get_user_model
from django.contrib.auth import authenticate
from dashboard.models import (
    BusinessCategory, RotatingText, HeroSettings, 
    DashboardStats, AdminNotification, UserActivity
)

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):
    role_display = serializers.CharField(source='get_role_display', read_only=True)
    
    class Meta:
        model = User
        fields = [
            'id', 'username', 'email', 'first_name', 'last_name',
            'role', 'role_display', 'phone', 'avatar', 'company',
            'is_verified', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at', 'is_verified']


class UserRegistrationSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, min_length=8, style={'input_type': 'password'})
    password_confirm = serializers.CharField(write_only=True, min_length=8, style={'input_type': 'password'})
    
    class Meta:
        model = User
        fields = ['username', 'email', 'password', 'password_confirm', 'first_name', 'last_name', 'company', 'phone']
    
    def validate(self, data):
        if data['password'] != data['password_confirm']:
            raise serializers.ValidationError("Passwords do not match")
        return data
    
    def create(self, validated_data):
        validated_data.pop('password_confirm')
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data['email'],
            password=validated_data['password'],
            first_name=validated_data.get('first_name', ''),
            last_name=validated_data.get('last_name', ''),
            company=validated_data.get('company', ''),
            phone=validated_data.get('phone', ''),
            role=User.UserRole.USER  # Default role
        )
        return user


class LoginSerializer(serializers.Serializer):
    """
    Unified login serializer that handles all user types
    """
    username = serializers.CharField()
    password = serializers.CharField(write_only=True, style={'input_type': 'password'})
    
    def validate(self, data):
        username = data.get('username')
        password = data.get('password')
        
        if username and password:
            user = authenticate(username=username, password=password)
            if user:
                if not user.is_active:
                    raise serializers.ValidationError("User account is disabled.")
                data['user'] = user
            else:
                raise serializers.ValidationError("Invalid credentials.")
        else:
            raise serializers.ValidationError("Must include username and password.")
        
        return data


class BusinessCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = BusinessCategory
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at']


class RotatingTextSerializer(serializers.ModelSerializer):
    class Meta:
        model = RotatingText
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at']


class HeroSettingsSerializer(serializers.ModelSerializer):
    rotating_texts = RotatingTextSerializer(many=True, read_only=True, source='rotatingtext_set')
    
    class Meta:
        model = HeroSettings
        fields = ['id', 'static_text_before', 'rotating_interval', 'hero_pill_text', 'rotating_texts', 'updated_at']
        read_only_fields = ['id', 'updated_at']


class DashboardStatsSerializer(serializers.ModelSerializer):
    class Meta:
        model = DashboardStats
        fields = '__all__'
        read_only_fields = ['created_at', 'updated_at', 'last_login']


class AdminNotificationSerializer(serializers.ModelSerializer):
    class Meta:
        model = AdminNotification
        fields = '__all__'
        read_only_fields = ['created_at']


class UserActivitySerializer(serializers.ModelSerializer):
    user_username = serializers.CharField(source='user.username', read_only=True)
    
    class Meta:
        model = UserActivity
        fields = '__all__'
        read_only_fields = ['timestamp']
