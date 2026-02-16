# HelloBIZ - Complete Setup Guide

## 📋 Overview

This guide will help you set up the complete HelloBIZ SaaS platform with:
- **Backend**: Django REST Framework with role-based dashboards
- **Frontend**: Next.js with TypeScript and TailwindCSS
- **User Roles**: Super Admin, Admin, Support Staff, and User
- **Features**: Dynamic business categories, rotating text, activity tracking

## 🔧 Backend Setup

### Step 1: Navigate to Backend
```bash
cd backend
```

### Step 2: Create Virtual Environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# Mac/Linux
python3 -m venv venv
source venv/bin/activate
```

### Step 3: Install Dependencies
```bash
pip install -r requirements.txt
```

### Step 4: Run Migrations
```bash
python manage.py makemigrations accounts
python manage.py makemigrations dashboard
python manage.py migrate
```

### Step 5: Initialize Database with Sample Data
```bash
python manage.py init_db
```

This command creates:
- ✅ 4 test users (Super Admin, Admin, Support Staff, User)
- ✅ 6 business categories (Restaurant, Super Shop, Pharmacy, Hotel, Clinic, Education)
- ✅ 5 rotating texts for hero section
- ✅ Hero settings configuration

### Step 6: Create Media Directory
```bash
mkdir media
mkdir media/avatars
```

### Step 7: Run Development Server
```bash
python manage.py runserver
```

Backend will run on: `http://localhost:8000`

## 🎨 Frontend Setup

### Step 1: Navigate to Frontend
```bash
cd frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Run Development Server
```bash
npm run dev
```

Frontend will run on: `http://localhost:3000`

## 🔑 Test Credentials

After running `init_db`, you can login with:

| Role | Username | Password | Dashboard Route |
|------|----------|----------|-----------------|
| Super Admin | `superadmin` | `admin123` | `/dashboard/super-admin` |
| Admin | `admin` | `admin123` | `/dashboard/admin` |
| Support Staff | `support` | `support123` | `/dashboard/support` |
| User | `user` | `user123` | `/dashboard/user` |

## 🧪 Testing the System

### Test 1: User Registration
```bash
curl -X POST http://localhost:8000/api/auth/register/ \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "testpass123",
    "password_confirm": "testpass123",
    "first_name": "Test",
    "last_name": "User"
  }'
```

### Test 2: Login as Different Roles

**Super Admin Login:**
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"superadmin","password":"admin123"}'
```

**Admin Login:**
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'
```

**User Login:**
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username":"user","password":"user123"}'
```

### Test 3: Get Business Categories
```bash
# Get token from login response first
curl -X GET http://localhost:8000/api/categories/ \
  -H "Authorization: Token YOUR_TOKEN_HERE"
```

### Test 4: Access User Dashboard
```bash
curl -X GET http://localhost:8000/api/dashboard/user/ \
  -H "Authorization: Token YOUR_TOKEN_HERE"
```

### Test 5: Get Rotating Texts (Public)
```bash
curl -X GET http://localhost:8000/api/rotating-texts/
```

## 🎯 Django Admin Panel

### Access Admin Panel
Navigate to: `http://localhost:8000/admin/`

Login with:
- Username: `superadmin`
- Password: `admin123`

### Available Admin Sections:

1. **Users** (`accounts > Users`)
   - Manage all users
   - Change user roles
   - View user details

2. **Business Categories** (`dashboard > Business Categories`)
   - Add/Edit/Delete categories
   - Set redirect URLs
   - Reorder categories
   - Toggle active status

3. **Rotating Texts** (`dashboard > Rotating Texts`)
   - Add/Edit/Delete rotating texts
   - Reorder texts
   - Toggle active status

4. **Hero Settings** (`dashboard > Hero Settings`)
   - Edit static text
   - Change rotation interval
   - Update pill text

5. **Dashboard Stats** (`dashboard > Dashboard Stats`)
   - View user statistics
   - Monitor usage

6. **User Activities** (`dashboard > User Activities`)
   - Track all user actions
   - View login history
   - Monitor admin changes

## 🔐 Permission Matrix

| Feature | User | Support Staff | Admin | Super Admin |
|---------|------|---------------|-------|-------------|
| View Categories | ✅ | ✅ | ✅ | ✅ |
| Create Categories | ❌ | ❌ | ✅ | ✅ |
| Edit Categories | ❌ | ❌ | ✅ | ✅ |
| Delete Categories | ❌ | ❌ | ✅ | ✅ |
| View Rotating Texts | ✅ | ✅ | ✅ | ✅ |
| Edit Rotating Texts | ❌ | ❌ | ✅ | ✅ |
| Edit Hero Settings | ❌ | ❌ | ✅ | ✅ |
| View User Activities | ❌ | ✅ | ✅ | ✅ |
| Manage Users | ❌ | ❌ | ❌ | ✅ |
| Change User Roles | ❌ | ❌ | ❌ | ✅ |
| Access Django Admin | ❌ | ❌ | ✅ | ✅ |

## 📁 Project Structure

```
backend/
├── config/                 # Django project settings
│   ├── settings.py        # Main settings
│   ├── urls.py            # Root URL configuration
│   └── wsgi.py
├── accounts/              # User authentication & management
│   ├── models.py          # Custom User model
│   ├── serializers.py     # DRF serializers
│   ├── views.py           # API views
│   ├── permissions.py     # Custom permissions
│   ├── admin.py           # Admin configuration
│   ├── urls.py            # App URLs
│   └── management/
│       └── commands/
│           └── init_db.py # Database initialization
├── dashboard/             # Dashboard models & features
│   ├── models.py          # Category, RotatingText, etc.
│   ├── admin.py           # Admin configuration
│   └── apps.py
├── media/                 # User uploads
├── db.sqlite3             # Database
├── manage.py
└── requirements.txt

frontend/
├── app/
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   └── globals.css
├── components/
│   ├── Hero.tsx           # Hero section with rotating text
│   ├── RotatingText.tsx   # Rotating text component
│   ├── Navbar.tsx
│   └── ...
├── lib/
│   └── siteConfig.ts      # Site configuration
└── package.json
```

