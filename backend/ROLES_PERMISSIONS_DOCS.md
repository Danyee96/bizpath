# Roles & Permissions Management System - Nawa System

## Overview
Complete roles and permissions management system with full CRUD operations, based on Spatie Laravel Permission package.

## ✅ Implemented Features

### 1. Database Structure

#### Roles Table (Extended)
| Column | Type | Description |
|--------|------|-------------|
| id | bigint | Primary key |
| name | string | Role name (unique) |
| guard_name | string | Guard name (web) |
| description | string | Role description |
| status | string | Role status (Active/Inactive) |
| icon | string | Icon class |
| icon_color | string | Icon color class |
| icon_bg | string | Icon background class |
| created_at | timestamp | Creation time |
| updated_at | timestamp | Update time |

#### Permissions Table (Extended)
| Column | Type | Description |
|--------|------|-------------|
| id | bigint | Primary key |
| name | string | Permission name (unique) |
| guard_name | string | Guard name (web) |
| description | string | Permission description |
| category | string | Permission category |
| created_at | timestamp | Creation time |
| updated_at | timestamp | Update time |

### 2. Role Model Features
- **File**: `app/Models/Role.php`
- Extends Spatie Permission Role model
- Custom attributes:
  - `formatted_created_at` - Formatted date
  - `user_count` - Number of users with role
  - `formatted_permissions` - Formatted permissions list
  - `icon_config` - Icon configuration
- Scopes:
  - `active()` - Get only active roles
- Icon configurations for default roles

### 3. Permission Model Features
- **File**: `app/Models/Permission.php`
- Extends Spatie Permission model
- Category management
- Scopes:
  - `byCategory()` - Filter by category
- Static method `getCategories()` for available categories

### 4. Role Controller API
- **File**: `app/Http/Controllers/Api/RoleController.php`

#### Endpoints:

**GET /api/roles**
- List all roles with filtering and sorting
- Query parameters:
  - `format=simple` - Returns simplified list for dropdowns
  - `status` - Filter by status
  - `search` - Search in name/description
  - `sort_field` - Field to sort by
  - `sort_direction` - Sort direction (asc/desc)
- Returns roles with user counts and permissions

**POST /api/roles**
- Create new role
- Required fields:
  - `name` - Unique role name
  - `description` - Role description
  - `permissions` - Array of permission IDs
- Optional:
  - `status` - Role status (default: Active)

**GET /api/roles/{id}**
- Get specific role details
- Returns role with all permissions and statistics

**PUT/PATCH /api/roles/{id}**
- Update existing role
- Can update name, description, permissions, and status
- Validates unique name

**DELETE /api/roles/{id}**
- Delete role
- Protections:
  - Cannot delete if users are assigned
  - Cannot delete system roles (Admin, Super Admin)

**GET /api/roles-permissions**
- Get all available permissions
- Returns:
  - All permissions list
  - Grouped by category
  - Available categories

**GET /api/roles-statistics**
- Get role statistics
- Returns:
  - Total roles count
  - Active users count
  - Total permissions count

### 5. Permissions System

#### Permission Categories:
1. **user_management** - User Management
2. **role_management** - Role Management
3. **dashboard** - Dashboard
4. **reporting** - Reporting
5. **settings** - Settings

#### Available Permissions:
| Permission | Description | Category |
|-----------|-------------|----------|
| view users | View user profiles and data | user_management |
| create users | Create new user accounts | user_management |
| edit users | Edit existing user accounts | user_management |
| delete users | Delete user accounts | user_management |
| view roles | View roles and permissions | role_management |
| create roles | Create new roles | role_management |
| edit roles | Edit existing roles | role_management |
| delete roles | Delete roles | role_management |
| access dashboard | Access main dashboard | dashboard |
| view reports | View system reports | reporting |
| export reports | Export reports and data | reporting |
| view settings | View system settings | settings |
| edit settings | Edit system settings | settings |

### 6. Default Roles (performance reporting matrix)

Display names in the UI may use slashes (e.g. **Manager / Approver**); Spatie role **names** in the database stay stable (e.g. `Manager Approver`) so existing assignments keep working. **Do not** create separate roles for each side of a slash unless their **permission sets** differ — one `roles.name` per matrix column. The single source of truth for display vs database names is `frontend/src/views/user-management/roleCatalog.js` (see `displayName`, `dbRoleName`, `matrixKey`).

| Business role | Scope |
|----------------|--------|
| **Super Admin** | All permissions |
| **OSM Manager** | Highest reporting authority: approvals, reopen periods, delegation |
| **OSM Analyst** | Workflow + scorecards/KPIs + dashboards (see seeder) |
| **System Administrator** | Org hierarchy, users, roles, integrations |
| **Performance Coordinator** | Entity scorecard; commentary; own entity |
| **Data Contributor** | Enter KPI actuals only (no commentary in seed) |
| **Manager Approver** | Approve KPI data; lock reporting periods |
| **Viewer Executive** | Dashboards, reports, exports — read-only |
| **Subsidiary User** | One subsidiary scorecard |
| **Holding Group User** | Consolidated view + drill-down |

Legacy references below to Admin / Manager / Member refer to older drafts and may not match the seeded roles.

