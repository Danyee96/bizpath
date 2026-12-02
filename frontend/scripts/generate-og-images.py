"""
Generate 1200x630 OG banner images for every article and news item.
Uses Pillow (PIL) — no extra dependencies beyond what's already installed.

Usage:  python3 scripts/generate-og-images.py
Output: public/media/og/articles/{slug}.png
        public/media/og/news/{slug}.png
"""

import sys, os, json, textwrap, subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT      = Path(__file__).parent.parent
LOGO_PATH = ROOT / "src/assets/images/logo/bizpath-logo-light.png"
MARK_PATH = ROOT / "src/assets/images/logo/bizpath-mark.png"
OUT_A     = ROOT / "public/media/og/articles"
OUT_N     = ROOT / "public/media/og/news"
OUT_A.mkdir(parents=True, exist_ok=True)
OUT_N.mkdir(parents=True, exist_ok=True)

W, H = 1200, 630

# ── Fonts ────────────────────────────────────────────────────────────────────
FONT_DIRS = [
    "/Library/Fonts/",
    "/System/Library/Fonts/Supplemental/",
    "/System/Library/Fonts/",
]

def find_font(names):
    for name in names:
        for d in FONT_DIRS:
            p = Path(d) / name
            if p.exists():
                return str(p)
    return None

BOLD_PATH   = find_font(["Arial Bold.ttf", "Georgia Bold.ttf", "DIN Alternate Bold.ttf"])
REG_PATH    = find_font(["Arial.ttf", "Helvetica.ttc", "Georgia.ttf"])

def font(path, size):
    try:
        return ImageFont.truetype(path or BOLD_PATH, size)
    except Exception:
        return ImageFont.load_default()

# ── Colour palette ───────────────────────────────────────────────────────────
PALETTE = {
    "setup":         {"label": "Business Setup",   "accent": (34,  211, 160), "dark": (6,  42,  31)},
    "licensing":     {"label": "Licensing",         "accent": (79,  142, 247), "dark": (6,  26,  46)},
    "tax":           {"label": "Tax & Zakat",       "accent": (245, 158, 11),  "dark": (31, 18,  0)},
    "compliance":    {"label": "Compliance",        "accent": (167, 139, 250), "dark": (22, 11,  46)},
    "people":        {"label": "People & HR",       "accent": (251, 146, 60),  "dark": (31, 14,  6)},
    "opportunities": {"label": "Opportunities",     "accent": (52,  211, 153), "dark": (6,  42,  31)},
    "news":          {"label": "News",              "accent": (200, 155, 72),  "dark": (26, 18,  0)},
}
DEFAULT_CAT = {"label": "BizPath", "accent": (200, 155, 72), "dark": (16, 20, 32)}

TYPES = {"guide": "Guide", "explainer": "Explainer", "brief": "Brief"}

BG_BASE  = (10, 14, 26)   # very dark navy


def hex_to_rgb(h):
    h = h.lstrip('#')
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def lerp_color(c1, c2, t):
    return tuple(int(c1[i] + (c2[i] - c1[i]) * t) for i in range(3))

# ── Draw gradient background ──────────────────────────────────────────────────
def draw_bg(img, dark_accent):
    px = img.load()
    for y in range(H):
        t = y / H
        c = lerp_color(BG_BASE, dark_accent, 0.6 * (1 - t))
        for x in range(W):
            # Slight horizontal gradient — slightly brighter on left
            tx = x / W * 0.15
            px[x, y] = lerp_color(c, BG_BASE, tx)

