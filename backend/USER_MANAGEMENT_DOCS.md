# User Management System - Nawa System

## Overview
Complete user management system implementation based on project-management-saip structure.

## ✅ Completed Implementation

### 1. Database Migrations
- **File**: `database/migrations/2026_01_06_093306_modify_users_table.php`
- **Changes**:
  - Replaced `name` field with `first_name` and `last_name`
  - Added `username` (unique)
  - Added phone fields: `phone`, `phone_country_code`, `phone_formatted`
  - Added `status` enum ('active', 'inactive', 'pending')
  - Added `password_reset_required` boolean
  - Added `last_active_at` timestamp
  - Added `avatar` for profile pictures
  - Added `google_id` and `microsoft_id` for OAuth
  
### 2. User Model
- **File**: `app/Models/User.php`
- **Features**:
  - Added `HasApiTokens` and `HasRoles` traits
  - Updated fillable fields
  - Added `full_name` and `name` accessors
  - Implemented phone number formatting (Saudi format support)
  - Added helper methods: `generateUsername()`, `isActive()`, `updateLastActive()`
  - Integrated Spatie Permission package

### 3. UserController (API)
- **File**: `app/Http/Controllers/Api/UserController.php`
- **Endpoints**:
  - `GET /api/users` - List all users with search, filter, and statistics
  - `POST /api/users` - Create new user with automatic username generation
  - `GET /api/users/{id}` - Get specific user
  - `PUT/PATCH /api/users/{id}` - Update user
  - `DELETE /api/users/{id}` - Delete user (with protection)
  - `POST /api/users/{id}/reset-password` - Reset user password
  - `GET /api/users-managers` - Get managers for dropdowns
  - `GET /api/users-all` - Get all users for dropdowns
  - `GET /api/get-users/{id}` - Alternative endpoint for user details

### 4. Authentication System
- **File**: `app/Http/Controllers/Api/AuthController.php`
- **Endpoints**:
  - `POST /api/login` - User login (returns JWT token)
  - `POST /api/logout` - User logout
  - `GET /api/me` - Get authenticated user
  - `POST /api/change-password` - Change user password

### 5. Routes Configuration
- **File**: `routes/api.php`
- All routes protected with `auth:sanctum` middleware
- Public route: `/api/login`
- Protected routes under middleware group

### 6. Roles & Permissions
- **Packages Installed**:
  - Laravel Sanctum (^4.2)
  - Laravel Socialite (^5.23)
  - Spatie Laravel Permission (^6.21)

- **Seeder**: `database/seeders/RoleAndPermissionSeeder.php`
- **Roles Created**:
  - Super Admin (all permissions)
  - Admin (user management, dashboard, reports)
  - Manager (view users, dashboard, reports)
  - Member (dashboard only)

- **Permissions**:
  - view users
  - create users
  - edit users
  - delete users
  - access dashboard
  - view reports

### 7. Default Super Admin User
```
Email: superadmin@nawa.com
Password: password123
```

## API Usage Examples

### Login
```bash
POST /api/login
Content-Type: application/json

{
  "email": "superadmin@nawa.com",
  "password": "password123"
}

Response:
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {...},
    "token": "1|xxxxx",
    "token_type": "Bearer"
  }
}
```

### Get Users
```bash
GET /api/users
Authorization: Bearer {token}

Query Parameters:
- search: string
- role: string
- status: string
- per_page: number
```

### Create User
```bash
POST /api/users
Authorization: Bearer {token}
Content-Type: application/json

{
  "first_name": "John",
  "last_name": "Doe",
  "email": "john@example.com",
  "phone": "0501234567",
  "password": "password123",
  "role": "Member",
  "status": "active"
}
```

## Database Schema

### Users Table
| Column | Type | Description |
|--------|------|-------------|
| id | bigint | Primary key |
| first_name | string | User's first name |
| last_name | string | User's last name |
| username | string (unique) | Username for login |
| email | string (unique) | Email address |
| phone | string | Phone number (cleaned) |
| phone_country_code | string | Country code |
| phone_formatted | string | Formatted phone |
| password | string | Hashed password |
| status | enum | active/inactive/pending |
| password_reset_required | boolean | Force password change |
| last_active_at | timestamp | Last activity |
| avatar | string | Profile picture path |
| google_id | string | Google OAuth ID |
| microsoft_id | string | Microsoft OAuth ID |
| email_verified_at | timestamp | Email verification |
| remember_token | string | Remember me token |
| created_at | timestamp | Creation time |
| updated_at | timestamp | Update time |

## Security Features
1. Password hashing with bcrypt
2. Token-based authentication (Sanctum)
3. Role-based access control (RBAC)
4. Prevention of self-deletion
5. Account status validation
6. Password reset functionality
7. Last active tracking

## Next Steps
1. Implement frontend user management pages
2. Add email verification
3. Integrate OAuth providers (Google, Microsoft)
4. Add user avatar upload functionality
5. Implement activity logging
6. Add password complexity validation
7. Create user import/export features

## Testing
To test the API, you can use:
- Postman
- Insomnia
- Thunder Client (VS Code extension)
- cURL

Example test:
```bash
# Login
curl -X POST http://localhost:8000/api/login \
  -H "Content-Type: application/json" \
  -d '{"email":"superadmin@nawa.com","password":"password123"}'

# Get users (replace {token} with actual token)
curl -X GET http://localhost:8000/api/users \
  -H "Authorization: Bearer {token}"
```

## Notes
- All API responses follow a consistent format with `success`, `message`, and `data` fields
- Validation errors return 422 status code
- Authentication errors return 401 status code
- Authorization errors return 403 status code
- Server errors return 500 status code
