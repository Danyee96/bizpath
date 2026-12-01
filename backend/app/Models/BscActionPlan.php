<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BscActionPlan extends Model
{
    protected $fillable = [
        'bsc_kpi_id',
        'action_id',
        'commentary_id',
        'description',
        'owner',
        'assign_date',
        'due_date',
        'priority',
        'created_by',
        'approval_status',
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
        'assign_date'  => 'date',
        'due_date'     => 'date',
        'submitted_at' => 'datetime',
        'approved_at'  => 'datetime',
        'rejected_at'  => 'datetime',
    ];

    // ── Relationships ──────────────────────────────────────────────────────────

    public function kpi(): BelongsTo
    {
        return $this->belongsTo(BscKpi::class, 'bsc_kpi_id');
    }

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

    // ── Auto-increment helpers ─────────────────────────────────────────────────

    /**
     * Generate the next ACT-NNN identifier (scoped to all plans globally).
     */
    public static function nextActionId(): string
    {
        $max = static::max('id') ?? 0;
        return 'ACT-' . str_pad($max + 1, 3, '0', STR_PAD_LEFT);
    }

    /**
     * Generate the next COM-NNN commentary identifier.
     */
    public static function nextCommentaryId(): string
    {
        $max = static::max('id') ?? 0;
        return 'COM-' . str_pad($max + 1, 3, '0', STR_PAD_LEFT);
    }
}
