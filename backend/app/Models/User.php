<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, HasApiTokens, HasRoles;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'first_name',
        'last_name',
        'username',
        'email',
        'phone',
        'phone_country_code',
        'phone_formatted',
        'password',
        'status',
        'password_reset_required',
        'last_active_at',
        'avatar',
        'google_id',
        'microsoft_id',
        'balanced_scorecard_unit_id',
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * The accessors to append to the model's array form.
     *
     * @var array
     */
    protected $appends = [
        'name',
        'full_name',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'last_active_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    /**
     * Get the user's full name.
     */
    public function getFullNameAttribute(): string
    {
        return trim($this->first_name . ' ' . $this->last_name);
    }

    /**
     * Get the user's name (alias for full_name).
     */
    public function getNameAttribute(): string
    {
        return $this->getFullNameAttribute();
    }

    /**
     * Generate a unique username based on first and last name.
     */
    public static function generateUsername(string $firstName, string $lastName): string
    {
        $baseUsername = strtolower($firstName . '.' . $lastName);
        $baseUsername = preg_replace('/[^a-z0-9.]/', '', $baseUsername);

        $username = $baseUsername;
        $counter = 1;

        while (static::where('username', $username)->exists()) {
            $username = $baseUsername . $counter;
            $counter++;
        }

        return $username;
    }

    /**
     * Format phone number to different formats.
     */
    public function formatPhoneNumber(string $phone, string $countryCode = '+966'): array
    {
        // Remove all non-digit characters
        $cleanPhone = preg_replace('/[^0-9]/', '', $phone);

        // Handle different input formats
        if (substr($cleanPhone, 0, 4) === '9665') {
            // +9665XXXXXXXX format
            $cleanPhone = substr($cleanPhone, 4);
        } elseif (substr($cleanPhone, 0, 3) === '966') {
            // 966XXXXXXXXX format
            $cleanPhone = substr($cleanPhone, 3);
        } elseif (substr($cleanPhone, 0, 2) === '05') {
            // 05XXXXXXXX format
            $cleanPhone = substr($cleanPhone, 2);
        } elseif (substr($cleanPhone, 0, 1) === '5' && strlen($cleanPhone) === 9) {
            // 5XXXXXXXX format - Saudi mobile number
        } else {
            // For non-Saudi format or international numbers, keep as is
            return [
                'original' => $phone,
                'clean' => $cleanPhone,
                'formatted' => '+' . $cleanPhone,
                'local' => $cleanPhone,
                'country_code' => ''
            ];
        }

        return [
            'original' => $phone,
            'clean' => $cleanPhone,
            'formatted' => $countryCode . '5' . $cleanPhone,
            'local' => '05' . $cleanPhone,
            'country_code' => $countryCode
        ];
    }

    /**
     * Set the phone attribute and auto-format it.
     */
    public function setPhoneAttribute($value)
    {
        if ($value) {
            $formatted = $this->formatPhoneNumber($value);
            $this->attributes['phone'] = $formatted['clean'];
            $this->attributes['phone_formatted'] = $formatted['formatted'];
            $this->attributes['phone_country_code'] = $formatted['country_code'];
        }
    }

    /**
     * Check if user is active.
     */
    public function isActive(): bool
    {
        return $this->status === 'active';
    }

    /**
     * Update last active timestamp.
     */
    public function updateLastActive(): void
    {
        $this->update(['last_active_at' => now()]);
    }

    /** Primary BSC unit for row-level data scope (non-privileged roles). */
    public function balancedScorecardUnit(): BelongsTo
    {
        return $this->belongsTo(BalancedScorecard::class, 'balanced_scorecard_unit_id');
    }

    /**
     * Permissions from roles plus direct assignments (for SPA auth checks).
     * Note: Spatie's loaded `permissions` relation is direct-only; the UI needs merged permissions.
     *
     * @return array<int, array{id:int,name:string,guard_name:string}>
     */
    public function permissionsForFrontend(): array
    {
        return $this->getAllPermissions()
            ->unique('id')
            ->values()
            ->map(fn ($permission) => [
                'id' => $permission->id,
                'name' => $permission->name,
                'guard_name' => $permission->guard_name,
            ])
            ->all();
    }

    /**
     * User array suitable for login / `me` responses with effective permissions.
     *
     * @return array<string, mixed>
     */
    public function toArrayWithEffectivePermissions(): array
    {
        $this->loadMissing(['roles']);

        $data = $this->toArray();
        $data['permissions'] = $this->permissionsForFrontend();

        return $data;
    }
}

