<?php

// The email a visitor receives after requesting a consultation (App\Mail\InquiryReceived).

return [
    'subject' => 'We’ve received your request · BizPath (:reference)',
    'title_named' => 'Thank you, :name.',
    'title' => 'Thank you for contacting BizPath.',
    'intro' => 'We’ve received your request for a free consultation. A BizPath specialist will review it and contact you by :method to arrange a time.',
    'methods' => ['email' => 'email', 'phone' => 'phone', 'whatsapp' => 'WhatsApp'],
    'intro_booking' => 'If you choose a time in our booking calendar, you’ll also receive a calendar invitation with the video link.',
    'reference' => 'Your reference',
    'reference_hint' => 'Quote it in any message to us.',
    'request' => 'Your request',
    'services' => 'Services',
    'jurisdictions' => 'Where',
    'timeline' => 'Timeline',
    'next' => 'What happens next',
    'steps' => [
        'We review your request and match you with the right specialist.',
        'We confirm a time for your consultation, by video or phone.',
        'You receive a recommended path and a written proposal, with no obligation.',
    ],
    'whatsapp' => 'Chat with us on WhatsApp',
    'sooner' => 'Need to talk sooner? Reply to this email or call us on :phone.',
    'signoff' => 'Kind regards,',
    'team' => 'The BizPath team',
    'why' => 'You are receiving this email because this address was used to request a consultation on bizpath.org. If that wasn’t you, you can ignore this message.',
    'footer' => 'BizPath, powered by RGV Technologies LLC · 30 N Gould St, Ste N, Sheridan, WY 82801, USA',
];
