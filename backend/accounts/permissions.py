from rest_framework import permissions


class IsSuperAdmin(permissions.BasePermission):
    """
    Permission check for Super Admin only
    """
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.is_super_admin()


class IsAdmin(permissions.BasePermission):
    """
    Permission check for Admin and Super Admin
    """
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.is_admin()


class IsSupportStaff(permissions.BasePermission):
    """
    Permission check for Support Staff, Admin, and Super Admin
    """
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.is_support_staff()


class CanEditContent(permissions.BasePermission):
    """
    Permission check for users who can edit dashboard content
    """
    def has_permission(self, request, view):
        return request.user and request.user.is_authenticated and request.user.can_edit_content()


class IsOwnerOrAdmin(permissions.BasePermission):
    """
    Object-level permission to only allow owners of an object or admins to edit it
    """
    def has_object_permission(self, request, view, obj):
        # Read permissions are allowed to any authenticated user
        if request.method in permissions.SAFE_METHODS:
            return True
        
        # Write permissions are only allowed to the owner or admins
        if hasattr(obj, 'user'):
            return obj.user == request.user or request.user.is_admin()
        
        return request.user.is_admin()
