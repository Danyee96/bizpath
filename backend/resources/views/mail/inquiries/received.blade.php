@php
    use App\Models\Inquiry;
    $list = fn ($items) => collect($items)->map(fn ($s) => Inquiry::label($s))->join(app()->getLocale() === 'ar' ? '، ' : ', ');
@endphp
<x-mail::message>
# {{ $firstName ? __('inquiry_mail.title_named', ['name' => $firstName]) : __('inquiry_mail.title') }}

{{ __('inquiry_mail.intro', ['method' => __('inquiry_mail.methods.'.$inquiry->contact_method)]) }}

{{ __('inquiry_mail.intro_booking') }}

<x-mail::panel>
{{ __('inquiry_mail.reference') }}: **{{ $inquiry->reference }}**<br>
{{ __('inquiry_mail.reference_hint') }}
</x-mail::panel>

@if ($inquiry->services || $inquiry->jurisdictions || $inquiry->timeline)
## {{ __('inquiry_mail.request') }}

@if ($inquiry->services)
**{{ __('inquiry_mail.services') }}:** {{ $list($inquiry->services) }}<br>
@endif
@if ($inquiry->jurisdictions)
**{{ __('inquiry_mail.jurisdictions') }}:** {{ $list($inquiry->jurisdictions) }}<br>
@endif
@if ($inquiry->timeline)
**{{ __('inquiry_mail.timeline') }}:** {{ Inquiry::label($inquiry->timeline) }}
@endif

@endif
## {{ __('inquiry_mail.next') }}

@foreach (__('inquiry_mail.steps') as $i => $step)
{{ $i + 1 }}. {{ $step }}
@endforeach

<x-mail::button :url="$whatsapp" color="primary">
{{ __('inquiry_mail.whatsapp') }}
</x-mail::button>

{{ __('inquiry_mail.sooner', ['phone' => $phone]) }}

{{ __('inquiry_mail.signoff') }}<br>
**{{ __('inquiry_mail.team') }}**

<x-slot:subcopy>
{{ __('inquiry_mail.why') }}<br>
{{ __('inquiry_mail.footer') }}
</x-slot:subcopy>
</x-mail::message>
