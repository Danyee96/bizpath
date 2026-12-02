// Write backend/lang/<lang>/inquiry_labels.php from the website's content, so emails name services,
// jurisdictions, timelines and contact methods exactly as the site does, in each language.
import { writeFileSync } from 'node:fs';
// Run from the repository: node frontend/scripts/generate-mail-labels.mjs
const root = new URL('../..', import.meta.url).pathname.replace(/\/$/, '').replace(/%20/g, ' ');
const php = (v) => `'${String(v).replace(/\\/g, '\\\\').replace(/'/g, "\\'")}'`;
for (const lang of ['en', 'ar', 'tr']) {
    const c = (await import(`${root}/frontend/src/site/content/${lang}.js`)).default;
    const f = c.contact.form;
    const map = {};
    for (const [slug, s] of Object.entries(c.services)) map[slug] = s.title;
    for (const [slug, j] of Object.entries(c.jurisdictions)) map[slug] = j.name;
    map['not-sure'] = f.notSure;
    for (const o of f.timelineOptions) map[o.value] = o.label;
    for (const m of f.methods) map[m.value] = m.label;
    const body = Object.entries(map).map(([k, v]) => `    ${php(k)} => ${php(v)},`).join('\n');
    writeFileSync(`${root}/backend/lang/${lang}/inquiry_labels.php`, `<?php\n\n// Generated from frontend/src/site/content/${lang}.js — service, jurisdiction, timeline and contact-method\n// names as the website shows them. Regenerate after changing those names on the site.\n\nreturn [\n${body}\n];\n`);
    console.log(lang, Object.keys(map).length, 'labels');
}
