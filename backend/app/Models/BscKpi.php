<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BscKpi extends Model
{
    protected $fillable = [
        'bsc_objective_id',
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
        'measurements_status',
        'measurements_submitted_at',
        'measurements_submitted_by',
        'measurements_approved_at',
        'measurements_approved_by',
        'measurements_rejected_at',
        'measurements_rejected_by',
        'measurements_rejection_reason',
        'measurements_approval_comment',
        'name',
        'description',
        'kpi_type',
        'measurement_frequency',
        'unit_of_measurement',
        'weight',
        'baseline',
        'final_target',
        'period_targets',
        'quarter_scores',
    ];

    protected $casts = [
        'weight'        => 'float',
        'baseline'      => 'float',
        'final_target'  => 'float',
        'period_targets' => 'array',
        'quarter_scores' => 'array',
        'submitted_at' => 'datetime',
        'approved_at' => 'datetime',
        'rejected_at' => 'datetime',
        'measurements_submitted_at' => 'datetime',
        'measurements_approved_at' => 'datetime',
        'measurements_rejected_at' => 'datetime',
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

    public function measurementsSubmitter(): BelongsTo
    {
        return $this->belongsTo(User::class, 'measurements_submitted_by');
    }

    public function measurementsApprover(): BelongsTo
    {
        return $this->belongsTo(User::class, 'measurements_approved_by');
    }

    public function measurementsRejector(): BelongsTo
    {
        return $this->belongsTo(User::class, 'measurements_rejected_by');
    }

    public function objective(): BelongsTo
    {
        return $this->belongsTo(BscObjective::class, 'bsc_objective_id');
    }

    public function attachments(): \Illuminate\Database\Eloquent\Relations\HasMany
    {
        return $this->hasMany(BscKpiAttachment::class, 'bsc_kpi_id')->latest();
    }
}
