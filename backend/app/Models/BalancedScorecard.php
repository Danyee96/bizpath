<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BalancedScorecard extends Model
{
    protected $fillable = [
        'name',
        'level',
        'parent_id',
        'created_by',
        'status',
        'submitted_at',
        'submitted_by',
        'approved_at',
        'approved_by',
        'rejected_at',
        'rejected_by',
        'rejection_reason',
        'approval_comment',
    ];

    protected $casts = [
        'level' => 'integer',
        'submitted_at' => 'datetime',
        'approved_at' => 'datetime',
        'rejected_at' => 'datetime',
    ];

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function submitter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'submitted_by');
    }

    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by');
    }

    public function rejector(): BelongsTo
    {
        return $this->belongsTo(User::class, 'rejected_by');
    }

    /** Parent BSC unit (one level up). */
    public function parent(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_id');
    }

    /** Direct children. */
    public function children(): HasMany
    {
        return $this->hasMany(self::class, 'parent_id');
    }

    /** All descendants (recursive). */
    public function descendants(): HasMany
    {
        return $this->children()->with('descendants');
    }

    /** Objectives belonging to this BSC unit. */
    public function objectives(): HasMany
    {
        return $this->hasMany(BscObjective::class);
    }

    /** Type label derived from level (matches seeded hierarchy). */
    public function getTypeAttribute(): string
    {
        return match ((int) $this->level) {
            1 => 'Holding',
            2 => 'Subsidiary',
            3 => 'BU (business unit) / SU (sub unit)',
            default => 'Unit',
        };
    }
}
