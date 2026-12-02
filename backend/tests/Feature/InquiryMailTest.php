<?php

namespace Tests\Feature;

use App\Mail\ConsultationBooked;
use App\Mail\InquiryReceived;
use App\Mail\NewInquiry;
use App\Models\Inquiry;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class InquiryMailTest extends TestCase
{
    use RefreshDatabase;

    private function submit(array $overrides = [])
    {
        return $this->postJson('/api/inquiries', array_merge([
            'name' => 'Layla Haddad',
            'email' => 'layla@example.com',
            'phone' => '+966 55 123 4567',
            'country' => 'SA',
            'services' => ['company-formation'],
            'jurisdictions' => ['saudi-arabia'],
            'timeline' => '1-3-months',
            'contact_method' => 'whatsapp',
            'locale' => 'ar',
            'consent' => true,
            'website' => '',
            'elapsed_ms' => 8000,
        ], $overrides));
    }

    public function test_the_visitor_gets_an_acknowledgement_in_their_language(): void
    {
        config(['services.inquiries.notify' => 'team@bizpath.test', 'services.inquiries.confirm' => true]);
        Mail::fake();

        $this->submit()->assertCreated();

        Mail::assertSent(NewInquiry::class, fn ($m) => $m->hasTo('team@bizpath.test'));
        Mail::assertSent(InquiryReceived::class, function (InquiryReceived $m) {
            $this->assertSame('ar', $m->locale);
            $this->assertStringContainsString($m->inquiry->reference, $m->envelope()->subject);
            $html = $m->render();
            $this->assertStringContainsString('شكراً لك، Layla', $html);
            $this->assertStringContainsString('تأسيس الشركات دولياً', $html);
            $this->assertStringContainsString('dir="rtl"', $html);

            return $m->hasTo('layla@example.com');
        });
    }

    public function test_links_never_reach_the_acknowledgement(): void
    {
        $this->assertSame('Layla', InquiryReceived::firstName('Layla Haddad'));
        $this->assertSame('', InquiryReceived::firstName('http://spam.example/win'));
        $this->assertSame('Win', InquiryReceived::firstName('Win cheap-pills.com now'));
        $this->assertSame('Ömer', InquiryReceived::firstName('Ömer Çelik'));
    }

    public function test_the_acknowledgement_can_be_switched_off(): void
    {
        config(['services.inquiries.notify' => 'team@bizpath.test', 'services.inquiries.confirm' => false]);
        Mail::fake();

        $this->submit()->assertCreated();

        Mail::assertNotSent(InquiryReceived::class);
        Mail::assertSent(NewInquiry::class);
    }

    public function test_bots_get_no_email_at_all(): void
    {
        config(['services.inquiries.notify' => 'team@bizpath.test', 'services.inquiries.confirm' => true]);
        Mail::fake();

        $this->submit(['website' => 'http://bot.example'])->assertCreated();

        Mail::assertNothingSent();
    }

    public function test_the_team_hears_about_a_booking_once(): void
    {
        config(['services.cal.webhook_secret' => 'secret', 'services.inquiries.notify' => 'team@bizpath.test', 'services.inquiries.timezone' => 'Asia/Riyadh']);
        Mail::fake();
        $inquiry = Inquiry::create([
            'reference' => 'BP-2612-ABCDE', 'name' => 'Layla Haddad', 'email' => 'layla@example.com', 'phone' => '+966551234567',
            'country' => 'SA', 'services' => ['company-formation'], 'jurisdictions' => ['saudi-arabia'], 'contact_method' => 'email',
            'locale' => 'en', 'consented_at' => now(),
        ]);
        $body = json_encode(['triggerEvent' => 'BOOKING_CREATED', 'payload' => [
            'uid' => 'u1', 'startTime' => '2026-12-10T07:00:00Z', 'endTime' => '2026-12-10T07:30:00Z',
            'attendees' => [['email' => 'layla@example.com']], 'metadata' => ['reference' => 'BP-2612-ABCDE'],
        ]]);
        $send = fn () => $this->call('POST', '/api/webhooks/cal', [], [], [], [
            'CONTENT_TYPE' => 'application/json', 'HTTP_X_CAL_SIGNATURE_256' => hash_hmac('sha256', $body, 'secret'),
        ], $body)->assertOk();

        $send();
        $send(); // the same event delivered again

        Mail::assertSent(ConsultationBooked::class, 1);
        Mail::assertSent(ConsultationBooked::class, function (ConsultationBooked $m) {
            $this->assertSame('Consultation booked — Layla Haddad — Thu 10 Dec, 10:00 (Riyadh)', $m->envelope()->subject);
            $this->assertStringContainsString('07:00 UTC', $m->render());

            return $m->hasTo('team@bizpath.test') && $m->hasReplyTo('layla@example.com');
        });
    }
}