## 🔄 Workflow

### 1. User Registration & Login
```
User Registers → Backend creates User with role=USER
User Logs In → Backend returns token + dashboard_route
Frontend stores token → Redirects to appropriate dashboard
```

### 2. Admin Content Management
```
Admin logs in → Access admin dashboard
Admin edits category → Changes saved to database
Admin edits rotating text → Updates hero section
All changes logged → Tracked in UserActivity model
```

### 3. Role-Based Access
```
Login request → Backend authenticates user
Backend checks role → Returns appropriate dashboard route
Frontend renders → Role-specific components/features
API calls → Backend validates permissions
```

## 🎨 Customization Guide

### Add New Business Category

**Method 1: Django Admin**
1. Go to `http://localhost:8000/admin/`
2. Navigate to `Dashboard > Business Categories`
3. Click "Add Business Category"
4. Fill in:
   - Name: "Gym Management"
   - Slug: "gym-management"
   - Description: "Fitness center management system"
   - Icon: "💪"
   - Redirect URL: "https://gym.hellobiz.com/dashboard"
   - Order: 7
   - Active: ✓
5. Save

**Method 2: API (Admin Token Required)**
```bash
curl -X POST http://localhost:8000/api/categories/ \
  -H "Authorization: Token ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Gym Management",
    "slug": "gym-management",
    "description": "Fitness center management system",
    "icon": "💪",
    "redirect_url": "https://gym.hellobiz.com/dashboard",
    "is_active": true,
    "order": 7
  }'
```

### Add New Rotating Text

**Django Admin:**
1. Go to `Dashboard > Rotating Texts`
2. Click "Add Rotating Text"
3. Enter text: "powerful automation"
4. Set order: 6
5. Check "Active"
6. Save

**API:**
```bash
curl -X POST http://localhost:8000/api/rotating-texts/ \
  -H "Authorization: Token ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "text": "powerful automation",
    "order": 6,
    "is_active": true
  }'
```

### Change User Role

**Super Admin Only:**
```bash
curl -X POST http://localhost:8000/api/users/{user_id}/change_role/ \
  -H "Authorization: Token SUPER_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"role": "ADMIN"}'
```

## 🚀 Production Deployment

### 1. Update Settings
```python
# config/settings.py
DEBUG = False
ALLOWED_HOSTS = ['yourdomain.com', 'www.yourdomain.com']
SECRET_KEY = 'your-production-secret-key'

# Use PostgreSQL
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': 'hellobiz_db',
        'USER': 'your_user',
        'PASSWORD': 'your_password',
        'HOST': 'localhost',
        'PORT': '5432',
    }
}
```

### 2. Collect Static Files
```bash
python manage.py collectstatic
```

### 3. Update CORS
```python
CORS_ALLOWED_ORIGINS = [
    "https://yourdomain.com",
    "https://www.yourdomain.com",
]
```

### 4. Use Environment Variables
```bash
# Install python-decouple
pip install python-decouple

# Create .env file
DEBUG=False
SECRET_KEY=your-secret-key
DATABASE_URL=postgresql://user:password@localhost/dbname
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com
```

## 📝 Common Issues & Solutions

### Issue 1: Migration Errors
```bash
# Delete migrations and recreate
rm -rf accounts/migrations/
rm -rf dashboard/migrations/
python manage.py makemigrations accounts
python manage.py makemigrations dashboard
python manage.py migrate
```

### Issue 2: CORS Errors
- Check `CORS_ALLOWED_ORIGINS` in settings.py
- Ensure frontend URL is included
- Verify `corsheaders` is in INSTALLED_APPS

### Issue 3: Token Authentication Not Working
- Check `Authorization` header format: `Token YOUR_TOKEN`
- Verify `rest_framework.authtoken` is in INSTALLED_APPS
- Run: `python manage.py migrate` to create token table

### Issue 4: Admin Panel Access Denied
- Ensure user has `is_staff=True`
- Super Admin: Use `superadmin` / `admin123`
- Or create new: `python manage.py createsuperuser`

## 📞 Support

For issues, questions, or contributions:
- Check [API_DOCUMENTATION.md](./backend/API_DOCUMENTATION.md)
- Review code comments
- Contact development team

## ✅ Verification Checklist

- [ ] Backend running on port 8000
- [ ] Frontend running on port 3000
- [ ] Database migrations applied
- [ ] Sample data loaded (init_db)
- [ ] Can login with test accounts
- [ ] Admin panel accessible
- [ ] API endpoints responding
- [ ] CORS configured correctly
- [ ] Categories visible in user dashboard
- [ ] Rotating text working in frontend
- [ ] Role-based permissions working

## 🎉 Success!

Your HelloBIZ platform is now ready! You have:
- ✅ Complete role-based authentication system
- ✅ 4 different user types with permissions
- ✅ Dynamic business categories
- ✅ Admin-editable rotating text
- ✅ Comprehensive activity tracking
- ✅ Beautiful Django admin interface
- ✅ RESTful API with token authentication
- ✅ Frontend-ready endpoints

Start building your SaaS platform! 🚀
