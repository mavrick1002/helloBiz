# 🚀 HelloBIZ Backend - Quick Reference

## 📦 Installation
```bash
cd backend
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py init_db
python manage.py runserver
```

## 🔑 Test Accounts
| Role | Username | Password |
|------|----------|----------|
| Super Admin | `superadmin` | `admin123` |
| Admin | `admin` | `admin123` |
| Support Staff | `support` | `support123` |
| User | `user` | `user123` |

## 🔗 API Endpoints

### Authentication
```bash
# Register
POST /api/auth/register/
Body: {"username": "...", "email": "...", "password": "...", "password_confirm": "..."}

# Login (All Roles - Auto-Routes)
POST /api/auth/login/
Body: {"username": "...", "password": "..."}
Response: {"token": "...", "dashboard_route": "/dashboard/..."}

# Logout
POST /api/auth/logout/
Header: Authorization: Token <token>

# Current User
GET /api/auth/me/
Header: Authorization: Token <token>
```

### Dashboards
```bash
# User Dashboard
GET /api/dashboard/user/
Header: Authorization: Token <user-token>

# Support Dashboard
GET /api/dashboard/support/
Header: Authorization: Token <support-token>

# Admin Dashboard
GET /api/dashboard/admin/
Header: Authorization: Token <admin-token>

# Super Admin Dashboard
GET /api/dashboard/super-admin/
Header: Authorization: Token <superadmin-token>
```

### Business Categories
```bash
# List Categories
GET /api/categories/
Header: Authorization: Token <token>

# Create Category (Admin Only)
POST /api/categories/
Header: Authorization: Token <admin-token>
Body: {
  "name": "Restaurant Management",
  "slug": "restaurant-management",
  "description": "...",
  "icon": "🍽️",
  "redirect_url": "https://...",
  "is_active": true,
  "order": 1
}

# Update Category (Admin Only)
PUT /api/categories/<id>/
Header: Authorization: Token <admin-token>

# Delete Category (Admin Only)
DELETE /api/categories/<id>/
Header: Authorization: Token <admin-token>
```

### Rotating Texts
```bash
# List Rotating Texts (Public)
GET /api/rotating-texts/

# Create Rotating Text (Admin Only)
POST /api/rotating-texts/
Header: Authorization: Token <admin-token>
Body: {"text": "secure scaling", "order": 1, "is_active": true}

# Update Rotating Text (Admin Only)
PUT /api/rotating-texts/<id>/
Header: Authorization: Token <admin-token>

# Delete Rotating Text (Admin Only)
DELETE /api/rotating-texts/<id>/
Header: Authorization: Token <admin-token>
```

### Hero Settings
```bash
# Get Hero Settings (Public)
GET /api/hero-settings/

# Update Hero Settings (Admin Only)
PUT /api/hero-settings/
Header: Authorization: Token <admin-token>
Body: {
  "static_text_before": "The modern cloud platform for",
  "rotating_interval": 3000,
  "hero_pill_text": "Cloud on your terms"
}
```

### User Management (Super Admin Only)
```bash
# List All Users
GET /api/users/
Header: Authorization: Token <superadmin-token>

# Change User Role
POST /api/users/<id>/change_role/
Header: Authorization: Token <superadmin-token>
Body: {"role": "ADMIN"}
```

## 🔐 User Roles

### Super Admin
- Full system access
- Manage all users & roles
- Edit all content
- View all activities
- Access Django admin

### Admin
- Manage categories
- Edit rotating texts
- Update hero settings
- View activities
- Access Django admin (limited)

### Support Staff
- View activities
- View notifications
- Read-only access

### User
- View categories
- Access user dashboard
- View personal stats

## 🎨 Django Admin
**URL**: `http://localhost:8000/admin/`
**Login**: `superadmin` / `admin123`

**Sections**:
- Users (accounts > Users)
- Business Categories (dashboard > Business Categories)
- Rotating Texts (dashboard > Rotating Texts)
- Hero Settings (dashboard > Hero Settings)
- Dashboard Stats (dashboard > Dashboard Stats)
- User Activities (dashboard > User Activities)

## 📊 Models

### User Model
```python
role: SUPER_ADMIN | ADMIN | SUPPORT_STAFF | USER
phone: CharField
avatar: ImageField
company: CharField
is_verified: BooleanField
```

### BusinessCategory Model
```python
name: CharField
slug: SlugField
description: TextField
icon: CharField
redirect_url: URLField
is_active: BooleanField
order: IntegerField
```

### RotatingText Model
```python
text: CharField
order: IntegerField
is_active: BooleanField
```

## 🧪 Quick Tests

### Test Login
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

### Test Categories
```bash
curl -X GET http://localhost:8000/api/categories/ \
  -H "Authorization: Token YOUR_TOKEN"
```

### Test Rotating Texts
```bash
curl -X GET http://localhost:8000/api/rotating-texts/
```

## 🛠️ Common Commands

```bash
# Make migrations
python manage.py makemigrations

# Apply migrations
python manage.py migrate

# Create superuser
python manage.py createsuperuser

# Initialize sample data
python manage.py init_db

# Run server
python manage.py runserver

# Run on different port
python manage.py runserver 8080

# Create app
python manage.py startapp myapp

# Shell
python manage.py shell
```

## 📁 File Structure
```
backend/
├── accounts/          # User auth & management
│   ├── models.py      # Custom User model
│   ├── views.py       # API views
│   ├── serializers.py # DRF serializers
│   ├── permissions.py # Custom permissions
│   └── admin.py       # Admin config
├── dashboard/         # Dashboard features
│   ├── models.py      # Category, RotatingText, etc.
│   └── admin.py       # Admin config
├── config/            # Project settings
│   ├── settings.py    # Main settings
│   └── urls.py        # Root URLs
└── manage.py
```

## 🐛 Troubleshooting

**CORS Error**: Add frontend URL to `CORS_ALLOWED_ORIGINS` in settings.py

**Token Not Working**: Check header format: `Authorization: Token <token>`

**Admin Access Denied**: Ensure `is_staff=True` or use superadmin account

**Migration Error**: Delete db.sqlite3 and run migrations again

## 📚 Documentation
- Full API Docs: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md)
- Setup Guide: [SETUP_GUIDE.md](../SETUP_GUIDE.md)
- Main README: [README.md](./README.md)
