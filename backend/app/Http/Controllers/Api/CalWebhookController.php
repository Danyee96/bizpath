<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ConsultationBooked;
use App\Models\Inquiry;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use Illuminate\Support\Facades\Mail;
use Throwable;

use function Illuminate\Support\defer;

/**
 * Cal.com webhook: records consultations booked from the website's enquiry form.
 *
 * Configure in Cal.com (Settings → Developer → Webhooks) with the URL https://bizpath.org/api/webhooks/cal,
 * the triggers "Booking created", "Booking rescheduled" and "Booking cancelled", and a secret that matches
 * CAL_WEBHOOK_SECRET. The form passes the enquiry reference to Cal.com as booking metadata.
 */
class CalWebhookController extends Controller
{
    private const STATUSES = [
        'BOOKING_CREATED' => 'booked',
        'BOOKING_RESCHEDULED' => 'rescheduled',
        'BOOKING_CANCELLED' => 'cancelled',
    ];

    public function __invoke(Request $request): JsonResponse
    {
        $secret = config('services.cal.webhook_secret');
        if (blank($secret)) {
            return response()->json(['message' => 'Cal.com webhook is not configured.'], 404);
        }

        // Cal.com signs the raw body with HMAC-SHA256 using the webhook secret.
        $signature = (string) $request->header('X-Cal-Signature-256');
        if (! hash_equals(hash_hmac('sha256', $request->getContent(), $secret), $signature)) {
            return response()->json(['message' => 'Invalid signature.'], 401);
        }

        $status = self::STATUSES[$request->input('triggerEvent')] ?? null;
        $booking = (array) $request->input('payload', []);
        $reference = data_get($booking, 'metadata.reference');

        // Ping tests, other triggers and bookings made outside the form are acknowledged and ignored.
        if (! $status || ! is_string($reference)) {
            return response()->json(['received' => true]);
        }

        $inquiry = Inquiry::where('reference', $reference)->first();
        $attendees = collect(data_get($booking, 'attendees', []))->pluck('email')->map(fn ($e) => mb_strtolower(trim((string) $e)));

        // Only update the enquiry whose own email is on the booking.
        if (! $inquiry || ! $attendees->contains(mb_strtolower($inquiry->email))) {
            return response()->json(['received' => true]);
        }

        $inquiry->fill([
            'booking_uid' => (string) data_get($booking, 'uid', $inquiry->booking_uid),
            'booking_status' => $status,
            'booked_for' => $this->time(data_get($booking, 'startTime')) ?? $inquiry->booked_for,
            'booked_until' => $this->time(data_get($booking, 'endTime')) ?? $inquiry->booked_until,
        ]);
        // Cal.com may deliver the same event more than once: only a real change notifies the team.
        $changed = $inquiry->isDirty(['booking_status', 'booked_for', 'booking_uid']);
        $inquiry->save();

        if ($changed && ($to = config('services.inquiries.notify'))) {
            defer(function () use ($inquiry, $to) {
                try {
                    Mail::to(array_map('trim', explode(',', $to)))->send(new ConsultationBooked($inquiry));
                } catch (Throwable $e) {
                    report($e);
                }
            });
        }

        return response()->json(['received' => true]);
    }

    private function time(mixed $value): ?Carbon
    {
        try {
            return is_string($value) && $value !== '' ? Carbon::parse($value)->utc() : null;
        } catch (\Throwable) {
            return null;
        }
    }
}
