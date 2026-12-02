@props(['url'])
<tr>
<td class="header">
<a href="{{ $url }}" style="display: inline-block;">
<img src="{{ rtrim(config('services.inquiries.site_url'), '/') }}/brand/email-logo.png" class="logo" width="150" height="28" alt="BizPath">
</a>
</td>
</tr>
