<script setup>
// Interactive dotted globe marking BizPath's five jurisdictions, with arcs between them.
// Canvas 2D, no dependencies; animates only while visible, and renders a still frame when
// reduced motion is preferred. Drag (or swipe) to rotate.
import { onBeforeUnmount, onMounted, ref } from 'vue';
import { JURISDICTIONS } from '../config';
import { reducedMotion } from '../motion';
import { useSite } from '../i18n';

const { c } = useSite();
const canvas = ref(null);
const wrap = ref(null);

const RAD = Math.PI / 180;
const ROUTES = [
    ['united-kingdom', 'united-states'],
    ['united-states', 'british-virgin-islands'],
    ['united-kingdom', 'saudi-arabia'],
    ['saudi-arabia', 'pakistan'],
    ['united-kingdom', 'british-virgin-islands']
];

const toVec = (lat, lon) => [Math.cos(lat * RAD) * Math.sin(lon * RAD), Math.sin(lat * RAD), Math.cos(lat * RAD) * Math.cos(lon * RAD)];
const markers = JURISDICTIONS.map((j) => ({ ...j, v: toVec(j.lat, j.lon) }));
const bySlug = Object.fromEntries(markers.map((m) => [m.slug, m]));

// Evenly distributed points on a sphere (Fibonacci lattice).
const DOTS = (() => {
    const n = 1100;
    const pts = [];
    const ga = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
        const y = 1 - (i / (n - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        pts.push([Math.cos(ga * i) * r, y, Math.sin(ga * i) * r]);
    }
    return pts;
})();

function slerp(a, b, t) {
    const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const om = Math.acos(dot);
    if (om < 1e-4) return a;
    const s = Math.sin(om);
    const k1 = Math.sin((1 - t) * om) / s;
    const k2 = Math.sin(t * om) / s;
    return [a[0] * k1 + b[0] * k2, a[1] * k1 + b[1] * k2, a[2] * k1 + b[2] * k2];
}

let ctx;
let w = 0;
let h = 0;
let dpr = 1;
let yaw = -20 * RAD;
let pitch = -18 * RAD;
let velocity = 0.0018;
let raf = 0;
let visible = false;
let dragging = false;
let lastX = 0;
let lastY = 0;
let t0 = performance.now();
let io;
let ro;

function rotate([x, y, z]) {
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const x1 = x * cy + z * sy;
    const z1 = -x * sy + z * cy;
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    return [x1, y * cp - z1 * sp, y * sp + z1 * cp];
}

function resize() {
    const rect = wrap.value.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.value.width = Math.round(w * dpr);
    canvas.value.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(performance.now());
}

function draw(now) {
    if (!ctx || !w) return;
    const R = Math.min(w, h) * 0.44;
    const cx = w / 2;
    const cy = h / 2;
    const project = (v) => [cx + v[0] * R, cy - v[1] * R, v[2]];
    ctx.clearRect(0, 0, w, h);

    // Atmosphere
    const glow = ctx.createRadialGradient(cx, cy, R * 0.7, cx, cy, R * 1.25);
    glow.addColorStop(0, 'rgba(0,107,79,0.20)');
    glow.addColorStop(1, 'rgba(0,107,79,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, h);
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(246,243,236,0.12)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Dots (front hemisphere, fading toward the limb)
    for (const d of DOTS) {
        const p = rotate(d);
        if (p[2] <= 0) continue;
        const [x, y] = project(p);
        ctx.globalAlpha = 0.12 + p[2] * 0.5;
        ctx.fillStyle = '#F6F3EC';
        ctx.fillRect(x - 0.8, y - 0.8, 1.6, 1.6);
    }
    ctx.globalAlpha = 1;

    // Arcs with a travelling highlight
    const phase = ((now - t0) / 3200) % 1;
    ROUTES.forEach(([a, b], ri) => {
        const A = bySlug[a].v;
        const B = bySlug[b].v;
        const steps = 64;
        let prev = null;
        for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const s = slerp(A, B, t);
            const lift = 1 + 0.18 * Math.sin(Math.PI * t);
            const p = rotate([s[0] * lift, s[1] * lift, s[2] * lift]);
            const front = p[2] > -0.15;
            const pt = project(p);
            if (prev && front && prev.front) {
                const head = (phase + ri * 0.19) % 1;
                const dist = Math.abs(t - head);
                ctx.strokeStyle = `rgba(200,155,72,${0.28 + Math.max(0, 0.7 - dist * 6)})`;
                ctx.lineWidth = 1.3;
                ctx.beginPath();
                ctx.moveTo(prev.x, prev.y);
                ctx.lineTo(pt[0], pt[1]);
                ctx.stroke();
            }
            prev = { x: pt[0], y: pt[1], front };
        }
    });

    // Markers and codes
    ctx.font = '700 11px Inter, system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    for (const m of markers) {
        const p = rotate(m.v);
        if (p[2] <= 0.02) continue;
        const [x, y] = project(p);
        const pulse = (Math.sin(now / 600 + m.lat) + 1) / 2;
        ctx.beginPath();
        ctx.arc(x, y, 7 + pulse * 5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,155,72,${0.12 + 0.1 * (1 - pulse)})`;
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, 3.6, 0, Math.PI * 2);
        ctx.fillStyle = '#C89B48';
        ctx.fill();
        ctx.fillStyle = `rgba(246,243,236,${0.45 + p[2] * 0.55})`;
        ctx.fillText(m.code, x + 10, y);
    }
}

function loop(now) {
    raf = 0;
    if (!visible) return;
    if (!dragging) {
        yaw += velocity;
        velocity += (0.0018 - velocity) * 0.02;
    }
    draw(now);
    raf = requestAnimationFrame(loop);
}

function start() {
    if (!raf && visible && !reducedMotion()) raf = requestAnimationFrame(loop);
}

function onDown(e) {
    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.value.setPointerCapture?.(e.pointerId);
}
function onMove(e) {
    if (!dragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    velocity = dx * 0.0045;
    yaw += velocity;
    pitch = Math.max(-1.1, Math.min(1.1, pitch + dy * 0.004));
    if (reducedMotion()) draw(performance.now());
}
function onUp() {
    dragging = false;
}

onMounted(() => {
    ctx = canvas.value.getContext('2d');
    ro = new ResizeObserver(resize);
    ro.observe(wrap.value);
    io = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
    });
    io.observe(wrap.value);
    document.fonts?.ready.then(() => draw(performance.now()));
});
onBeforeUnmount(() => {
    cancelAnimationFrame(raf);
    io?.disconnect();
    ro?.disconnect();
});
</script>

<template>
    <div ref="wrap" class="bp-globe">
        <canvas
            ref="canvas"
            role="img"
            :aria-label="c.ui.globeLabel"
            @pointerdown="onDown"
            @pointermove="onMove"
            @pointerup="onUp"
            @pointercancel="onUp"
            @pointerleave="onUp"
        ></canvas>
        <span class="bp-globe__hint" aria-hidden="true">{{ c.ui.dragHint }}</span>
    </div>
</template>

<style scoped>
.bp-globe {
    position: relative;
    width: 100%;
    aspect-ratio: 1;
}

canvas {
    width: 100%;
    height: 100%;
    cursor: grab;
    touch-action: pan-y;
}

canvas:active {
    cursor: grabbing;
}

.bp-globe__hint {
    position: absolute;
    inset-inline: 0;
    bottom: 2%;
    text-align: center;
    font-size: 0.76rem;
    color: var(--on-dark-3);
}
</style>
