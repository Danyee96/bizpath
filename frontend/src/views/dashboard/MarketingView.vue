<script setup>
import Customers from '@/components/dashboard/marketing/Customers.vue';
import EmailMarketing from '@/components/dashboard/marketing/EmailMarketing.vue';
import OverallPerformanceSummary from '@/components/dashboard/marketing/OverallPerformanceSummary.vue';
import SalesData from '@/components/dashboard/marketing/SalesData.vue';
import SeoPerformance from '@/components/dashboard/marketing/SeoPerformance.vue';
import SocialMediaPerformance from '@/components/dashboard/marketing/SocialMediaPerformance.vue';
import VisitorConversion from '@/components/dashboard/marketing/VisitorConversion.vue';
import WebsiteTrafficAnalytics from '@/components/dashboard/marketing/WebsiteTrafficAnalytics.vue';
</script>

<template>
    <div class="grid grid-cols-12 gap-4">
        <OverallPerformanceSummary />
        <WebsiteTrafficAnalytics />
        <VisitorConversion />
        <SeoPerformance />
        <SocialMediaPerformance />
        <EmailMarketing />
        <SalesData />
        <Customers />
    </div>
</template>
