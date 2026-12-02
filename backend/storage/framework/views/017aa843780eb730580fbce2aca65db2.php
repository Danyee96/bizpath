<?php
    use App\Models\Inquiry;
    $list = fn ($items) => collect($items)->map(fn ($s) => Inquiry::label($s))->join(app()->getLocale() === 'ar' ? '، ' : ', ');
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
# <?php echo new \Illuminate\Support\EncodedHtmlString($firstName ? __('inquiry_mail.title_named', ['name' => $firstName]) : __('inquiry_mail.title')); ?>


<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.intro', ['method' => __('inquiry_mail.methods.'.$inquiry->contact_method)])); ?>


<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.intro_booking')); ?>


<?php if (isset($component)) { $__componentOriginal91214b38020aa1d764d4a21e693f703c = $component; } ?>
<?php if (isset($attributes)) { $__attributesOriginal91214b38020aa1d764d4a21e693f703c = $attributes; } ?>
<?php $component = Illuminate\View\AnonymousComponent::resolve(['view' => $__env->getContainer()->make(Illuminate\View\Factory::class)->make('mail::panel'),'data' => []] + (isset($attributes) && $attributes instanceof Illuminate\View\ComponentAttributeBag ? $attributes->all() : [])); ?>
<?php $component->withName('mail::panel'); ?>
<?php if ($component->shouldRender()): ?>
<?php $__env->startComponent($component->resolveView(), $component->data()); ?>
<?php if (isset($attributes) && $attributes instanceof Illuminate\View\ComponentAttributeBag): ?>
<?php $attributes = $attributes->except(\Illuminate\View\AnonymousComponent::ignoredParameterNames()); ?>
<?php endif; ?>
<?php $component->withAttributes([]); ?>
<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.reference')); ?>: **<?php echo new \Illuminate\Support\EncodedHtmlString($inquiry->reference); ?>**<br>
<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.reference_hint')); ?>

 <?php echo $__env->renderComponent(); ?>
<?php endif; ?>
<?php if (isset($__attributesOriginal91214b38020aa1d764d4a21e693f703c)): ?>
<?php $attributes = $__attributesOriginal91214b38020aa1d764d4a21e693f703c; ?>
<?php unset($__attributesOriginal91214b38020aa1d764d4a21e693f703c); ?>
<?php endif; ?>
<?php if (isset($__componentOriginal91214b38020aa1d764d4a21e693f703c)): ?>
<?php $component = $__componentOriginal91214b38020aa1d764d4a21e693f703c; ?>
<?php unset($__componentOriginal91214b38020aa1d764d4a21e693f703c); ?>
<?php endif; ?>

<?php if($inquiry->services || $inquiry->jurisdictions || $inquiry->timeline): ?>
## <?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.request')); ?>


<?php if($inquiry->services): ?>
**<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.services')); ?>:** <?php echo new \Illuminate\Support\EncodedHtmlString($list($inquiry->services)); ?><br>
<?php endif; ?>
<?php if($inquiry->jurisdictions): ?>
**<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.jurisdictions')); ?>:** <?php echo new \Illuminate\Support\EncodedHtmlString($list($inquiry->jurisdictions)); ?><br>
<?php endif; ?>
<?php if($inquiry->timeline): ?>
**<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.timeline')); ?>:** <?php echo new \Illuminate\Support\EncodedHtmlString(Inquiry::label($inquiry->timeline)); ?>

<?php endif; ?>

<?php endif; ?>
## <?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.next')); ?>


<?php $__currentLoopData = __('inquiry_mail.steps'); $__env->addLoop($__currentLoopData); foreach($__currentLoopData as $i => $step): $__env->incrementLoopIndices(); $loop = $__env->getLastLoop(); ?>
<?php echo new \Illuminate\Support\EncodedHtmlString($i + 1); ?>. <?php echo new \Illuminate\Support\EncodedHtmlString($step); ?>

<?php endforeach; $__env->popLoop(); $loop = $__env->getLastLoop(); ?>

<?php if (isset($component)) { $__componentOriginal15a5e11357468b3880ae1300c3be6c4f = $component; } ?>
<?php if (isset($attributes)) { $__attributesOriginal15a5e11357468b3880ae1300c3be6c4f = $attributes; } ?>
<?php $component = Illuminate\View\AnonymousComponent::resolve(['view' => $__env->getContainer()->make(Illuminate\View\Factory::class)->make('mail::button'),'data' => ['url' => $whatsapp,'color' => 'primary']] + (isset($attributes) && $attributes instanceof Illuminate\View\ComponentAttributeBag ? $attributes->all() : [])); ?>
<?php $component->withName('mail::button'); ?>
<?php if ($component->shouldRender()): ?>
<?php $__env->startComponent($component->resolveView(), $component->data()); ?>
<?php if (isset($attributes) && $attributes instanceof Illuminate\View\ComponentAttributeBag): ?>
<?php $attributes = $attributes->except(\Illuminate\View\AnonymousComponent::ignoredParameterNames()); ?>
<?php endif; ?>
<?php $component->withAttributes(['url' => \Illuminate\View\Compilers\BladeCompiler::sanitizeComponentAttribute($whatsapp),'color' => 'primary']); ?>
<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.whatsapp')); ?>

 <?php echo $__env->renderComponent(); ?>
<?php endif; ?>
<?php if (isset($__attributesOriginal15a5e11357468b3880ae1300c3be6c4f)): ?>
<?php $attributes = $__attributesOriginal15a5e11357468b3880ae1300c3be6c4f; ?>
<?php unset($__attributesOriginal15a5e11357468b3880ae1300c3be6c4f); ?>
<?php endif; ?>
<?php if (isset($__componentOriginal15a5e11357468b3880ae1300c3be6c4f)): ?>
<?php $component = $__componentOriginal15a5e11357468b3880ae1300c3be6c4f; ?>
<?php unset($__componentOriginal15a5e11357468b3880ae1300c3be6c4f); ?>
<?php endif; ?>

<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.sooner', ['phone' => $phone])); ?>


<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.signoff')); ?><br>
**<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.team')); ?>**

 <?php $__env->slot('subcopy', null, []); ?> 
<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.why')); ?><br>
<?php echo new \Illuminate\Support\EncodedHtmlString(__('inquiry_mail.footer')); ?>

 <?php $__env->endSlot(); ?>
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
<?php /**PATH /Users/imranjalali/Herd/latest porject/bizpath/backend/resources/views/mail/inquiries/received.blade.php ENDPATH**/ ?>