### 6b. Legacy reference (may not match current seed)

#### Super Admin
- **Description**: Highest level administrator with unrestricted access
- **Permissions**: ALL permissions
- **Icon**: Crown (yellow)
- **Status**: Active
- **Protected**: Yes

#### Admin
- **Description**: Full system access with administrative privileges
- **Permissions**:
  - All user management
  - View, create, edit roles
  - Dashboard access
  - View and export reports
  - View settings
- **Icon**: Shield (red)
- **Status**: Active
- **Protected**: Yes

#### Manager
- **Description**: Manage team and view reports
- **Permissions**:
  - View users
  - View roles
  - Dashboard access
  - View reports
- **Icon**: User (blue)
- **Status**: Active

#### Member
- **Description**: Basic access to dashboard
- **Permissions**:
  - Dashboard access only
- **Icon**: Users (green)
- **Status**: Active

## API Usage Examples

### 1. Get All Roles
```bash
GET /api/roles
Authorization: Bearer {token}

Response:
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "Super Admin",
      "description": "Highest level administrator...",
      "status": "Active",
      "userCount": 1,
      "createdAt": "2026-01-06",
      "icon": "pi pi-crown",
      "iconColor": "text-yellow-600",
      "iconBg": "bg-yellow-100",
      "permissions": [...]
    }
  ],
  "message": "Roles retrieved successfully"
}
```

### 2. Get Roles for Dropdown
```bash
GET /api/roles?format=simple
Authorization: Bearer {token}

Response:
{
  "success": true,
  "data": [
    {"id": 1, "name": "Super Admin"},
    {"id": 2, "name": "Admin"},
    {"id": 3, "name": "Manager"},
    {"id": 4, "name": "Member"}
  ]
}
```

### 3. Create New Role
```bash
POST /api/roles
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Editor",
  "description": "Can edit content but not manage users",
  "permissions": [1, 2, 9],
  "status": "Active"
}
```

### 4. Update Role
```bash
PUT /api/roles/5
Authorization: Bearer {token}
Content-Type: application/json

{
  "name": "Senior Editor",
  "description": "Advanced editing privileges",
  "permissions": [1, 2, 3, 9, 10],
  "status": "Active"
}
```

### 5. Delete Role
```bash
DELETE /api/roles/5
Authorization: Bearer {token}
```

### 6. Get All Permissions
```bash
GET /api/roles-permissions
Authorization: Bearer {token}

Response:
{
  "success": true,
  "data": {
    "permissions": [...],
    "grouped": {
      "user_management": [...],
      "role_management": [...],
      ...
    },
    "categories": {
      "user_management": "User Management",
      ...
    }
  }
}
```

### 7. Get Statistics
```bash
GET /api/roles-statistics
Authorization: Bearer {token}

Response:
{
  "success": true,
  "data": {
    "total_roles": 4,
    "active_users": 1,
    "total_permissions": 13
  }
}
```

## Security Features

1. **Role Protection**
   - System roles (Admin, Super Admin) cannot be deleted
   - Roles with assigned users cannot be deleted

2. **Permission Validation**
   - All permissions must exist before assignment
   - Permissions are validated during role creation/update

3. **Unique Names**
   - Role names must be unique
   - Validation prevents duplicates

4. **Status Management**
   - Roles can be set as Active/Inactive
   - Inactive roles can be hidden from selection

## Frontend Integration Guide

### 1. Role Selection Dropdown
```javascript
// Get simplified roles list
const roles = await api.get('/roles?format=simple');

// Use in dropdown
<Select
  options={roles.data}
  optionLabel="name"
  optionValue="id"
/>
```

### 2. Permission Checkboxes
```javascript
// Get all permissions grouped
const {permissions, grouped, categories} = await api.get('/roles-permissions');

// Display by category
Object.entries(grouped).forEach(([category, perms]) => {
  // Render category header
  // Render permission checkboxes
});
```

### 3. Role Management Table
```javascript
// Get full roles list
const roles = await api.get('/roles');

// Display in DataTable with:
// - Name, Description, Status
// - User Count
// - Icon with styling
// - Edit/Delete actions
```

## Testing

### Test Creating a Role
```bash
curl -X POST http://localhost:8000/api/roles \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Viewer",
    "description": "Read-only access",
    "permissions": [1, 9],
    "status": "Active"
  }'
```

### Test Getting Permissions
```bash
curl -X GET http://localhost:8000/api/roles-permissions \
  -H "Authorization: Bearer {token}"
```

## Database Commands

```bash
# Refresh roles and permissions
php artisan db:seed --class=RoleAndPermissionSeeder

# Clear permission cache
php artisan permission:cache-reset

# Check migrations
php artisan migrate:status
```

## Next Steps

1. ✅ Role CRUD operations - Complete
2. ✅ Permission management - Complete
3. ✅ Role statistics - Complete
4. ⏳ Frontend role management pages
5. ⏳ Permission assignment UI
6. ⏳ Role-based navigation
7. ⏳ Audit logging for role changes

## Notes

- All API responses follow consistent format
- Role icons use PrimeVue icons (pi pi-*)
- Permission categories can be extended
- Role deletion is protected
- User count is loaded efficiently

---

**Roles & Permissions System Complete! 🎯**
