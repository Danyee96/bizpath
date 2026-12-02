<?php

return [

    /*
    |--------------------------------------------------------------------------
    | Third Party Services
    |--------------------------------------------------------------------------
    |
    | This file is for storing the credentials for third party services such
    | as Mailgun, Postmark, AWS and more. This file provides the de facto
    | location for this type of information, allowing packages to have
    | a conventional file to locate the various service credentials.
    |
    */

    'postmark' => [
        'key' => env('POSTMARK_API_KEY'),
    ],

    'resend' => [
        'key' => env('RESEND_API_KEY'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    // Where website consultation requests are emailed (comma-separated for several recipients).
    'inquiries' => [
        // Team addresses for new requests and bookings (comma-separated).
        'notify' => env('INQUIRY_NOTIFY_EMAIL'),
        // Send the visitor an acknowledgement email in their language.
        'confirm' => (bool) env('INQUIRY_CONFIRMATION', true),
        // Where visitors' replies go (defaults to MAIL_FROM_ADDRESS).
        'reply_to' => env('INQUIRY_REPLY_TO'),
        // Time zone for booking times in team emails.
        'timezone' => env('INQUIRY_TIMEZONE', 'Asia/Riyadh'),
        'phone' => env('INQUIRY_PHONE', '+1 (229) 536-0928'),
        'whatsapp' => env('INQUIRY_WHATSAPP', '12295360928'),
        'site_url' => env('SITE_URL', 'https://bizpath.org'),
    ],

    // Cal.com webhook that records consultations booked after the enquiry form.
    'cal' => [
        'webhook_secret' => env('CAL_WEBHOOK_SECRET'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

];
