# HelloBIZ Backend API

A comprehensive Django REST Framework backend with role-based dashboard system.

## 🚀 Quick Start

### 1. Create Virtual Environment
```bash
python -m venv venv
```

### 2. Activate Virtual Environment
- Windows: `venv\Scripts\activate`
- Unix/MacOS: `source venv/bin/activate`

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Setup Database
```bash
python manage.py makemigrations
python manage.py migrate
python manage.py init_db
```

### 5. Run Server
```bash
python manage.py runserver
```

## 🔑 Test Accounts

After running `init_db`, use these credentials:

- **Super Admin**: `superadmin` / `admin123`
- **Admin**: `admin` / `admin123`
- **Support Staff**: `support` / `support123`
- **User**: `user` / `user123`

## 📚 Documentation

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference.

## 🎯 Key Features

- 4 User Roles: Super Admin, Admin, Support Staff, User
- Unified Login with automatic dashboard routing
- Dynamic business categories (Restaurant, Super Shop, etc.)
- Admin-editable rotating text feature
- Activity tracking and logging
- Role-based permissions
- Token authentication

## 🔗 Main Endpoints

- `POST /api/auth/login/` - Login (all roles)
- `POST /api/auth/register/` - Register new user
- `GET /api/dashboard/user/` - User dashboard
- `GET /api/dashboard/admin/` - Admin dashboard
- `GET /api/categories/` - Business categories
- `GET /api/rotating-texts/` - Rotating texts

## 🎨 Admin Panel

Access: `http://localhost:8000/admin/`

Manage users, categories, rotating texts, and all system settings.

4. Run migrations:
```bash
python manage.py migrate
```

5. Create a superuser (optional):
```bash
python manage.py createsuperuser
```

6. Run the development server:
```bash
python manage.py runserver
```

The API will be available at `http://localhost:8000/`

## Tech Stack

- Django 6.0
- Django REST Framework
- Django CORS Headers
- Python Decouple
