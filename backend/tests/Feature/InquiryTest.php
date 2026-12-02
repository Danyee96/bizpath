<?php

namespace Tests\Feature;

use App\Mail\NewInquiry;
use App\Models\Inquiry;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class InquiryTest extends TestCase
{
    use RefreshDatabase;

    private function payload(array $overrides = []): array
    {
        return array_merge([
            'name' => 'Layla Haddad',
            'email' => 'Layla@Example.com ',
            'phone' => '+966 55 123 4567',
            'company' => 'Haddad Trading',
            'country' => 'sa',
            'services' => ['company-formation', 'banking-payments'],
            'jurisdictions' => ['saudi-arabia', 'not-sure'],
            'timeline' => '1-3-months',
            'contact_method' => 'whatsapp',
            'message' => 'We plan to open a trading company in Riyadh.',
            'locale' => 'ar',
            'page' => '/ar/contact',
            'consent' => true,
            'website' => '',
            'elapsed_ms' => 45000,
        ], $overrides);
    }

    public function test_it_stores_the_inquiry_and_notifies_the_team(): void
    {
        config(['services.inquiries.notify' => 'team@bizpath.test']);
        Mail::fake();

        $response = $this->postJson('/api/inquiries', $this->payload());

        $response->assertCreated()->assertJsonPath('success', true);
        $reference = $response->json('reference');
        $this->assertMatchesRegularExpression('/^BP-\d{4}-[2-9A-Z]{5}$/', $reference);

        $inquiry = Inquiry::firstWhere('reference', $reference);
        $this->assertNotNull($inquiry);
        $this->assertSame('layla@example.com', $inquiry->email);
        $this->assertSame('SA', $inquiry->country);
        $this->assertSame(['company-formation', 'banking-payments'], $inquiry->services);
        $this->assertSame('ar', $inquiry->locale);
        $this->assertNotNull($inquiry->consented_at);

        Mail::assertSent(NewInquiry::class, fn (NewInquiry $mail) => $mail->hasTo('team@bizpath.test') && $mail->hasReplyTo('layla@example.com'));
    }

    public function test_the_notification_email_renders(): void
    {
        $inquiry = Inquiry::create([
            'reference' => Inquiry::makeReference(),
            'name' => 'Layla Haddad',
            'email' => 'layla@example.com',
            'phone' => '+966 55 123 4567',
            'country' => 'SA',
            'services' => ['company-formation'],
            'jurisdictions' => ['saudi-arabia'],
            'contact_method' => 'whatsapp',
            'message' => 'Hello',
            'consented_at' => now(),
        ]);

        $html = (new NewInquiry($inquiry))->render();

        $this->assertStringContainsString($inquiry->reference, $html);
        $this->assertStringContainsString('International company formation', $html);
    }

    public function test_it_requires_contact_details_and_consent(): void
    {
        $this->postJson('/api/inquiries', [])
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email', 'phone', 'country', 'consent']);
    }

    public function test_it_accepts_every_service_offered_on_the_website(): void
    {
        Mail::fake();

        $this->postJson('/api/inquiries', $this->payload(['services' => Inquiry::SERVICES]))->assertCreated();

        $this->assertSame(Inquiry::SERVICES, Inquiry::first()->services);
        $this->assertContains('zakat-tax', Inquiry::SERVICES);
        $this->assertContains('premium-residency', Inquiry::SERVICES);
    }

    public function test_it_rejects_unknown_services_and_bad_phone_numbers(): void
    {
        $this->postJson('/api/inquiries', $this->payload(['services' => ['crypto-mining'], 'phone' => '12-34']))
            ->assertUnprocessable()
            ->assertJsonValidationErrors(['services.0', 'phone']);
    }

    public function test_it_still_succeeds_when_no_notification_address_is_configured(): void
    {
        config(['services.inquiries.notify' => null]);
        Mail::fake();

        $this->postJson('/api/inquiries', $this->payload())->assertCreated();

        $this->assertDatabaseCount('inquiries', 1);
        Mail::assertNotSent(NewInquiry::class);
    }

    public function test_honeypot_and_instant_submissions_are_silently_discarded(): void
    {
        config(['services.inquiries.notify' => 'team@bizpath.test']);
        Mail::fake();

        $this->postJson('/api/inquiries', $this->payload(['website' => 'https://spam.example']))->assertCreated();
        $this->postJson('/api/inquiries', $this->payload(['elapsed_ms' => 300]))->assertCreated();

        $this->assertDatabaseCount('inquiries', 0);
        Mail::assertNothingSent();
    }

    public function test_it_is_rate_limited(): void
    {
        Mail::fake();

        for ($i = 0; $i < 5; $i++) {
            $this->postJson('/api/inquiries', $this->payload())->assertCreated();
        }

        $this->postJson('/api/inquiries', $this->payload())->assertStatus(429);
    }
}
