@php
    use App\Models\Inquiry;
    $list = fn ($items) => $items ? collect($items)->map(fn ($s) => Inquiry::label($s, 'en'))->join(', ') : '—';
    $status = ['rescheduled' => 'rescheduled', 'cancelled' => 'cancelled'][$inquiry->booking_status] ?? 'booked';
@endphp
<x-mail::message>
# Consultation {{ $status }}

@if ($status === 'cancelled')
**{{ $inquiry->name }}** cancelled their consultation through Cal.com.
@else
**{{ $inquiry->name }}** {{ $status === 'rescheduled' ? 'moved their consultation to' : 'booked a consultation for' }}:

<x-mail::panel>
**{{ $local?->format('l j F Y, H:i') }}–{{ $localEnd?->format('H:i') }}** ({{ $zone }})<br>
{{ $inquiry->booked_for?->copy()->utc()->format('H:i') }} UTC
</x-mail::panel>
@endif

<x-mail::table>
| | |
|:--|:--|
| Reference | {{ $inquiry->reference }} |
| Name | {{ $inquiry->name }} |
| Email | {{ $inquiry->email }} |
| Phone / WhatsApp | {{ $inquiry->phone }} |
| Company | {{ $inquiry->company ?: '—' }} |
| Services | {{ $list($inquiry->services) }} |
| Jurisdictions | {{ $list($inquiry->jurisdictions) }} |
| Preferred contact | {{ Inquiry::label($inquiry->contact_method, 'en') }} |
| Language | {{ ['ar' => 'Arabic', 'tr' => 'Turkish'][$inquiry->locale] ?? 'English' }} |
</x-mail::table>

The calendar invitation and video link come from Cal.com. Reply to this email to contact {{ $inquiry->name }} directly.
</x-mail::message>
