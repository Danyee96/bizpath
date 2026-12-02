<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Inquiry extends Model
{
    /** Service slugs offered on the public website (frontend/src/site/slugs.js). */
    public const SERVICES = [
        'company-formation',
        'licences-registrations',
        'banking-payments',
        'market-entry-consulting',
        'saudi-partners',
        'free-zones',
        'business-incubators',
        'gro-pro-services',
        'document-attestation',
        'legal-translation',
        'vendor-registration',
        'iso-certification',
        'real-estate',
        'work-visas',
        'visit-visas',
        'premium-residency',
        'payroll-hr',
        'job-applications',
        'accounting',
        'zakat-tax',
        'corporate-structuring',
        'legal-support',
        'process-ipo-readiness',
    ];

    /** Jurisdiction slugs offered on the public website, plus "not sure yet". */
    public const JURISDICTIONS = [
        'saudi-arabia',
        'united-states',
        'united-kingdom',
        'turkiye',
        'pakistan',
        'british-virgin-islands',
        'not-sure',
    ];

    public const TIMELINES = ['asap', '1-3-months', '3-6-months', 'exploring'];

    public const CONTACT_METHODS = ['email', 'phone', 'whatsapp'];

    protected $fillable = [
        'reference',
        'name',
        'email',
        'phone',
        'company',
        'country',
        'services',
        'jurisdictions',
        'timeline',
        'contact_method',
        'message',
        'locale',
        'source_page',
        'ip_address',
        'user_agent',
        'consented_at',
        'status',
        'booking_uid',
        'booking_status',
        'booked_for',
        'booked_until',
    ];

    protected function casts(): array
    {
        return [
            'services' => 'array',
            'jurisdictions' => 'array',
            'consented_at' => 'datetime',
            'booked_for' => 'datetime',
            'booked_until' => 'datetime',
        ];
    }

    /** Human-friendly reference such as BP-2611-7KQ4M (no easily confused characters). */
    public static function makeReference(): string
    {
        do {
            $code = '';
            for ($i = 0; $i < 5; $i++) {
                $code .= '23456789ABCDEFGHJKMNPQRSTUVWXYZ'[random_int(0, 30)];
            }
            $reference = 'BP-'.now()->format('ym').'-'.$code;
        } while (static::where('reference', $reference)->exists());

        return $reference;
    }

    /** Readable label for a slug, e.g. "company-formation" → "Company formation". */
    /**
     * A slug's name as the website shows it (lang/<locale>/inquiry_labels.php, generated from the site's
     * content by frontend/scripts/generate-mail-labels.mjs), in the current or given locale.
     */
    public static function label(string $slug, ?string $locale = null): string
    {
        $key = "inquiry_labels.{$slug}";
        $label = __($key, [], $locale);

        return $label === $key ? Str::ucfirst(str_replace('-', ' ', $slug)) : $label;
    }
}
