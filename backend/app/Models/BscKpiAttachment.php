<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BscKpiAttachment extends Model
{
    protected $fillable = [
        'bsc_kpi_id',
        'uploaded_by',
        'original_name',
        'stored_name',
        'mime_type',
        'size',
        'disk',
        'path',
    ];

    protected $appends = ['url'];

    public function kpi(): BelongsTo
    {
        return $this->belongsTo(BscKpi::class, 'bsc_kpi_id');
    }

    public function uploader(): BelongsTo
    {
        return $this->belongsTo(User::class, 'uploaded_by');
    }

    public function getUrlAttribute(): string
    {
        return url('storage/' . $this->path);
    }
}
