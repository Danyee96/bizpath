<?php

namespace App\Models;

use Spatie\Permission\Models\Role as SpatieRole;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Role extends SpatieRole
{
    use HasFactory;

    protected $fillable = [
        'name',
        'guard_name',
        'description',
        'status',
        'icon',
        'icon_color',
        'icon_bg',
    ];

    protected $casts = [
        'created_at' => 'datetime',
        'updated_at' => 'datetime',
    ];

    protected $appends = [
        'formatted_created_at',
    ];

    /**
     * Get the number of users with this role
     */
    public function getUserCountAttribute()
    {
        return $this->users()->count();
    }

    /**
     * Get formatted creation date
     */
    public function getFormattedCreatedAtAttribute()
    {
        return $this->created_at?->format('Y-m-d');
    }

    /**
     * Scope for active roles
     */
    public function scopeActive($query)
    {
        return $query->where('status', 'Active');
    }

    /**
     * Get permissions formatted for frontend
     */
    public function getFormattedPermissionsAttribute()
    {
        return $this->permissions->map(function ($permission) {
            return [
                'name' => $permission->name,
                'allowed' => true,
            ];
        });
    }

    /**
     * Get role icon configuration
     */
    public function getIconConfigAttribute()
    {
        $defaultIcons = [
            'Super Admin' => [
                'icon' => 'pi pi-crown',
                'color' => 'text-yellow-600 dark:text-yellow-400',
                'bg' => 'bg-yellow-100 dark:bg-yellow-900/30',
            ],
            'Admin' => [
                'icon' => 'pi pi-shield',
                'color' => 'text-red-600 dark:text-red-400',
                'bg' => 'bg-red-100 dark:bg-red-900/30',
            ],
            'Manager' => [
                'icon' => 'pi pi-user',
                'color' => 'text-blue-600 dark:text-blue-400',
                'bg' => 'bg-blue-100 dark:bg-blue-900/30',
            ],
            'Member' => [
                'icon' => 'pi pi-users',
                'color' => 'text-green-600 dark:text-green-400',
                'bg' => 'bg-green-100 dark:bg-green-900/30',
            ],
        ];

        return $defaultIcons[$this->name] ?? [
            'icon' => $this->icon ?? 'pi pi-shield',
            'color' => $this->icon_color ?? 'text-gray-600 dark:text-gray-400',
            'bg' => $this->icon_bg ?? 'bg-gray-100 dark:bg-gray-900/30',
        ];
    }
}

