// The jurisdiction the home hero is showing. The hero sets it as its photograph changes; sections
// that follow it (the government agencies strip) read it.
import { ref } from 'vue';
import { JURISDICTION_SLUGS } from './slugs';

export const heroJurisdiction = ref(JURISDICTION_SLUGS[0]);
