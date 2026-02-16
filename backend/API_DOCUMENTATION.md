# HelloBIZ Backend - Dashboard & User Management System

A comprehensive Django REST Framework backend with role-based dashboard system supporting Super Admin, Admin, Support Staff, and User roles.

## 🚀 Features

### User Management System
- **4 User Roles**: Super Admin, Admin, Support Staff, and User
- **Unified Login**: Single login endpoint that automatically routes users to their role-specific dashboard
- **Custom User Model**: Extended Django user with role management
- **Token Authentication**: Secure token-based authentication

### Dashboard System
- **User Dashboard**: Business software categories with dynamic redirect links
- **Support Dashboard**: User activity monitoring and notifications
- **Admin Dashboard**: Full content management with statistics
- **Super Admin Dashboard**: Complete system control and user management

### Dynamic Content Management
- **Business Categories**: Restaurant Management, Super Shop, Pharmacy, etc.
- **Rotating Text Feature**: Admin-editable rotating text for hero section
- **Hero Settings**: Configurable hero section parameters
- **Activity Logging**: Track all user actions and system changes

### Security & Permissions
- **Role-Based Access Control (RBAC)**: Granular permission system
- **Token Authentication**: REST API token security
- **CORS Configuration**: Secure frontend integration
- **Activity Tracking**: IP address and user agent logging

## 📋 Requirements

```
asgiref==3.11.0
Django==6.0
django-cors-headers==4.9.0
djangorestframework==3.16.1
python-decouple==3.8
sqlparse==0.5.5
tzdata==2025.3
Pillow==10.0.0  # For image handling
```

## 🔧 Installation & Setup

### 1. Install Dependencies
```bash
cd backend
pip install -r requirements.txt
```

### 2. Run Migrations
```bash
python manage.py makemigrations
python manage.py migrate
```

### 3. Initialize Database with Sample Data
```bash
python manage.py init_db
```

This creates:
- **Super Admin**: `superadmin` / `admin123`
- **Admin**: `admin` / `admin123`
- **Support Staff**: `support` / `support123`
- **Regular User**: `user` / `user123`
- Sample business categories
- Sample rotating texts
- Hero settings

### 4. Run Development Server
```bash
python manage.py runserver
```

The API will be available at: `http://localhost:8000`

## 📚 API Endpoints

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register/
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepass123",
  "password_confirm": "securepass123",
  "first_name": "John",
  "last_name": "Doe",
  "company": "Example Corp",
  "phone": "+1234567890"
}
```

**Response:**
```json
{
  "user": {
    "id": 1,
    "username": "johndoe",
    "email": "john@example.com",
    "role": "USER",
    "role_display": "User"
  },
  "token": "9944b09199c62bcf9418ad846dd0e4bbdfc6ee4b",
  "message": "Registration successful"
}
```

#### Login (All User Types)
```http
POST /api/auth/login/
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "user": {
    "id": 2,
    "username": "admin",
    "email": "admin@hellobiz.com",
    "role": "ADMIN",
    "role_display": "Admin"
  },
  "token": "your-auth-token",
  "dashboard_route": "/dashboard/admin",
  "message": "Login successful"
}
```

#### Logout
```http
POST /api/auth/logout/
Authorization: Token your-auth-token
```

#### Get Current User
```http
GET /api/auth/me/
Authorization: Token your-auth-token
```

### Dashboard Endpoints

#### User Dashboard
```http
GET /api/dashboard/user/
Authorization: Token your-auth-token
```

**Response:**
```json
{
  "user": { /* user details */ },
  "categories": [
    {
      "id": 1,
      "name": "Restaurant Management",
      "slug": "restaurant-management",
      "description": "Complete restaurant management solution",
      "icon": "🍽️",
      "redirect_url": "https://restaurant.hellobiz.com/dashboard",
      "is_active": true,
      "order": 1
    }
  ],
  "stats": {
    "total_projects": 0,
    "active_subscriptions": 0,
    "storage_used_mb": 0,
    "api_calls_this_month": 0
  }
}
```

#### Support Dashboard
```http
GET /api/dashboard/support/
Authorization: Token support-staff-token
```

#### Admin Dashboard
```http
GET /api/dashboard/admin/
Authorization: Token admin-token
```

#### Super Admin Dashboard
```http
GET /api/dashboard/super-admin/
Authorization: Token super-admin-token
```

### Business Categories Management

#### List Categories
```http
GET /api/categories/
Authorization: Token your-auth-token
```

#### Create Category (Admin Only)
```http
POST /api/categories/
Authorization: Token admin-token
Content-Type: application/json

