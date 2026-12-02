<?php

use Illuminate\Foundation\Inspiring;
use Illuminate\Support\Facades\Artisan;

Artisan::command('inspire', function () {
    $this->comment(Inspiring::quote());
})->purpose('Display an inspiring quote');

/*
| Check the mail setup (e.g. Hostinger SMTP) end to end: sends the visitor acknowledgement and the
| team notification, with sample data, to one address. Nothing is stored.
|   php artisan bizpath:mail-test you@example.com [--locale=ar]
*/
Artisan::command('bizpath:mail-test {to} {--locale=en}', function (string $to) {
    $inquiry = (new \App\Models\Inquiry)->forceFill([
        'reference' => 'BP-TEST-'.strtoupper(\Illuminate\Support\Str::random(5)),
        'name' => 'Mail Test', 'email' => $to, 'phone' => '+1 229 536 0928', 'company' => 'BizPath (test)',
        'country' => 'SA', 'services' => ['company-formation'], 'jurisdictions' => ['saudi-arabia'],
        'timeline' => 'exploring', 'contact_method' => 'email', 'locale' => $this->option('locale'),
        'message' => 'This is a test of the BizPath mail setup.', 'source_page' => '/test', 'created_at' => now(),
    ]);
    $this->line('Mailer: '.config('mail.default').' via '.config('mail.mailers.smtp.host').':'.config('mail.mailers.smtp.port').', from '.config('mail.from.address'));
    foreach (['visitor acknowledgement' => new \App\Mail\InquiryReceived($inquiry), 'team notification' => new \App\Mail\NewInquiry($inquiry)] as $label => $mail) {
        try {
            \Illuminate\Support\Facades\Mail::to($to)->send($mail);
            $this->info("Sent the {$label} to {$to}.");
        } catch (\Throwable $e) {
            $this->error("Could not send the {$label}: ".$e->getMessage());
            return 1;
        }
    }
    if (config('mail.default') === 'log') {
        $this->warn('MAIL_MAILER is "log": the emails were written to storage/logs/laravel.log, not sent. Set the SMTP settings in .env.');
    }
})->purpose('Send sample BizPath emails to an address to check the mail setup');
