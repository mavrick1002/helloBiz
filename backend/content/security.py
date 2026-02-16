"""
Security utilities for input validation and sanitization
"""
import re
from django.utils.html import escape
from typing import Any, Dict


def sanitize_html(text: str) -> str:
    """Remove potentially dangerous HTML/JavaScript"""
    if not text:
        return text
    
    # Remove script tags and their content
    text = re.sub(r'<script[^>]*>.*?</script>', '', text, flags=re.DOTALL | re.IGNORECASE)
    
    # Remove event handlers
    text = re.sub(r'\s*on\w+\s*=\s*["\'][^"\']*["\']', '', text, flags=re.IGNORECASE)
    text = re.sub(r'\s*on\w+\s*=\s*\w+', '', text, flags=re.IGNORECASE)
    
    # Remove javascript: protocol
    text = re.sub(r'javascript:', '', text, flags=re.IGNORECASE)
    
    return escape(text)


def validate_color_code(color: str) -> bool:
    """Validate hex color code"""
    pattern = r'^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$'
    return bool(re.match(pattern, color))


def validate_url(url: str) -> bool:
    """Validate URL format"""
    if not url:
        return True  # Empty is okay
    
    # Basic URL validation
    pattern = r'^https?://[^\s/$.?#].[^\s]*$'
    return bool(re.match(pattern, url, re.IGNORECASE))


def validate_email(email: str) -> bool:
    """Validate email format"""
    if not email:
        return True
    
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return bool(re.match(pattern, email))


def sanitize_filename(filename: str) -> str:
    """Sanitize filename to prevent directory traversal"""
    # Remove directory separators
    filename = filename.replace('/', '').replace('\\', '')
    
    # Remove parent directory references
    filename = filename.replace('..', '')
    
    # Only allow alphanumeric, dots, underscores, and hyphens
    filename = re.sub(r'[^a-zA-Z0-9._-]', '_', filename)
    
    return filename


def validate_json_structure(data: Dict[str, Any], allowed_keys: set) -> bool:
    """Validate that JSON only contains allowed keys"""
    if not isinstance(data, dict):
        return False
    
    return set(data.keys()).issubset(allowed_keys)


def rate_limit_key(user_id: int, action: str) -> str:
    """Generate cache key for rate limiting"""
    return f"rate_limit:{user_id}:{action}"


class ContentValidator:
    """Validate content updates"""
    
    MAX_TITLE_LENGTH = 255
    MAX_DESCRIPTION_LENGTH = 1000
    MAX_CONTENT_LENGTH = 10000
    
    @staticmethod
    def validate_site_settings(data: Dict[str, Any]) -> tuple[bool, str]:
        """Validate site settings data"""
        if 'site_name' in data:
            if len(data['site_name']) > 100:
                return False, "Site name too long"
            data['site_name'] = sanitize_html(data['site_name'])
        
        if 'contact_email' in data:
            if not validate_email(data['contact_email']):
                return False, "Invalid email format"
        
        if 'logo_url' in data:
            if not validate_url(data['logo_url']):
                return False, "Invalid logo URL"
        
        return True, ""
    
    @staticmethod
    def validate_theme_settings(data: Dict[str, Any]) -> tuple[bool, str]:
        """Validate theme settings data"""
        color_fields = [
            'primary_color', 'secondary_color', 'accent_color',
            'success_color', 'warning_color', 'error_color',
            'text_primary', 'text_secondary', 'background_color',
            'surface_color', 'dark_background', 'dark_surface'
        ]
        
        for field in color_fields:
            if field in data:
                if not validate_color_code(data[field]):
                    return False, f"Invalid color code for {field}"
        
        return True, ""
    
    @staticmethod
    def validate_feature(data: Dict[str, Any]) -> tuple[bool, str]:
        """Validate feature data"""
        if 'title' in data:
            if len(data['title']) > ContentValidator.MAX_TITLE_LENGTH:
                return False, "Title too long"
            data['title'] = sanitize_html(data['title'])
        
        if 'description' in data:
            if len(data['description']) > ContentValidator.MAX_DESCRIPTION_LENGTH:
                return False, "Description too long"
            data['description'] = sanitize_html(data['description'])
        
        return True, ""
    
    @staticmethod
    def validate_media_upload(file_size: int, mime_type: str) -> tuple[bool, str]:
        """Validate media file upload"""
        MAX_FILE_SIZE = 10 * 1024 * 1024  # 10MB
        
        if file_size > MAX_FILE_SIZE:
            return False, "File too large (max 10MB)"
        
        ALLOWED_TYPES = [
            'image/jpeg', 'image/png', 'image/gif', 'image/webp',
            'application/pdf', 'video/mp4'
        ]
        
        if mime_type not in ALLOWED_TYPES:
            return False, "File type not allowed"
        
        return True, ""
