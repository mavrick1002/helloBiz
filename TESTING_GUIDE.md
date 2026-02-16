# HelloBIZ Testing Guide

## Overview
This guide will help you test the complete authentication and dashboard system with role-based access control.

## Servers Running
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8000

## Test User Credentials

### Super Admin
- **Username**: `superadmin`
- **Password**: `admin123`
- **Dashboard**: Manages all users, can change user roles, delete users, view all system stats

### Admin
- **Username**: `admin`
- **Password**: `admin123`
- **Dashboard**: Manages business categories and rotating texts with inline editing

### Support Staff
- **Username**: `support`
- **Password**: `support123`
- **Dashboard**: Views user activities and admin notifications (read-only)

### Regular User
- **Username**: `user`
- **Password**: `user123`
- **Dashboard**: Views business software categories and personal stats

## Testing Flow

### 1. Test User Registration
1. Navigate to http://localhost:3000/register
2. Fill in the registration form:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `testpass123`
   - Confirm Password: `testpass123`
   - First Name: `Test`
   - Last Name: `User`
   - Company: `Test Company` (optional)
   - Phone: `1234567890` (optional)
3. Click "Create Account"
4. Should be redirected to user dashboard automatically

### 2. Test Login System
1. Navigate to http://localhost:3000/login
2. Login with one of the test credentials above
3. System will automatically redirect to the appropriate dashboard based on user role:
   - Super Admin → `/dashboard/super-admin`
   - Admin → `/dashboard/admin`
   - Support Staff → `/dashboard/support`
   - User → `/dashboard/user`

### 3. Test User Dashboard
**Login as**: `user` / `user123`

**Features to Test**:
- View stats cards showing:
  - Total Projects
  - Active Subscriptions
  - Storage Used
  - API Calls This Month
- View business software categories grid
- Click on any category to be redirected (opens external link)
- Logout functionality

### 4. Test Admin Dashboard
**Login as**: `admin` / `admin123`

**Features to Test**:
- View system stats:
  - Total Users
  - Active Users
  - Total Categories
  - Rotating Texts Count
- **Edit Business Categories** (inline editing):
  1. Click "Edit" on any category
  2. Modify the name or redirect URL
  3. Click "Save" to persist changes
  4. Click "Cancel" to discard changes
- **Delete Business Categories**:
  1. Click "Delete" on any category
  2. Confirm the deletion
  3. Category should be removed from the list
- **Edit Rotating Texts** (inline editing):
  1. Click "Edit" on any rotating text
  2. Modify the text content
  3. Click "Save" to persist changes
  4. Click "Cancel" to discard changes
- **Delete Rotating Texts**:
  1. Click "Delete" on any rotating text
  2. Confirm the deletion
  3. Text should be removed from the list
- Logout functionality

### 5. Test Support Staff Dashboard
**Login as**: `support` / `support123`

**Features to Test**:
- View stats:
  - Total Activities
  - Unread Notifications
- **Recent User Activities**:
  - See list of all user actions (login, create, update, delete)
  - Each activity shows:
    - Username and email
    - Action type
    - Description
    - Timestamp
- **Admin Notifications**:
  - View all system notifications
  - Notifications are color-coded by type (info, warning, success, error)
  - Unread notifications have a blue dot indicator
- Logout functionality

### 6. Test Super Admin Dashboard
**Login as**: `superadmin` / `admin123`

**Features to Test**:
- View comprehensive stats:
  - Total Users
  - Active Users
  - Total Categories
  - Rotating Texts Count
- **User Management Table**:
  - See all users in the system
  - View user details (ID, username, email, name, role, status)
- **Change User Roles**:
  1. Click "Edit Role" for any user
  2. Select new role from dropdown (User, Support Staff, Admin, Super Admin)
  3. Click "Save" to apply the change
  4. Role badge updates immediately
- **Delete Users**:
  1. Click "Delete" on any user
  2. Confirm the deletion
  3. User is removed from the table
- Logout functionality

## Navigation Testing

### Homepage Navigation
1. Visit http://localhost:3000
2. Check navigation bar shows:
   - Features
   - Pricing
   - Contact
   - Theme Toggle (light/dark mode)
   - **Login** button
   - **Get Started** button

### After Login Navigation
1. Login with any user
2. Navigation should update to show:
   - User-specific dashboard link
   - Logout button

## API Testing

### Direct API Access
You can test the API directly using tools like Postman or curl:

