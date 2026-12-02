// The country home page being viewed (/en/sa/, /ar/us/ ...), as a jurisdiction slug, or null on
// every shared page. Home sections read it to lead with that country.
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import { marketByCode } from './slugs';

export function usePageMarket() {
    const route = useRoute();
    return computed(() => marketByCode(route.params.market)?.jurisdiction || null);
}