{
  "name": "New Business",
  "slug": "new-business",
  "description": "Description here",
  "icon": "🎯",
  "redirect_url": "https://example.com/dashboard",
  "is_active": true,
  "order": 10
}
```

#### Update Category (Admin Only)
```http
PUT /api/categories/{id}/
Authorization: Token admin-token
Content-Type: application/json

{
  "name": "Updated Name",
  "redirect_url": "https://new-url.com"
}
```

#### Delete Category (Admin Only)
```http
DELETE /api/categories/{id}/
Authorization: Token admin-token
```

### Rotating Text Management

#### List Rotating Texts
```http
GET /api/rotating-texts/
```

#### Create Rotating Text (Admin Only)
```http
POST /api/rotating-texts/
Authorization: Token admin-token
Content-Type: application/json

{
  "text": "innovative solutions",
  "order": 6,
  "is_active": true
}
```

#### Update Rotating Text (Admin Only)
```http
PUT /api/rotating-texts/{id}/
Authorization: Token admin-token
Content-Type: application/json

{
  "text": "updated text",
  "is_active": true
}
```

#### Delete Rotating Text (Admin Only)
```http
DELETE /api/rotating-texts/{id}/
Authorization: Token admin-token
```

### Hero Settings

#### Get Hero Settings
```http
GET /api/hero-settings/
```

**Response:**
```json
{
  "id": 1,
  "static_text_before": "The modern cloud platform for",
  "rotating_interval": 3000,
  "hero_pill_text": "Cloud on your terms",
  "rotating_texts": [
    {"id": 1, "text": "secure scaling", "order": 1, "is_active": true},
    {"id": 2, "text": "rapid deployment", "order": 2, "is_active": true}
  ]
}
```

#### Update Hero Settings (Admin Only)
```http
PUT /api/hero-settings/
Authorization: Token admin-token
Content-Type: application/json

{
  "static_text_before": "Your business platform for",
  "rotating_interval": 2500,
  "hero_pill_text": "Business on autopilot"
}
```

### User Management (Super Admin Only)

#### List All Users
```http
GET /api/users/
Authorization: Token super-admin-token
```

#### Change User Role
```http
POST /api/users/{id}/change_role/
Authorization: Token super-admin-token
Content-Type: application/json

{
  "role": "ADMIN"
}
```

Valid roles: `SUPER_ADMIN`, `ADMIN`, `SUPPORT_STAFF`, `USER`

## 🔐 User Roles & Permissions

### Super Admin
- Full system access
- Manage all users and their roles
- Edit all content and settings
- View all activities
- Access Django admin panel

### Admin
- Manage business categories
- Edit rotating texts
- Update hero settings
- View user activities
- Access Django admin panel (limited)

### Support Staff
- View user activities
- View notifications
- Read-only access to most data
- Cannot edit content

### User
- View business categories
- Access user dashboard
- View personal statistics
- Cannot edit any content

## 📊 Models

### User Model
```python
class User(AbstractUser):
    role = models.CharField(choices=UserRole.choices)
    phone = models.CharField(max_length=20)
    avatar = models.ImageField(upload_to='avatars/')
    company = models.CharField(max_length=255)
    is_verified = models.BooleanField(default=False)
```

### Business Category Model
```python
class BusinessCategory(models.Model):
    name = models.CharField(max_length=255)
    slug = models.SlugField(unique=True)
    description = models.TextField()
    icon = models.CharField(max_length=100)
    redirect_url = models.URLField()
    is_active = models.BooleanField(default=True)
    order = models.IntegerField(default=0)
