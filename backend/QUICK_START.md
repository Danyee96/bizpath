# Quick Start Guide - Nawa System User Management

## 🚀 Quick Setup Complete!

All user management features have been successfully implemented and are ready to use!

## ✅ What's Been Implemented

1. **Database**
   - ✅ Users table with all necessary fields
   - ✅ Roles and permissions tables
   - ✅ Migrations run successfully

2. **Backend API**
   - ✅ User CRUD operations
   - ✅ Authentication (Login/Logout)
   - ✅ Password management
   - ✅ Role-based access control

3. **Test User Created**
   ```
   Email: superadmin@nawa.com
   Password: password123
   Role: Super Admin
   ```

## 🧪 Test the API

### 1. Start the Backend Server (if not running)
```bash
cd /Users/imranjalali/Herd/latest\ porject/nawa-system/backend
php artisan serve
```

### 2. Test Login
```bash
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "superadmin@nawa.com",
    "password": "password123"
  }'
```

**Expected Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": 1,
      "first_name": "Super",
      "last_name": "Admin",
      "email": "superadmin@nawa.com",
      "roles": [...]
    },
    "token": "1|xxxxxxxxxxxxx",
    "token_type": "Bearer"
  }
}
```

### 3. Get All Users
```bash
# Replace {YOUR_TOKEN} with the token from login response
curl -X GET http://localhost:8000/api/users \
  -H "Authorization: Bearer {YOUR_TOKEN}"
```

### 4. Create a New User
```bash
curl -X POST http://localhost:8000/api/users \
  -H "Authorization: Bearer {YOUR_TOKEN}" \
  -H "Content-Type: application/json" \
  -d '{
    "first_name": "John",
    "last_name": "Doe",
    "email": "john@example.com",
    "phone": "0501234567",
    "password": "password123",
    "role": "Member",
    "status": "active"
  }'
```

## 📋 Available API Endpoints

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | /api/login | User login | ❌ |
| POST | /api/logout | User logout | ✅ |
| GET | /api/me | Get current user | ✅ |
| POST | /api/change-password | Change password | ✅ |
| GET | /api/users | List all users | ✅ |
| POST | /api/users | Create new user | ✅ |
| GET | /api/users/{id} | Get user details | ✅ |
| PUT | /api/users/{id} | Update user | ✅ |
| DELETE | /api/users/{id} | Delete user | ✅ |
| POST | /api/users/{id}/reset-password | Reset password | ✅ |
| GET | /api/users-managers | Get managers list | ✅ |
| GET | /api/users-all | Get all users (dropdown) | ✅ |

## 📦 Installed Packages

- **Laravel Sanctum** (^4.2) - API authentication
- **Spatie Laravel Permission** (^6.21) - Roles & permissions
- **Laravel Socialite** (^5.23) - OAuth integration

## 🎭 Available Roles

1. **Super Admin** - Full system access
2. **Admin** - User management, dashboard, reports
3. **Manager** - View users, dashboard, reports
4. **Member** - Dashboard access only

## 🔒 Permissions

- view users
- create users
- edit users
- delete users
- access dashboard
- view reports

## 📝 Response Format

All API responses follow this structure:

**Success Response:**
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {...}
}
```

**Error Response:**
```json
{
  "success": false,
  "message": "Error message",
  "errors": {...}
}
```

## 🛠️ Useful Commands

```bash
# View all routes
php artisan route:list

# Clear cache
php artisan cache:clear
php artisan config:clear
php artisan route:clear

# Run migrations
php artisan migrate

# Run specific seeder
php artisan db:seed --class=RoleAndPermissionSeeder

# Check database status
php artisan migrate:status
```

## 📚 Documentation

Full documentation: `USER_MANAGEMENT_DOCS.md`

## 🎯 Next Steps for Frontend Integration

1. Create login page
2. Create user management page
3. Implement API service layer
4. Add role-based navigation
5. Implement user CRUD operations

## 💡 Tips

- Always include `Authorization: Bearer {token}` header for protected routes
- Token is returned after successful login
- Use the `/api/me` endpoint to verify token validity
- Password minimum length: 8 characters
- Phone number supports Saudi format (05xxxxxxxx)

## 🐛 Troubleshooting

**Routes not found?**
```bash
php artisan route:clear
php artisan cache:clear
```

**Database errors?**
```bash
php artisan migrate:fresh
php artisan db:seed --class=RoleAndPermissionSeeder
```

**Token issues?**
```bash
php artisan config:clear
```

---

**Ready to start building! 🚀**
