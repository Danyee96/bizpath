<script setup>
import AccountTransactions from '@/components/dashboard/banking/AccountTransactions.vue';
import CreditCards from '@/components/dashboard/banking/CreditCards.vue';
import CreditScore from '@/components/dashboard/banking/CreditScore.vue';
import CurrencyChange from '@/components/dashboard/banking/CurrencyChange.vue';
import GlobalTransfer from '@/components/dashboard/banking/GlobalTransfer.vue';
import Overview from '@/components/dashboard/banking/Overview.vue';
import TotalBalance from '@/components/dashboard/banking/TotalBalance.vue';
import { ref } from 'vue';
const currencyChange = ref([
    {
        currency: 'SAR',
        change: 72,
        increase: true,
        value: 178942.11,
        comparedToLastMonth: 48157.94
    },
    {
        currency: 'SAR',
        change: 10,
        increase: true,
        value: 93942.62,
        comparedToLastMonth: 12163.11
    },
    {
        currency: 'SAR',
        change: 5,
        increase: true,
        value: 17942.33,
        comparedToLastMonth: 2983.74
    },
    {
        currency: 'SAR',
        change: 12,
        increase: false,
        value: 142409.01,
        comparedToLastMonth: 134023.012
    }
]);
</script>

<template>
    <div class="grid grid-cols-12 gap-4 p-4">
        <TotalBalance />
        <div class="col-span-12 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <CurrencyChange v-for="item in currencyChange" :key="item.currency" :data="item" />
        </div>
        <Overview />
        <CreditCards />
        <GlobalTransfer />
        <CreditScore />
        <AccountTransactions />
    </div>
</template>