```

### Rotating Text Model
```python
class RotatingText(models.Model):
    text = models.CharField(max_length=255)
    order = models.IntegerField(default=0)
    is_active = models.BooleanField(default=True)
```

## 🎨 Django Admin Interface

Access at: `http://localhost:8000/admin/`

### Available Admin Panels:
- **Users**: Manage all users and roles
- **Business Categories**: Edit categories with drag-drop ordering
- **Rotating Texts**: Manage hero section rotating texts
- **Hero Settings**: Configure hero section
- **Dashboard Stats**: View user statistics
- **Admin Notifications**: Create notifications for staff
- **User Activities**: Monitor all user actions

## 🔄 Workflow

1. **User Registers** → Creates account with USER role
2. **User Logs In** → Gets token + dashboard route
3. **Frontend Redirects** → Based on `dashboard_route` in response
4. **User Views Dashboard** → Role-specific content displayed
5. **Admin Edits Content** → Changes reflected immediately
6. **Activity Logged** → All actions tracked in database

## 📱 Frontend Integration

### Example: Login Component
```typescript
const login = async (username: string, password: string) => {
  const response = await fetch('http://localhost:8000/api/auth/login/', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password })
  });
  
  const data = await response.json();
  
  // Store token
  localStorage.setItem('token', data.token);
  
  // Redirect to role-specific dashboard
  router.push(data.dashboard_route);
};
```

### Example: Fetch Categories
```typescript
const fetchCategories = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:8000/api/categories/', {
    headers: { 'Authorization': `Token ${token}` }
  });
  
  return await response.json();
};
```

### Example: Update Rotating Text (Admin)
```typescript
const updateRotatingText = async (id: number, text: string) => {
  const token = localStorage.getItem('token');
  const response = await fetch(`http://localhost:8000/api/rotating-texts/${id}/`, {
    method: 'PUT',
    headers: {
      'Authorization': `Token ${token}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ text, is_active: true })
  });
  
  return await response.json();
};
```

## 🧪 Testing

### Test Login with Different Roles
```bash
# Super Admin
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"superadmin","password":"admin123"}'

# Admin
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Support Staff
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"support","password":"support123"}'

# User
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"user","password":"user123"}'
```

### Test Protected Endpoints
```bash
# Replace YOUR_TOKEN with actual token from login
curl -X GET http://localhost:8000/api/dashboard/user/ \
  -H "Authorization: Token YOUR_TOKEN"
```

## 🛠️ Customization

### Add New Business Category
1. Login as Admin or Super Admin
2. Navigate to Django admin: `/admin/dashboard/businesscategory/`
3. Click "Add Business Category"
4. Fill in details and save

### Edit Rotating Texts
1. Login as Admin or Super Admin
2. Navigate to: `/admin/dashboard/rotatingtext/`
3. Add/Edit/Delete texts
4. Changes appear immediately in frontend

### Change User Role
1. Login as Super Admin
2. Navigate to: `/admin/accounts/user/`
3. Edit user and change role field
4. User gets new permissions on next login

## 📝 Environment Variables (Optional)

Create `.env` file in backend directory:
```env
DEBUG=True
SECRET_KEY=your-secret-key-here
ALLOWED_HOSTS=localhost,127.0.0.1
DATABASE_URL=sqlite:///db.sqlite3
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://127.0.0.1:3000
```

## 🚀 Production Deployment

1. Set `DEBUG = False` in settings.py
2. Update `SECRET_KEY` with secure key
3. Configure proper database (PostgreSQL recommended)
4. Set up static file serving
5. Configure HTTPS
6. Update CORS_ALLOWED_ORIGINS
7. Run migrations: `python manage.py migrate`
8. Collect static files: `python manage.py collectstatic`
9. Create superuser: `python manage.py createsuperuser`

## 📄 License

This project is part of the HelloBIZ SaaS platform.

## 👥 Support

For issues and support, contact the development team.
