/**
 * Generates 1200×630 OG banner images for every article and news item.
 * Uses Chrome headless to screenshot an HTML template, so no extra npm packages needed.
 *
 * Usage:  node scripts/generate-og-images.mjs
 * Output: public/media/og/articles/{slug}.png
 *         public/media/og/news/{slug}.png
 */

import { execSync, spawn } from 'child_process';
import { mkdirSync, writeFileSync, unlinkSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dir  = dirname(fileURLToPath(import.meta.url));
const ROOT   = join(__dir, '..');
const OUT_A  = join(ROOT, 'public/media/og/articles');
const OUT_N  = join(ROOT, 'public/media/og/news');
const TMP    = join(ROOT, 'public/media/og/.tmp.html');

mkdirSync(OUT_A, { recursive: true });
mkdirSync(OUT_N, { recursive: true });

// ── Chrome ──────────────────────────────────────────────────────────────────
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';

function screenshot(htmlPath, outputPng) {
    execSync(
        `"${CHROME}" \
         --headless=new \
         --disable-gpu \
         --no-sandbox \
         --screenshot="${outputPng}" \
         --window-size=1200,630 \
         --hide-scrollbars \
         --default-background-color=0 \
         "file://${htmlPath}"`,
        { stdio: 'pipe' }
    );
}

// ── Colour palette ───────────────────────────────────────────────────────────
const CATEGORIES = {
    setup:         { label: 'Business Setup',   accent: '#22d3a0', bg: '#062a1f' },
    licensing:     { label: 'Licensing',         accent: '#4f8ef7', bg: '#061a2e' },
    tax:           { label: 'Tax & Zakat',       accent: '#f59e0b', bg: '#1f1200' },
    compliance:    { label: 'Compliance',        accent: '#a78bfa', bg: '#160b2e' },
    people:        { label: 'People & HR',       accent: '#fb923c', bg: '#1f0e06' },
    opportunities: { label: 'Opportunities',     accent: '#34d399', bg: '#062a1f' },
    news:          { label: 'News',              accent: '#c89b48', bg: '#1a1200' },
};

const TYPES = { guide: 'Guide', explainer: 'Explainer', brief: 'Brief' };

// ── HTML template ────────────────────────────────────────────────────────────
function html(title, category, type) {
    const { label, accent, bg } = CATEGORIES[category] || CATEGORIES.news;
    const typeLabel = TYPES[type] || '';
    // Adjust font size based on title length
    const fs = title.length > 70 ? 46 : title.length > 50 ? 52 : title.length > 35 ? 58 : 64;

    // Saudi-inspired geometric arabesque — SVG, inline
    const motif = `<svg width="460" height="460" viewBox="0 0 460 460" fill="none" xmlns="http://www.w3.org/2000/svg" style="opacity:0.07">
      <circle cx="230" cy="230" r="220" stroke="${accent}" stroke-width="1"/>
      <circle cx="230" cy="230" r="180" stroke="${accent}" stroke-width="0.8"/>
      <circle cx="230" cy="230" r="140" stroke="${accent}" stroke-width="0.6"/>
      <circle cx="230" cy="230" r="100" stroke="${accent}" stroke-width="0.5"/>
      <circle cx="230" cy="230" r="60"  stroke="${accent}" stroke-width="0.5"/>
      <!-- 8-point star -->
      <polygon points="230,10 254,100 290,20 294,112 350,50 322,134 400,106 346,172 430,172 358,220 430,268 346,268 400,334 322,306 350,390 294,348 290,440 254,360 230,450 206,360 170,440 166,348 110,390 138,306 60,334 114,268 30,268 102,220 30,172 114,172 60,106 138,134 110,50 166,112 170,20 206,100" stroke="${accent}" stroke-width="0.5" fill="none"/>
      <line x1="30" y1="230" x2="430" y2="230" stroke="${accent}" stroke-width="0.5"/>
      <line x1="230" y1="30" x2="230" y2="430" stroke="${accent}" stroke-width="0.5"/>
      <line x1="88"  y1="88"  x2="372" y2="372" stroke="${accent}" stroke-width="0.5"/>
      <line x1="372" y1="88"  x2="88"  y2="372" stroke="${accent}" stroke-width="0.5"/>
    </svg>`;

    return `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  html, body { width: 1200px; height: 630px; overflow: hidden; }
  body {
    width: 1200px;
    height: 630px;
    background: linear-gradient(145deg, #080e1a 0%, ${bg}ee 50%, #0a1020 100%);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', system-ui, sans-serif;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    padding: 56px 72px;
    position: relative;
    overflow: hidden;
  }

  /* Top accent line */
  .top-line {
    position: absolute;
    top: 0; left: 0;
    width: 100%; height: 4px;
    background: linear-gradient(90deg, ${accent} 0%, ${accent}44 50%, transparent 80%);
  }

  /* Geometric motif - top right */
  .motif {
    position: absolute;
    right: -80px;
    top: -80px;
  }

  /* Glow blob */
  .glow {
    position: absolute;
    right: 60px;
    top: 50%;
    transform: translateY(-50%);
    width: 300px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, ${accent}18 0%, transparent 70%);
    filter: blur(20px);
  }

  /* ── Header ── */
  .header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    z-index: 2;
  }

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .logo-mark {
    width: 38px;
    height: 38px;
    border-radius: 9px;
    background: ${accent};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .logo-mark-inner {
    width: 18px;
    height: 18px;
    border-radius: 50%;
    border: 3px solid rgba(0,0,0,0.5);
  }
  .logo-name {
    font-size: 22px;
    font-weight: 700;
    color: #ffffff;
    letter-spacing: -0.02em;
  }

  .badges {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .badge-type {
    font-size: 12px;
    font-weight: 600;
    color: #6b7280;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 5px 14px;
    border: 1px solid #2a2d3a;
    border-radius: 999px;
  }

  .badge-cat {
    font-size: 12px;
    font-weight: 700;
    color: ${accent};
    text-transform: uppercase;
    letter-spacing: 0.08em;
    padding: 5px 16px;
    border: 1px solid ${accent}60;
    border-radius: 999px;
    background: ${accent}18;
  }

  /* ── Title area ── */
  .body {
    flex: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding-right: 160px;
    position: relative;
    z-index: 2;
  }

  .title {
    font-size: ${fs}px;
    font-weight: 700;
    color: #ffffff;
    line-height: 1.18;
    letter-spacing: -0.025em;
  }

  /* Accent bar before title */
  .title-bar {
    width: 48px;
    height: 4px;
    background: ${accent};
    border-radius: 2px;
    margin-bottom: 24px;
  }

  /* ── Footer ── */
  .footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    z-index: 2;
  }

  .domain {
    font-size: 14px;
    color: #4b5368;
    font-weight: 500;
    letter-spacing: 0.01em;
  }

  .tagline {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;
    color: #374151;
  }

  .dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    background: ${accent};
    opacity: 0.7;
  }
</style>
</head>
<body>
  <div class="top-line"></div>
  <div class="motif">${motif}</div>
  <div class="glow"></div>

  <div class="header">
    <div class="logo">
      <div class="logo-mark"><div class="logo-mark-inner"></div></div>
      <span class="logo-name">BizPath</span>
    </div>
    <div class="badges">
      ${typeLabel ? `<span class="badge-type">${typeLabel}</span>` : ''}
      <span class="badge-cat">${label}</span>
    </div>
  </div>

  <div class="body">
    <div class="title-bar"></div>
    <div class="title">${title.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</div>
  </div>

  <div class="footer">
    <span class="domain">bizpath.org</span>
    <div class="tagline">
      <div class="dot"></div>
      Saudi Arabia Business Setup
    </div>
  </div>
</body>
</html>`;
}

// ── Load article and news data ───────────────────────────────────────────────
// We import the data directly via dynamic import of the compiled JS.
// Since the content files are ESM, we import them directly from source.
async function loadArticles() {
    const { default: en } = await import('../src/site/content/resources.en.js');
    return en.articles;
}

async function loadNews() {
    const mods = await Promise.all([
        import('../src/site/content/news.en.js'),
        import('../src/site/content/news-more.en.js'),
        import('../src/site/content/news-2027.en.js'),
        import('../src/site/content/saudi.en.js'),
        import('../src/site/content/saudi-2027.en.js'),
    ]);
    const stories = {};
    for (const mod of mods) {
        const exp = mod.default || mod;
        // news files export arrays or objects with story data
        if (Array.isArray(exp)) {
            exp.forEach(s => { if (s.slug) stories[s.slug] = s; });
        } else {
            // could be {saudiNews, saudiGuides} shape
            const vals = typeof exp === 'object' ? Object.values(exp) : [];
            vals.forEach(v => {
                if (v && typeof v === 'object' && !Array.isArray(v)) {
                    Object.entries(v).forEach(([slug, s]) => {
                        if (s && s.title) stories[slug] = { ...s, slug };
                    });
                }
            });
        }
    }
    return stories;
}

// ── Main ─────────────────────────────────────────────────────────────────────
let total = 0;
let skipped = 0;

async function generate(slug, title, category, type, outDir) {
    const out = join(outDir, `${slug}.png`);
    if (existsSync(out)) { skipped++; return; }

    const h = html(title, category, type);
    writeFileSync(TMP, h, 'utf8');
    try {
        screenshot(TMP, out);
        total++;
        process.stdout.write(`  ✓ ${slug}\n`);
    } catch (e) {
        process.stdout.write(`  ✗ ${slug}: ${e.message?.split('\n')[0]}\n`);
    }
}

async function main() {
    console.log('\n🖼  Generating OG images…\n');

    // Articles
    console.log('── Articles ──────────────────────────────');
    let articles;
    try {
        articles = await loadArticles();
    } catch (e) {
        console.error('Could not load articles:', e.message);
        articles = {};
    }

    for (const [slug, a] of Object.entries(articles)) {
        await generate(slug, a.title, a.category, a.type, OUT_A);
    }

    // News
    console.log('\n── News ──────────────────────────────────');
    let news;
    try {
        news = await loadNews();
    } catch (e) {
        console.error('Could not load news:', e.message);
        news = {};
    }

    for (const [slug, s] of Object.entries(news)) {
        const title = s.title || slug;
        await generate(slug, title, 'news', s.type || '', OUT_N);
    }

    // Clean up tmp file
    if (existsSync(TMP)) unlinkSync(TMP);

    console.log(`\n✅  Done — ${total} generated, ${skipped} already existed.\n`);
}

main().catch(e => { console.error(e); process.exit(1); });
