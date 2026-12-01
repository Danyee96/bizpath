<?php

namespace App\Http\Controllers\Api;

use App\Models\BscKpi;
use App\Models\BscKpiAttachment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controller;
use Illuminate\Support\Facades\Storage;

class BscKpiAttachmentController extends Controller
{
    /** GET /bsc-kpis/{kpi}/attachments */
    public function index(BscKpi $bscKpi): JsonResponse
    {
        $this->authorize('view', $bscKpi);

        $attachments = $bscKpi->attachments()
            ->with('uploader:id,first_name,last_name,email')
            ->latest()
            ->get()
            ->map(fn ($a) => $this->resource($a));

        return response()->json(['attachments' => $attachments]);
    }

    /** POST /bsc-kpis/{kpi}/attachments  (multipart/form-data, field: file) */
    public function store(Request $request, BscKpi $bscKpi): JsonResponse
    {
        $user = $request->user();

        if (! $user->can('upload kpi attachments') && ! $user->can('edit scorecards') && ! $user->hasRole('Super Admin')) {
            return response()->json(['message' => 'Forbidden.'], 403);
        }

        $request->validate([
            'file' => ['required', 'file', 'max:20480', // 20 MB
                'mimes:pdf,doc,docx,xls,xlsx,ppt,pptx,png,jpg,jpeg,gif,webp,csv,txt,zip'],
        ]);

        $file        = $request->file('file');
        $storedName  = $file->hashName();
        $path        = $file->storeAs("kpi-attachments/{$bscKpi->id}", $storedName, 'public');

        $attachment = BscKpiAttachment::create([
            'bsc_kpi_id'    => $bscKpi->id,
            'uploaded_by'   => $user->id,
            'original_name' => $file->getClientOriginalName(),
            'stored_name'   => $storedName,
            'mime_type'     => $file->getMimeType(),
            'size'          => $file->getSize(),
            'disk'          => 'public',
            'path'          => $path,
        ]);

        $attachment->load('uploader:id,first_name,last_name,email');

        return response()->json([
            'message'    => 'Attachment uploaded.',
            'attachment' => $this->resource($attachment),
        ], 201);
    }

    /** DELETE /bsc-kpis/{kpi}/attachments/{attachment} */
    public function destroy(Request $request, BscKpi $bscKpi, BscKpiAttachment $attachment): JsonResponse
    {
        $user = $request->user();

        if ($attachment->bsc_kpi_id !== $bscKpi->id) {
            return response()->json(['message' => 'Not found.'], 404);
        }

        $canDelete = $user->can('edit scorecards')
            || $user->hasRole('Super Admin')
            || $attachment->uploaded_by === $user->id;

        if (! $canDelete) {
            return response()->json(['message' => 'Forbidden.'], 403);
        }

        Storage::disk($attachment->disk)->delete($attachment->path);
        $attachment->delete();

        return response()->json(['message' => 'Attachment deleted.']);
    }

    private function resource(BscKpiAttachment $a): array
    {
        return [
            'id'            => $a->id,
            'original_name' => $a->original_name,
            'mime_type'     => $a->mime_type,
            'size'          => $a->size,
            'url'           => $a->url,
            'created_at'    => $a->created_at?->toIso8601String(),
            'uploader'      => $a->uploader ? [
                'id'   => $a->uploader->id,
                'name' => trim("{$a->uploader->first_name} {$a->uploader->last_name}"),
            ] : null,
        ];
    }
}
