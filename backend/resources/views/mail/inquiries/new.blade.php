@php
    use App\Models\Inquiry;
    $list = fn ($items) => $items ? collect($items)->map(fn ($s) => Inquiry::label($s, 'en'))->join(', ') : '—';
@endphp
<x-mail::message>
# New consultation request

**Reference:** {{ $inquiry->reference }}
**Received:** {{ $inquiry->created_at->toDayDateTimeString() }} (UTC)

<x-mail::table>
| | |
|:--|:--|
| Name | {{ $inquiry->name }} |
| Email | {{ $inquiry->email }} |
| Phone / WhatsApp | {{ $inquiry->phone }} |
| Company | {{ $inquiry->company ?: '—' }} |
| Country of residence | {{ $inquiry->country }} |
| Services | {{ $list($inquiry->services) }} |
| Jurisdictions | {{ $list($inquiry->jurisdictions) }} |
| Timeline | {{ $inquiry->timeline ? Inquiry::label($inquiry->timeline, 'en') : '—' }} |
| Preferred contact | {{ Inquiry::label($inquiry->contact_method, 'en') }} |
| Language | {{ ['ar' => 'Arabic', 'tr' => 'Turkish'][$inquiry->locale] ?? 'English' }} |
| Page | {{ $inquiry->source_page ?: '—' }} |
</x-mail::table>

@if ($inquiry->message)
**Message**

{{ $inquiry->message }}
@endif

Reply to this email to respond to {{ $inquiry->name }} directly.
</x-mail::message>
