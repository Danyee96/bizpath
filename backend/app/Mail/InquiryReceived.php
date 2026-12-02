<?php

namespace App\Mail;

use App\Models\Inquiry;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Address;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Str;

/**
 * Sent to the visitor after they request a consultation, in the language they used on the site.
 *
 * Anyone can type any address into the public form, so this is a fixed template: it never repeats
 * the visitor's message, and their name is reduced to a plain first name (no links), so the email
 * cannot be used to deliver someone else's content.
 */
class InquiryReceived extends Mailable
{
    use Queueable, SerializesModels;

    public function __construct(public Inquiry $inquiry)
    {
        $this->locale(in_array($inquiry->locale, ['en', 'ar', 'tr'], true) ? $inquiry->locale : 'en');
    }

    public function envelope(): Envelope
    {
        $team = config('services.inquiries.reply_to') ?: config('mail.from.address');

        return new Envelope(
            subject: __('inquiry_mail.subject', ['reference' => $this->inquiry->reference]),
            replyTo: $team ? [new Address($team, config('mail.from.name'))] : [],
        );
    }

    public function content(): Content
    {
        return new Content(markdown: 'mail.inquiries.received', with: [
            'firstName' => self::firstName($this->inquiry->name),
            'whatsapp' => 'https://wa.me/'.config('services.inquiries.whatsapp'),
            // One unbreakable left-to-right run: no line break inside the number, and its order kept in Arabic text.
            'phone' => "\u{2066}".str_replace([' ', '-'], ["\u{00A0}", "\u{2011}"], (string) config('services.inquiries.phone'))."\u{2069}",
        ]);
    }

    /** "Layla" from "Layla Haddad"; empty when the name holds nothing but links or symbols. */
    public static function firstName(?string $name): string
    {
        $clean = Str::of((string) $name)
            ->replaceMatches('~(https?://|www\.)\S*~iu', ' ')
            ->replaceMatches('~\S+\.(com|net|org|io|ru|xyz|info|biz|top|link|co)\b\S*~iu', ' ')
            ->replaceMatches("/[^\p{L}\p{M}\s'-]/u", ' ')
            ->squish();

        return Str::limit((string) Str::of($clean)->explode(' ')->first(), 40, '');
    }
}
