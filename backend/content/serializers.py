from rest_framework import serializers
from .models import (
    SiteSettings, ThemeSettings, LandingPageSection, Feature, 
    Testimonial, FAQ, PendingChange, MediaFile, NavigationMenu
)


class SiteSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = SiteSettings
        fields = '__all__'
        read_only_fields = ['updated_at']


class ThemeSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = ThemeSettings
        fields = '__all__'
        read_only_fields = ['updated_at']


class LandingPageSectionSerializer(serializers.ModelSerializer):
    section_type_display = serializers.CharField(source='get_section_type_display', read_only=True)
    
    class Meta:
        model = LandingPageSection
        fields = [
            'id', 'section_type', 'section_type_display', 'identifier',
            'title', 'subtitle', 'content', 'data', 'image_url',
            'order', 'is_active', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class FeatureSerializer(serializers.ModelSerializer):
    class Meta:
        model = Feature
        fields = ['id', 'title', 'description', 'icon', 'order', 'is_active', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']


class TestimonialSerializer(serializers.ModelSerializer):
    class Meta:
        model = Testimonial
        fields = [
            'id', 'author_name', 'author_title', 'author_company', 'author_avatar',
            'content', 'rating', 'is_active', 'order', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']


class FAQSerializer(serializers.ModelSerializer):
    class Meta:
        model = FAQ
        fields = ['id', 'question', 'answer', 'category', 'order', 'is_active', 'created_at', 'updated_at']
        read_only_fields = ['created_at', 'updated_at']


class PendingChangeSerializer(serializers.ModelSerializer):
    status_display = serializers.CharField(source='get_status_display', read_only=True)
    change_type_display = serializers.CharField(source='get_change_type_display', read_only=True)
    model_name_display = serializers.CharField(source='get_model_name_display', read_only=True)
    submitted_by_username = serializers.CharField(source='submitted_by.username', read_only=True)
    reviewed_by_username = serializers.CharField(source='reviewed_by.username', read_only=True, allow_null=True)
    
    class Meta:
        model = PendingChange
        fields = [
            'id', 'submitted_by', 'submitted_by_username', 'reviewed_by', 'reviewed_by_username',
            'model_name', 'model_name_display', 'change_type', 'change_type_display',
            'object_id', 'old_data', 'new_data', 'status', 'status_display',
            'reason', 'review_notes', 'created_at', 'reviewed_at'
        ]
        read_only_fields = ['submitted_by', 'reviewed_by', 'created_at', 'reviewed_at']


class SubmitChangeSerializer(serializers.Serializer):
    model_name = serializers.ChoiceField(choices=PendingChange.MODEL_CHOICES)
    change_type = serializers.ChoiceField(choices=PendingChange.CHANGE_TYPE_CHOICES)
    object_id = serializers.IntegerField(required=False, allow_null=True)
    new_data = serializers.JSONField()
    reason = serializers.CharField(required=False, allow_blank=True)


class ReviewChangeSerializer(serializers.Serializer):
    action = serializers.ChoiceField(choices=['approve', 'reject'])
    review_notes = serializers.CharField(required=False, allow_blank=True)


class MediaFileSerializer(serializers.ModelSerializer):
    uploaded_by_username = serializers.CharField(source='uploaded_by.username', read_only=True)
    file_type_display = serializers.CharField(source='get_file_type_display', read_only=True)
    
    class Meta:
        model = MediaFile
        fields = [
            'id', 'uploaded_by', 'uploaded_by_username', 'title', 'description',
            'file_url', 'file_type', 'file_type_display', 'file_size', 'mime_type',
            'alt_text', 'is_public', 'created_at', 'updated_at'
        ]
        read_only_fields = ['uploaded_by', 'created_at', 'updated_at']


class NavigationMenuSerializer(serializers.ModelSerializer):
    location_display = serializers.CharField(source='get_location_display', read_only=True)
    children = serializers.SerializerMethodField()
    
    class Meta:
        model = NavigationMenu
        fields = [
            'id', 'title', 'url', 'location', 'location_display', 'parent',
            'icon', 'order', 'is_active', 'open_in_new_tab', 'requires_auth',
            'allowed_roles', 'children', 'created_at', 'updated_at'
        ]
        read_only_fields = ['created_at', 'updated_at']
    
    def get_children(self, obj):
        if obj.children.exists():
            return NavigationMenuSerializer(obj.children.filter(is_active=True), many=True).data
        return []
