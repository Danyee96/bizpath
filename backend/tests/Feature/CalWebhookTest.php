<?php

namespace Tests\Feature;

use App\Models\Inquiry;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class CalWebhookTest extends TestCase
{
    use RefreshDatabase;

    private const SECRET = 'test-cal-secret';

    protected function setUp(): void
    {
        parent::setUp();
        config(['services.cal.webhook_secret' => self::SECRET]);
    }

    private function inquiry(): Inquiry
    {
        return Inquiry::create([
            'reference' => 'BP-2612-ABCDE',
            'name' => 'Layla Haddad',
            'email' => 'layla@example.com',
            'phone' => '+966551234567',
            'country' => 'SA',
            'services' => ['company-formation'],
            'jurisdictions' => ['saudi-arabia'],
            'contact_method' => 'email',
            'locale' => 'en',
            'consented_at' => now(),
        ]);
    }

    private function send(array $body, ?string $signature = null)
    {
        $json = json_encode($body);
        $signature ??= hash_hmac('sha256', $json, self::SECRET);

        return $this->call('POST', '/api/webhooks/cal', [], [], [], [
            'CONTENT_TYPE' => 'application/json',
            'HTTP_ACCEPT' => 'application/json',
            'HTTP_X_CAL_SIGNATURE_256' => $signature,
        ], $json);
    }

    private function booking(string $trigger, array $overrides = []): array
    {
        return [
            'triggerEvent' => $trigger,
            'payload' => array_merge([
                'uid' => 'cal-uid-1',
                'startTime' => '2026-12-10T09:00:00Z',
                'endTime' => '2026-12-10T09:30:00Z',
                'attendees' => [['email' => 'Layla@Example.com', 'name' => 'Layla Haddad']],
                'metadata' => ['reference' => 'BP-2612-ABCDE'],
            ], $overrides),
        ];
    }

    public function test_a_booking_is_recorded_on_its_enquiry(): void
    {
        $inquiry = $this->inquiry();

        $this->send($this->booking('BOOKING_CREATED'))->assertOk();

        $inquiry->refresh();
        $this->assertSame('booked', $inquiry->booking_status);
        $this->assertSame('cal-uid-1', $inquiry->booking_uid);
        $this->assertSame('2026-12-10 09:00:00', $inquiry->booked_for->utc()->format('Y-m-d H:i:s'));
        $this->assertSame('2026-12-10 09:30:00', $inquiry->booked_until->utc()->format('Y-m-d H:i:s'));
    }

    public function test_reschedules_and_cancellations_update_the_booking(): void
    {
        $inquiry = $this->inquiry();
        $this->send($this->booking('BOOKING_CREATED'))->assertOk();

        $this->send($this->booking('BOOKING_RESCHEDULED', ['uid' => 'cal-uid-2', 'startTime' => '2026-12-11T12:00:00Z', 'endTime' => '2026-12-11T12:30:00Z']))->assertOk();
        $inquiry->refresh();
        $this->assertSame('rescheduled', $inquiry->booking_status);
        $this->assertSame('cal-uid-2', $inquiry->booking_uid);
        $this->assertSame('2026-12-11 12:00:00', $inquiry->booked_for->utc()->format('Y-m-d H:i:s'));

        $this->send($this->booking('BOOKING_CANCELLED', ['uid' => 'cal-uid-2']))->assertOk();
        $this->assertSame('cancelled', $inquiry->refresh()->booking_status);
    }

    public function test_an_invalid_signature_is_rejected(): void
    {
        $inquiry = $this->inquiry();

        $this->send($this->booking('BOOKING_CREATED'), 'not-the-signature')->assertUnauthorized();

        $this->assertNull($inquiry->refresh()->booking_status);
    }

    public function test_a_booking_by_someone_else_does_not_touch_the_enquiry(): void
    {
        $inquiry = $this->inquiry();

        $this->send($this->booking('BOOKING_CREATED', ['attendees' => [['email' => 'someone@else.com']]]))->assertOk();

        $this->assertNull($inquiry->refresh()->booking_status);
    }

    public function test_pings_and_bookings_without_a_reference_are_acknowledged(): void
    {
        $this->send(['triggerEvent' => 'PING', 'payload' => []])->assertOk();
        $this->send($this->booking('BOOKING_CREATED', ['metadata' => []]))->assertOk();
    }

    public function test_the_endpoint_is_off_without_a_secret(): void
    {
        config(['services.cal.webhook_secret' => null]);

        $this->send($this->booking('BOOKING_CREATED'))->assertNotFound();
    }
}
