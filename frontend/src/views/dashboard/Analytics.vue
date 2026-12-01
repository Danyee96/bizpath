<script setup>
import CargoStatus from '@/components/dashboard/analytics/CargoStatus.vue';
import CustomerSatisfaction from '@/components/dashboard/analytics/CustomerSatisfaction.vue';
import GeneralSalesWidget from '@/components/dashboard/analytics/GeneralSalesWidget.vue';
import LastOrders from '@/components/dashboard/analytics/LastOrders.vue';
import ReceivedReviews from '@/components/dashboard/analytics/ReceivedReviews.vue';
import StockStatus from '@/components/dashboard/analytics/StockStatus.vue';
import TotalValue from '@/components/dashboard/analytics/TotalValue.vue';
import { ref } from 'vue';

const totalValueData = ref([
    {
        title: 'Total Revenue',
        value: 1272000,
        comparedToLastYear: 12.53,
        percent: 25,
        increase: true,
        datasets: [
            {
                label: 'Total Revenue',
                data: [
                    { x: '2023-01', y: 120000 },
                    { x: '2023-02', y: 138000 },
                    { x: '2023-03', y: 125000 },
                    { x: '2023-04', y: 142000 },
                    { x: '2023-05', y: 148000 },
                    { x: '2023-06', y: 155000 },
                    { x: '2023-07', y: 131000 },
                    { x: '2023-08', y: 148000 },
                    { x: '2023-09', y: 134000 },
                    { x: '2023-10', y: 141000 },
                    { x: '2023-11', y: 137000 },
                    { x: '2023-12', y: 152000 }
                ],
                backgroundColor: 'primary-active',
                borderRadius: 4
            }
        ]
    },
    {
        title: 'Active Users',
        value: 82214,
        comparedToLastYear: 15.23,
        percent: 18,
        increase: true,
        datasets: [
            {
                label: 'Active Users',
                data: [
                    { x: '2023-01', y: 72100 },
                    { x: '2023-02', y: 75100 },
                    { x: '2023-03', y: 78500 },
                    { x: '2023-04', y: 81200 },
                    { x: '2023-05', y: 84800 },
                    { x: '2023-06', y: 82500 },
                    { x: '2023-07', y: 79100 },
                    { x: '2023-08', y: 81800 },
                    { x: '2023-09', y: 83400 },
                    { x: '2023-10', y: 85100 },
                    { x: '2023-11', y: 87700 },
                    { x: '2023-12', y: 89400 }
                ],
                backgroundColor: 'teal-600',
                borderRadius: 4
            }
        ]
    },
    {
        title: 'Conversion Rate',
        value: 3.2,
        comparedToLastYear: -2.15,
        percent: 8,
        increase: false,
        datasets: [
            {
                label: 'Conversion Rate',
                data: [
                    { x: '2023-01', y: 2.8 },
                    { x: '2023-02', y: 3.1 },
                    { x: '2023-03', y: 3.5 },
                    { x: '2023-04', y: 3.2 },
                    { x: '2023-05', y: 3.6 },
                    { x: '2023-06', y: 3.8 },
                    { x: '2023-07', y: 2.9 },
                    { x: '2023-08', y: 3.2 },
                    { x: '2023-09', y: 3.4 },
                    { x: '2023-10', y: 2.8 },
                    { x: '2023-11', y: 2.9 },
                    { x: '2023-12', y: 3.1 }
                ],
                backgroundColor: 'orange-600',
                borderRadius: 4
            }
        ]
    },
    {
        title: 'Page Views',
        value: 245678,
        comparedToLastYear: 5.47,
        percent: 12,
        increase: false,
        datasets: [
            {
                label: 'Page Views',
                data: [
                    { x: '2023-01', y: 228000 },
                    { x: '2023-02', y: 239000 },
                    { x: '2023-03', y: 252000 },
                    { x: '2023-04', y: 232000 },
                    { x: '2023-05', y: 246000 },
                    { x: '2023-06', y: 248000 },
                    { x: '2023-07', y: 221000 },
                    { x: '2023-08', y: 232000 },
                    { x: '2023-09', y: 246000 },
                    { x: '2023-10', y: 228000 },
                    { x: '2023-11', y: 211000 },
                    { x: '2023-12', y: 244000 }
                ],
                backgroundColor: 'violet-600',
                borderRadius: 4
            }
        ]
    }
]);
</script>

<template>
    <div class="grid grid-cols-12 gap-4">
        <GeneralSalesWidget />
        <CustomerSatisfaction />
        <StockStatus />
        <ReceivedReviews />
        <CargoStatus />

        <div class="col-span-12 grid grid-cols-1 xl:grid-cols-4 md:grid-cols-1 lg:grid-cols-2 gap-4">
            <TotalValue v-for="item in totalValueData" :key="item.title" :data="item" />
        </div>
        <LastOrders />
    </div>
</template>