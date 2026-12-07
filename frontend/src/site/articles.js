// Helpers for resource library articles (copy in ./content/resources.*.js).
import { LOCALE_META } from './slugs.js';

const faqLabels = {
    en: {
        resource: ['What is the key point of this guide?', 'What should I do next?'],
        news: ['What changed?', 'What should affected businesses do next?']
    },
    ar: {
        resource: ['ما الخلاصة الأساسية من هذا الدليل؟', 'ما الخطوة التالية؟'],
        news: ['ما الذي تغيّر؟', 'ما الذي ينبغي على الشركات المتأثرة فعله الآن؟']
    },
    tr: {
        resource: ['Bu rehberin temel mesajı nedir?', 'Bundan sonra ne yapmalıyım?'],
        news: ['Ne değişti?', 'Etkilenen şirketler şimdi ne yapmalı?']
    }
};

function sectionAnswer(section) {
    if (!section) return '';
    return [...(section.p || []), ...(section.list || []).slice(0, 3), section.note || ''].filter(Boolean).join(' ');
}

/**
 * Return visible, content-specific answers for every article. Hand-authored FAQs win. For the
 * remaining guides and news, answers are assembled from the article's own reviewed summary and
 * most actionable section, so the FAQ never makes a claim that is absent from the page.
 */
export function articleFaqs(article, lang, kind = 'resource') {
    if (article?.faqs?.length) return article.faqs;
    if (!article) return [];
    const labels = (faqLabels[lang] || faqLabels.en)[kind];
    const sections = article.sections || [];
    const actionable = [...sections].reverse().find((section) => section.list?.length) || sections.at(-1);
    const summary = [article.description, article.keyPoints?.[0]].filter(Boolean).join(' ');
    const next = sectionAnswer(actionable) || sectionAnswer(sections[0]) || article.description;
    return [
        { q: labels[0], a: summary },
        { q: labels[1], a: next }
    ];
}

/** Reading time from the article's own text, so it stays right when the copy changes. */
export function readingMinutes(a, lang) {
    const text = [a.title, a.description, ...(a.keyPoints || []), ...a.sections.flatMap((s) => [s.h, ...(s.p || []), ...(s.list || []), s.note || ''])].join(' ');
    const words = text.trim().split(/\s+/).length;
    return Math.max(2, Math.round(words / LOCALE_META[lang].wpm));
}

/** "24 November 2026" / "24 نوفمبر 2026" (Gregorian calendar, Latin digits). */
export function formatArticleDate(iso, lang) {
    return new Intl.DateTimeFormat(LOCALE_META[lang].intl, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(`${iso}T00:00:00Z`));
}
