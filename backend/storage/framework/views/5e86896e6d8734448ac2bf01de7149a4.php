<?php
    use App\Models\Inquiry;
    $list = fn ($items) => $items ? collect($items)->map(fn ($s) => Inquiry::label($s))->join(', ') : '—';
?>
<?php if (isset($component)) { $__componentOriginalaa758e6a82983efcbf593f765e026bd9 = $component; } ?>
<?php if (isset($attributes)) { $__attributesOriginalaa758e6a82983efcbf593f765e026bd9 = $attributes; } ?>
<?php $component = Illuminate\View\AnonymousComponent::resolve(['view' => $__env->getContainer()->make(Illuminate\View\Factory::class)->make('mail::message'),'data' => []] + (isset($attributes) && $attributes instanceof Illuminate\View\ComponentAttributeBag ? $attributes->all() : [])); ?>
<?php $component->withName('mail::message'); ?>
<?php if ($component->shouldRender()): ?>
<?php $__env->startComponent($component->resolveView(), $component->data()); ?>
<?php if (isset($attributes) && $attributes instanceof Illuminate\View\ComponentAttributeBag): ?>
<?php $attributes = $attributes->except(\Illuminate\View\AnonymousComponent::ignoredParameterNames()); ?>
<?php endif; ?>
<?php $component->withAttributes([]); ?>
# New consultation request

**Reference:** <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->reference); ?>

**Received:** <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->created_at->toDayDateTimeString()); ?> (UTC)

<?php if (isset($component)) { $__componentOriginal85530901ee91af5decf39e8ed3495cde = $component; } ?>
<?php if (isset($attributes)) { $__attributesOriginal85530901ee91af5decf39e8ed3495cde = $attributes; } ?>
<?php $component = Illuminate\View\AnonymousComponent::resolve(['view' => $__env->getContainer()->make(Illuminate\View\Factory::class)->make('mail::table'),'data' => []] + (isset($attributes) && $attributes instanceof Illuminate\View\ComponentAttributeBag ? $attributes->all() : [])); ?>
<?php $component->withName('mail::table'); ?>
<?php if ($component->shouldRender()): ?>
<?php $__env->startComponent($component->resolveView(), $component->data()); ?>
<?php if (isset($attributes) && $attributes instanceof Illuminate\View\ComponentAttributeBag): ?>
<?php $attributes = $attributes->except(\Illuminate\View\AnonymousComponent::ignoredParameterNames()); ?>
<?php endif; ?>
<?php $component->withAttributes([]); ?>
| | |
|:--|:--|
| Name | <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->name); ?> |
| Email | <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->email); ?> |
| Phone / WhatsApp | <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->phone); ?> |
| Company | <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->company ?: '—'); ?> |
| Country of residence | <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->country); ?> |
| Services | <?php echo new \Illuminate\Support\EncodedHtmlString($list($inquiry->services)); ?> |
| Jurisdictions | <?php echo new \Illuminate\Support\EncodedHtmlString($list($inquiry->jurisdictions)); ?> |
| Timeline | <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->timeline ? Inquiry::label($inquiry->timeline) : '—'); ?> |
| Preferred contact | <?php echo new \Illuminate\Support\EncodedHtmlString(Inquiry::label($inquiry->contact_method)); ?> |
| Language | <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->locale === 'ar' ? 'Arabic' : 'English'); ?> |
| Page | <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->source_page ?: '—'); ?> |
 <?php echo $__env->renderComponent(); ?>
<?php endif; ?>
<?php if (isset($__attributesOriginal85530901ee91af5decf39e8ed3495cde)): ?>
<?php $attributes = $__attributesOriginal85530901ee91af5decf39e8ed3495cde; ?>
<?php unset($__attributesOriginal85530901ee91af5decf39e8ed3495cde); ?>
<?php endif; ?>
<?php if (isset($__componentOriginal85530901ee91af5decf39e8ed3495cde)): ?>
<?php $component = $__componentOriginal85530901ee91af5decf39e8ed3495cde; ?>
<?php unset($__componentOriginal85530901ee91af5decf39e8ed3495cde); ?>
<?php endif; ?>

<?php if($inquiry->message): ?>
**Message**

<?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->message); ?>

<?php endif; ?>

Reply to this email to respond to <?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->name); ?> directly.
 <?php echo $__env->renderComponent(); ?>
<?php endif; ?>
<?php if (isset($__attributesOriginalaa758e6a82983efcbf593f765e026bd9)): ?>
<?php $attributes = $__attributesOriginalaa758e6a82983efcbf593f765e026bd9; ?>
<?php unset($__attributesOriginalaa758e6a82983efcbf593f765e026bd9); ?>
<?php endif; ?>
<?php if (isset($__componentOriginalaa758e6a82983efcbf593f765e026bd9)): ?>
<?php $component = $__componentOriginalaa758e6a82983efcbf593f765e026bd9; ?>
<?php unset($__componentOriginalaa758e6a82983efcbf593f765e026bd9); ?>
<?php endif; ?>
<?php /**PATH /Users/imranjalali/Herd/latest porject/bizpath/backend/resources/views/mail/inquiries/new.blade.php ENDPATH**/ ?>