**Login API**:
```bash
curl -X POST http://localhost:8000/api/auth/login/ \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

**Get Dashboard (requires token)**:
```bash
curl http://localhost:8000/api/dashboard/admin/ \
  -H "Authorization: Token YOUR_TOKEN_HERE"
```

### Available API Endpoints

#### Authentication
- `POST /api/auth/register/` - Register new user
- `POST /api/auth/login/` - Login user
- `POST /api/auth/logout/` - Logout user
- `GET /api/auth/me/` - Get current user

#### Dashboards
- `GET /api/dashboard/user/` - User dashboard data
- `GET /api/dashboard/support/` - Support staff dashboard data
- `GET /api/dashboard/admin/` - Admin dashboard data
- `GET /api/dashboard/super-admin/` - Super admin dashboard data

#### Business Categories (Admin+)
- `GET /api/categories/` - List all categories
- `POST /api/categories/` - Create new category
- `PUT /api/categories/:id/` - Update category
- `DELETE /api/categories/:id/` - Delete category

#### Rotating Texts (Admin+)
- `GET /api/rotating-texts/` - List all rotating texts
- `POST /api/rotating-texts/` - Create new rotating text
- `PUT /api/rotating-texts/:id/` - Update rotating text
- `DELETE /api/rotating-texts/:id/` - Delete rotating text

#### Users (Super Admin only)
- `GET /api/users/` - List all users
- `PATCH /api/users/:id/` - Update user role
- `DELETE /api/users/:id/` - Delete user

## Expected Behaviors

### Security & Access Control
1. **Unauthenticated users**:
   - Can access: Home, Login, Register pages
   - Cannot access: Any dashboard pages (redirects to login)

2. **Regular Users**:
   - Can access: User dashboard only
   - Cannot access: Admin dashboards, category editing, user management

3. **Support Staff**:
   - Can access: Support dashboard only
   - Cannot edit: Categories, rotating texts, users

4. **Admins**:
   - Can access: Admin dashboard
   - Can edit: Categories, rotating texts
   - Cannot access: User management

5. **Super Admins**:
   - Can access: All dashboards
   - Can edit: Everything including user roles
   - Can delete: Users from the system

### Data Persistence
- All edits made in dashboards persist in the database
- After logout and login again, changes should still be visible
- Database file: `backend/db.sqlite3`

### Error Handling
1. **Invalid Login**:
   - Shows error message below login form
   - Does not redirect

2. **Registration Errors**:
   - Shows field-specific errors
   - Password mismatch validation

3. **API Failures**:
   - Shows alert messages
   - Does not crash the application

## Design Features

### Light Mode
- Clean white background with gradient overlays
- Primary brand color: Red (#fc3231)
- Accent color: Blue (#2198b4)
- Glass morphism effect on cards

### Dark Mode
- Dark gradient backgrounds
- Neon green accent (#00ff88)
- Neon glow effects on buttons
- Glass morphism with dark backdrop

### Responsive Design
- Mobile-friendly navigation
- Responsive grid layouts
- Touch-friendly buttons and inputs
- Adaptive table layouts

## Troubleshooting

### Frontend Not Loading
```bash
cd frontend
npm install
npm run dev
```

### Backend Not Loading
```bash
cd backend
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python manage.py runserver
```

### Database Issues
```bash
cd backend
.\.venv\Scripts\Activate.ps1
python manage.py migrate
python manage.py init_db
```

### CORS Errors
- Check that backend is running on port 8000
- Verify `config/settings.py` has `CORS_ALLOWED_ORIGINS` set to `['http://localhost:3000']`

### Token Not Persisting
- Check browser localStorage (DevTools → Application → Local Storage)
- Should see `token` and `user` keys

## Sample Data

### Business Categories (Default)
1. Restaurant Management
2. Super Shop / Retail
3. Inventory Management
4. Accounting Software
5. CRM System
6. E-commerce Platform

### Rotating Texts (Default)
1. "Transform Your Business"
2. "Powerful Tools for Modern Teams"
3. "Scale Your Operations Effortlessly"
4. "All-in-One Business Solution"
5. "Trusted by 10,000+ Companies"

## Next Steps

After testing, you can:
1. Customize the business categories and redirect URLs
2. Add more rotating texts for the hero section
3. Create additional users with different roles
4. Integrate real dashboard redirect links
5. Add more features to each role's dashboard

## Support

For issues or questions:
- Check the API Documentation: `backend/API_DOCUMENTATION.md`
- Review Implementation Summary: `backend/IMPLEMENTATION_SUMMARY.md`
- Check Quick Reference: `backend/QUICK_REFERENCE.md`
