<?php

namespace App\Models;

use Spatie\Permission\Models\Permission as SpatiePermission;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Permission extends SpatiePermission
{
    use HasFactory;

    protected $fillable = [
        'name',
        'guard_name',
        'description',
        'category',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    /**
     * Scope for permissions by category
     */
    public function scopeByCategory($query, $category)
    {
        return $query->where('category', $category);
    }

    /**
     * Get all permission categories
     */
    public static function getCategories()
    {
        return [
            'user_management' => 'User Management',
            'role_management' => 'Role Management',
            'dashboard' => 'Dashboard',
            'reporting' => 'Reporting',
            'settings' => 'Settings',
        ];
    }
}

