<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BscObjective extends Model
{
    protected $fillable = [
        'balanced_scorecard_id',
        'parent_objective_id',
        'name',
        'description',
        'perspective',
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

    public function balancedScorecard(): BelongsTo
    {
        return $this->belongsTo(BalancedScorecard::class);
    }

    /** Parent objective on the immediate parent scorecard unit (Level 2 → Level 1, Level 3 → Level 2). */
    public function parentObjective(): BelongsTo
    {
        return $this->belongsTo(self::class, 'parent_objective_id');
    }

    /** Objectives on child units that cascade from this one. */
    public function cascadedObjectives(): HasMany
    {
        return $this->hasMany(self::class, 'parent_objective_id');
    }

    public function kpis(): HasMany
    {
        return $this->hasMany(BscKpi::class);
    }
}
