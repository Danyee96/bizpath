<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreInquiryRequest;
use App\Mail\InquiryReceived;
use App\Mail\NewInquiry;
use App\Models\Inquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

use function Illuminate\Support\defer;
use Throwable;

class InquiryController extends Controller
{
    /** Submissions faster than this are treated as automated. */
    private const MIN_FILL_MS = 2000;

    /**
     * Store a consultation request from the public website and notify the BizPath team.
     */
    public function store(StoreInquiryRequest $request): JsonResponse
    {
        $data = $request->validated();

        // Likely bot: answer like a success so the bot learns nothing, but store and send nothing.
        $elapsed = $data['elapsed_ms'] ?? null;
        if (filled($data['website'] ?? null) || ($elapsed !== null && $elapsed < self::MIN_FILL_MS)) {
            return response()->json(['success' => true, 'reference' => Inquiry::makeReference()], 201);
        }

        $inquiry = Inquiry::create([
            'reference' => Inquiry::makeReference(),
            'name' => $data['name'],
            'email' => $data['email'],
            'phone' => $data['phone'],
            'company' => $data['company'] ?? null,
            'country' => $data['country'],
            'services' => array_values($data['services'] ?? []),
            'jurisdictions' => array_values($data['jurisdictions'] ?? []),
            'timeline' => $data['timeline'] ?? null,
            'contact_method' => $data['contact_method'] ?? 'email',
            'message' => $data['message'] ?? null,
            'locale' => $data['locale'] ?? 'en',
            'source_page' => $data['page'] ?? null,
            'ip_address' => $request->ip(),
            'user_agent' => Str::limit((string) $request->userAgent(), 250, ''),
            'consented_at' => now(),
        ]);

        // Emails go out once the visitor has their response (no queue worker needed on shared hosting).
        // The inquiry is already saved, so a mail outage is reported but never fails the request.
        defer(function () use ($inquiry) {
            if ($to = config('services.inquiries.notify')) {
                try {
                    Mail::to(array_map('trim', explode(',', $to)))->send(new NewInquiry($inquiry));
                } catch (Throwable $e) {
                    report($e);
                }
            }
            if (config('services.inquiries.confirm')) {
                try {
                    Mail::to($inquiry->email, InquiryReceived::firstName($inquiry->name) ?: null)->send(new InquiryReceived($inquiry));
                } catch (Throwable $e) {
                    report($e);
                }
            }
        });

        return response()->json(['success' => true, 'reference' => $inquiry->reference], 201);
    }
}
