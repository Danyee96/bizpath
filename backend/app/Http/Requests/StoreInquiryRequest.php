<?php

namespace App\Http\Requests;

use App\Models\Inquiry;
use Closure;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreInquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // Public form; abuse is limited by throttling and the honeypot.
    }

    protected function prepareForValidation(): void
    {
        $trim = fn ($v) => is_string($v) ? trim($v) : $v;

        $this->merge([
            'name' => $trim($this->input('name')),
            'email' => is_string($this->input('email')) ? strtolower(trim($this->input('email'))) : $this->input('email'),
            'phone' => $trim($this->input('phone')),
            'company' => $trim($this->input('company')) ?: null,
            'country' => is_string($this->input('country')) ? strtoupper(trim($this->input('country'))) : $this->input('country'),
            'message' => $trim($this->input('message')) ?: null,
            'timeline' => $this->input('timeline') ?: null,
        ]);
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'string', 'email:rfc', 'max:190'],
            'phone' => [
                'required',
                'string',
                'max:40',
                'regex:/^[+\d\s().-]+$/',
                function (string $attribute, mixed $value, Closure $fail) {
                    if (strlen(preg_replace('/\D/', '', (string) $value)) < 7) {
                        $fail('The phone number must include at least 7 digits.');
                    }
                },
            ],
            'company' => ['nullable', 'string', 'max:160'],
            'country' => ['required', 'string', 'size:2', 'alpha'],
            'services' => ['nullable', 'array', 'max:'.count(Inquiry::SERVICES)],
            'services.*' => ['string', 'distinct', Rule::in(Inquiry::SERVICES)],
            'jurisdictions' => ['nullable', 'array', 'max:'.count(Inquiry::JURISDICTIONS)],
            'jurisdictions.*' => ['string', 'distinct', Rule::in(Inquiry::JURISDICTIONS)],
            'timeline' => ['nullable', Rule::in(Inquiry::TIMELINES)],
            'contact_method' => ['nullable', Rule::in(Inquiry::CONTACT_METHODS)],
            'message' => ['nullable', 'string', 'max:4000'],
            'locale' => ['nullable', Rule::in(['en', 'ar', 'tr'])],
            'page' => ['nullable', 'string', 'max:255'],
            'consent' => ['accepted'],
            // Spam signals: a hidden field humans never fill, and time spent on the form.
            'website' => ['nullable', 'string', 'max:255'],
            'elapsed_ms' => ['nullable', 'integer', 'min:0'],
        ];
    }
}