# ── Dot-grid background texture ──────────────────────────────────────────────
def draw_dot_grid(draw, spacing=32, alpha=8):
    """Subtle dot matrix texture for depth."""
    for y in range(spacing // 2, H, spacing):
        for x in range(spacing // 2, W, spacing):
            draw.ellipse([x, y, x + 1, y + 1], fill=(255, 255, 255, alpha))

# ── BizPath mark watermark — full brand colors, bottom-right ─────────────────
_mark_cache = None

def paste_mark_watermark(img, opacity=0.32):
    """Paste the BizPath path-mark in its brand colors as a background element."""
    global _mark_cache
    if _mark_cache is None:
        raw = Image.open(str(MARK_PATH)).convert("RGBA")
        # Scale to ~800px wide so it sweeps dramatically across the right side
        target_w = 800
        target_h = int(target_w * raw.height / raw.width)
        raw = raw.resize((target_w, target_h), Image.LANCZOS)
        # Reduce alpha to target opacity; background is already transparent
        r_ch, g_ch, b_ch, a_ch = raw.split()
        a_ch = a_ch.point(lambda p: int(p * opacity))
        _mark_cache = Image.merge("RGBA", (r_ch, g_ch, b_ch, a_ch))

    mark = _mark_cache
    # Overflow bottom-right for a cinematic sweep effect
    x_pos = W - mark.width + 120
    y_pos = H - mark.height + 100
    img.paste(mark, (x_pos, y_pos), mark)

# ── Draw decorative circles ───────────────────────────────────────────────────
def draw_circles(draw, accent):
    r, a = accent, 25  # alpha simulation via layer
    # Large faint circle top-right
    cx, cy = W - 100, -80
    for radius, opacity in [(340, 18), (270, 14), (200, 10)]:
        col = (*r, opacity)
        bbox = [cx-radius, cy-radius, cx+radius, cy+radius]
        draw.ellipse(bbox, outline=(*r, opacity), width=1)

    # Smaller inner circle
    cx2, cy2 = W - 150, 160
    draw.ellipse([cx2-80, cy2-80, cx2+80, cy2+80], outline=(*r, 30), width=1)

# ── Draw 8-point geometric star (arabesque motif) ────────────────────────────
def draw_star(draw, accent, cx=1070, cy=160, size=140):
    import math
    r = accent
    points = []
    for i in range(16):
        angle = math.pi * i / 8 - math.pi / 2
        radius = size if i % 2 == 0 else size * 0.42
        x = cx + radius * math.cos(angle)
        y = cy + radius * math.sin(angle)
        points.append((x, y))
    draw.polygon(points, outline=(*r, 20), fill=(*r, 6))

# ── Draw top accent bar ───────────────────────────────────────────────────────
def draw_accent_bar(draw, accent):
    # Gradient bar: opaque on left, fades right
    for x in range(W):
        t = x / W
        alpha = int(255 * (1 - t * t))
        col = (*accent, alpha)
        draw.line([(x, 0), (x, 4)], fill=(*accent,) if t < 0.5 else (*lerp_color(accent, BG_BASE, (t-0.5)*2),))

# ── Paste official BizPath logo ───────────────────────────────────────────────
_logo_cache = None

def paste_logo(img, x=60, y=46, logo_h=46):
    global _logo_cache
    if _logo_cache is None:
        raw = Image.open(str(LOGO_PATH)).convert("RGBA")
        # Scale to target height preserving aspect ratio (720×132 native)
        w = int(logo_h * raw.width / raw.height)
        _logo_cache = raw.resize((w, logo_h), Image.LANCZOS)
    logo = _logo_cache
    img.paste(logo, (x, y), logo)

# ── Draw badge ────────────────────────────────────────────────────────────────
def draw_badge(draw, text, x, y, accent, is_accent=False):
    f = font(BOLD_PATH, 14)
    bbox = draw.textbbox((0, 0), text, font=f)
    tw = bbox[2] - bbox[0]
    pad_x, pad_y = 18, 7
    rw = tw + pad_x * 2
    rh = 32
    if is_accent:
        draw.rounded_rectangle([x, y, x+rw, y+rh], radius=rh//2,
                                fill=(*accent, 30), outline=(*accent, 90), width=1)
        draw.text((x + pad_x, y + pad_y), text, font=f, fill=accent)
    else:
        draw.rounded_rectangle([x, y, x+rw, y+rh], radius=rh//2,
                                fill=(255,255,255,0), outline=(60, 65, 85), width=1)
        draw.text((x + pad_x, y + pad_y), text, font=f, fill=(100, 108, 130))
    return rw + 10

# ── Wrap and draw title ───────────────────────────────────────────────────────
def draw_title(draw, title, accent, max_width=820):
    if len(title) <= 35:
        size = 68
    elif len(title) <= 50:
        size = 58
    elif len(title) <= 65:
        size = 50
    elif len(title) <= 80:
        size = 44
    else:
        size = 38

    f = font(BOLD_PATH, size)

    # Wrap text to fit max_width
    words = title.split()
    lines = []
    current = ""
    for word in words:
        test = (current + " " + word).strip()
        bbox = draw.textbbox((0, 0), test, font=f)
        if bbox[2] - bbox[0] <= max_width:
            current = test
        else:
            if current:
                lines.append(current)
            current = word
    if current:
        lines.append(current)

    # Limit to 3 lines
    if len(lines) > 3:
        lines = lines[:3]
        lines[-1] = lines[-1].rstrip() + "…"

    # Draw accent bar before title
    draw.rectangle([64, 240, 112, 246], fill=accent)

    line_h = int(size * 1.22)
    y = 272
    for line in lines:
        draw.text((64, y), line, font=f, fill=(255, 255, 255))
        y += line_h

# ── Draw footer ───────────────────────────────────────────────────────────────
def draw_footer(draw, accent):
    f_domain = font(REG_PATH, 16)
    f_tag    = font(REG_PATH, 14)
    # Domain left
    draw.text((64, H - 68), "bizpath.org", font=f_domain, fill=(90, 100, 125))
    # Tagline immediately right of domain, with accent dot separator
    dot_x = 180
    draw.ellipse([dot_x, H - 62, dot_x + 5, H - 57], fill=(*accent, 180))
    draw.text((dot_x + 14, H - 66), "Saudi Arabia Business Setup", font=f_tag, fill=(75, 85, 110))

# ── Main render function ──────────────────────────────────────────────────────
def render(title, category, type_key, out_path):
    cat   = PALETTE.get(category, DEFAULT_CAT)
    accent = cat["accent"]
    dark   = cat["dark"]
    label  = cat["label"]
    type_label = TYPES.get(type_key, "")

    img  = Image.new("RGB", (W, H), BG_BASE)
    draw_bg(img, dark)

    draw = ImageDraw.Draw(img, "RGBA")

    draw_dot_grid(draw)
    paste_mark_watermark(img)

    # Re-acquire draw after pasting (pasting converts to RGB layer)
    draw = ImageDraw.Draw(img, "RGBA")

    draw_accent_bar(draw, accent)

    # Header: logo left, badges right
    paste_logo(img)
    # Badges — right-aligned
    bx = W - 64
    if type_label:
        f_tmp = font(BOLD_PATH, 14)
        bbox  = draw.textbbox((0,0), type_label, font=f_tmp)
        tw = bbox[2] - bbox[0] + 36
        bx -= tw
        draw_badge(draw, type_label, bx, 51, accent, is_accent=False)
        bx -= 10
    f_tmp = font(BOLD_PATH, 14)
    bbox  = draw.textbbox((0,0), label, font=f_tmp)
    tw = bbox[2] - bbox[0] + 36
    bx -= tw
    draw_badge(draw, label, bx, 51, accent, is_accent=True)

    draw_title(draw, title, accent)
    draw_footer(draw, accent)

    img.save(str(out_path), "PNG", optimize=True)

# ── Load content via Node.js ──────────────────────────────────────────────────
def run_node(js):
    result = subprocess.run(
        ["node", "--input-type=module"],
        input=js,
        capture_output=True,
        text=True,
        cwd=str(ROOT)
    )
    if result.returncode != 0:
        print("Node error:", result.stderr[:300])
        return None
    return result.stdout.strip()

def load_articles():
    js = """
import en from './src/site/content/resources.en.js';
const out = {};
for (const [slug, a] of Object.entries(en.articles)) {
    out[slug] = { title: a.title, category: a.category || '', type: a.type || '' };
}
console.log(JSON.stringify(out));
"""
    raw = run_node(js)
    return json.loads(raw) if raw else {}

def load_news():
    js = """
import { NEWS_SLUGS } from './src/site/slugs.js';
import newsEn from './src/site/content/news.en.js';
import newsMoreEn from './src/site/content/news-more.en.js';
import news2027En from './src/site/content/news-2027.en.js';
import * as saudi2027 from './src/site/content/saudi-2027.en.js';

const pool = {
    ...newsEn.articles,
    ...(newsMoreEn.articles || {}),
    ...(news2027En.articles || {}),
    ...(saudi2027.saudiNews || {}),
    ...(saudi2027.saudiGuides || {}),
};

const out = {};
for (const slug of NEWS_SLUGS) {
    if (pool[slug]) out[slug] = { title: pool[slug].title, category: 'news', type: pool[slug].type || '' };
}
console.log(JSON.stringify(out));
"""
    raw = run_node(js)
    return json.loads(raw) if raw else {}

# ── Entry point ───────────────────────────────────────────────────────────────
def main():
    force = "--force" in sys.argv
    total = 0
    skipped = 0

    print("\n🖼  Generating OG images…\n")

    print("── Articles ──────────────────────────────")
    articles = load_articles()
    for slug, a in articles.items():
        out = OUT_A / f"{slug}.png"
        if out.exists() and not force:
            skipped += 1
            continue
        try:
            render(a["title"], a["category"], a["type"], out)
            total += 1
            print(f"  ✓ {slug}")
        except Exception as e:
            print(f"  ✗ {slug}: {e}")

    print("\n── News ──────────────────────────────────")
    news = load_news()
    for slug, s in news.items():
        out = OUT_N / f"{slug}.png"
        if out.exists() and not force:
            skipped += 1
            continue
        try:
            render(s["title"], "news", s.get("type", ""), out)
            total += 1
            print(f"  ✓ {slug}")
        except Exception as e:
            print(f"  ✗ {slug}: {e}")

    print(f"\n✅  Done — {total} generated, {skipped} already existed.\n")

if __name__ == "__main__":
    main()
