<?php

namespace App\Mail;

use App\Models\Inquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

/**
 * Tells the BizPath team that a consultation was booked, rescheduled or cancelled through Cal.com
 * (recorded by App\Http\Controllers\Api\CalWebhookController).
 */
class ConsultationBooked extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Inquiry $inquiry)
    {
    }

    public function envelope(): Envelope
    {
        $verb = ['rescheduled' => 'rescheduled', 'cancelled' => 'cancelled'][$this->inquiry->booking_status] ?? 'booked';
        $when = $this->localTime()?->format('D j M, H:i');

        return new Envelope(
            subject: trim("Consultation {$verb} — {$this->inquiry->name}".($when && $verb !== 'cancelled' ? " — {$when} ({$this->zoneLabel()})" : '')),
            replyTo: [new Address($this->inquiry->email, $this->inquiry->name)],
        );
    }

    public function content(): Content
    {
        return new Content(markdown: 'mail.inquiries.booked', with: [
            'local' => $this->localTime(),
            'localEnd' => $this->inquiry->booked_until?->copy()->setTimezone($this->zone()),
            'zone' => $this->zoneLabel(),
        ]);
    }

    private function zone(): string
    {
        return config('services.inquiries.timezone') ?: 'UTC';
    }

    private function zoneLabel(): string
    {
        return str_replace('_', ' ', last(explode('/', $this->zone())));
    }

    private function localTime()
    {
        return $this->inquiry->booked_for?->copy()->setTimezone($this->zone());
    }
}
