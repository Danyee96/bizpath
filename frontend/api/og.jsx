// Vercel Edge Function — generates a 1200×630 OG image for every article and news page.
// URL: /api/og?t=Article+Title&c=setup&tp=guide&lang=en
// All params are optional; the function never throws, returning the brand default on any error.
import { ImageResponse } from '@vercel/og';

export const config = { runtime: 'edge' };

const CATEGORY_META = {
    setup:       { label: 'Business Setup',  accent: '#22d3a0' },
    licensing:   { label: 'Licensing',        accent: '#4f8ef7' },
    tax:         { label: 'Tax & Zakat',      accent: '#f59e0b' },
    compliance:  { label: 'Compliance',       accent: '#a78bfa' },
    people:      { label: 'People & HR',      accent: '#fb923c' },
    opportunities:{ label: 'Opportunities',   accent: '#34d399' },
    news:        { label: 'News',             accent: '#c89b48' },
};

const DEFAULT_ACCENT = '#c89b48'; // BizPath gold

function truncate(str, max) {
    if (!str) return '';
    return str.length > max ? str.slice(0, max - 1) + '…' : str;
}

export default function handler(request) {
    try {
        const { searchParams } = new URL(request.url);
        const title    = truncate(searchParams.get('t')  || 'BizPath', 90);
        const category = searchParams.get('c') || '';
        const type     = searchParams.get('tp') || '';

        const meta   = CATEGORY_META[category] || {};
        const accent = meta.accent || DEFAULT_ACCENT;
        const badge  = meta.label  || 'BizPath';
        const typeLabel = type === 'guide' ? 'Guide' : type === 'explainer' ? 'Explainer' : type === 'brief' ? 'Brief' : '';

        const fontSize = title.length > 60 ? 44 : title.length > 40 ? 50 : 58;

        return new ImageResponse(
            <div
                style={{
                    width: '1200px',
                    height: '630px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    padding: '64px 72px',
                    background: 'linear-gradient(135deg, #0a0f1e 0%, #0f1a2e 55%, #111827 100%)',
                    fontFamily: 'system-ui, -apple-system, sans-serif',
                    position: 'relative',
                    overflow: 'hidden',
                }}
            >
                {/* Decorative accent bar */}
                <div style={{
                    position: 'absolute',
                    top: 0, left: 0,
                    width: '100%',
                    height: '5px',
                    background: `linear-gradient(90deg, ${accent} 0%, transparent 70%)`,
                }} />

                {/* Decorative circle */}
                <div style={{
                    position: 'absolute',
                    right: '-80px',
                    top: '-80px',
                    width: '420px',
                    height: '420px',
                    borderRadius: '50%',
                    border: `1px solid ${accent}22`,
                    background: `radial-gradient(circle, ${accent}08 0%, transparent 70%)`,
                }} />
                <div style={{
                    position: 'absolute',
                    right: '20px',
                    top: '20px',
                    width: '280px',
                    height: '280px',
                    borderRadius: '50%',
                    border: `1px solid ${accent}15`,
                }} />

                {/* Header: logo + badge */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    {/* BizPath wordmark */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <div style={{
                            width: '36px',
                            height: '36px',
                            borderRadius: '8px',
                            background: accent,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                        }}>
                            <div style={{
                                width: '18px',
                                height: '18px',
                                borderRadius: '50%',
                                border: '3px solid #0f1a2e',
                            }} />
                        </div>
                        <span style={{ fontSize: '24px', fontWeight: '700', color: '#ffffff', letterSpacing: '-0.02em' }}>
                            BizPath
                        </span>
                    </div>

                    {/* Badge */}
                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                        {typeLabel && (
                            <div style={{
                                fontSize: '13px',
                                fontWeight: '600',
                                color: '#8b8fa8',
                                textTransform: 'uppercase',
                                letterSpacing: '0.08em',
                                padding: '6px 14px',
                                border: '1px solid #2a2d3a',
                                borderRadius: '999px',
                            }}>
                                {typeLabel}
                            </div>
                        )}
                        <div style={{
                            fontSize: '13px',
                            fontWeight: '700',
                            color: accent,
                            textTransform: 'uppercase',
                            letterSpacing: '0.08em',
                            padding: '6px 16px',
                            border: `1px solid ${accent}50`,
                            borderRadius: '999px',
                            background: `${accent}12`,
                        }}>
                            {badge}
                        </div>
                    </div>
                </div>

                {/* Title */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '16px',
                    flex: 1,
                    justifyContent: 'center',
                    paddingRight: '120px',
                }}>
                    <div style={{
                        fontSize: `${fontSize}px`,
                        fontWeight: '700',
                        color: '#ffffff',
                        lineHeight: '1.2',
                        letterSpacing: '-0.02em',
                    }}>
                        {title}
                    </div>
                </div>

                {/* Footer */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}>
                    <div style={{
                        fontSize: '15px',
                        color: '#5a5f78',
                        fontWeight: '500',
                    }}>
                        bizpath.org
                    </div>
                    <div style={{
                        fontSize: '14px',
                        color: '#3a3f52',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                    }}>
                        <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: accent }} />
                        Saudi Arabia Business Setup
                    </div>
                </div>
            </div>,
            { width: 1200, height: 630 }
        );
    } catch {
        // Return a plain fallback so the function never 500s
        return new ImageResponse(
            <div style={{ width: '1200px', height: '630px', background: '#0f1117', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ color: '#c89b48', fontSize: '48px', fontWeight: '700' }}>BizPath</span>
            </div>,
            { width: 1200, height: 630 }
        );
    }
}
