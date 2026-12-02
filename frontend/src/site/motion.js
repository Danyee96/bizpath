// Motion system for the public site: GSAP (ScrollTrigger, SplitText, ScrollSmoother) plus a few
// Vue directives. Every effect is skipped when the visitor prefers reduced motion, and every
// directive cleans up its triggers when its element unmounts.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { ScrollSmoother } from 'gsap/ScrollSmoother';

gsap.registerPlugin(ScrollTrigger, SplitText, ScrollSmoother);
gsap.config({ nullTargetWarn: false });
ScrollTrigger.config({ ignoreMobileResize: true });

const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
export const reducedMotion = () => reduceQuery.matches;
export const isDesktop = () => window.matchMedia('(min-width: 1024px)').matches;

let fontsPromise;
/** Line splitting must wait for web fonts, or line breaks are measured with the fallback font. */
export function fontsReady() {
    fontsPromise ??= Promise.race([document.fonts ? document.fonts.ready : Promise.resolve(), new Promise((r) => setTimeout(r, 1500))]);
    return fontsPromise;
}

let markReady;
/** Resolves once the smoother (if any) exists — ScrollTriggers must be created after it. */
export const motionReady = new Promise((resolve) => (markReady = resolve));

export let smoother = null;

export function initSmoother() {
    const fine = window.matchMedia('(pointer: fine)').matches;
    if (!reducedMotion() && fine && isDesktop()) {
        smoother = ScrollSmoother.create({
            wrapper: '#bp-smooth-wrapper',
            content: '#bp-smooth-content',
            smooth: 0.45,
            effects: false,
            smoothTouch: false
        });
    }
    markReady();
}

export function scrollToY(y, smooth = false) {
    if (smoother) smoother.scrollTo(y, smooth);
    else window.scrollTo({ top: y, behavior: smooth && !reducedMotion() ? 'smooth' : 'auto' });
}

export function scrollToElement(el, offset = 0) {
    if (!el) return;
    if (smoother) {
        smoother.scrollTo(el, true, `top ${offset}px`);
    } else {
        const top = el.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: reducedMotion() ? 'auto' : 'smooth' });
    }
}

export function pauseScroll(paused) {
    if (smoother) smoother.paused(paused);
    document.documentElement.classList.toggle('bp-scroll-locked', paused);
}

export function refreshTriggers() {
    requestAnimationFrame(() => ScrollTrigger.refresh());
}

function opts(value) {
    return typeof value === 'number' ? { delay: value } : value || {};
}

function later(el, build) {
    const ctx = gsap.context(() => {});
    el._bpCtx = ctx;
    Promise.all([motionReady, build.needsFonts ? fontsReady() : null]).then(() => {
        if (el.isConnected && el._bpCtx === ctx) ctx.add(() => build(el));
    });
}

function cleanup(el) {
    el.classList.remove('bp-split');
    el._bpSplit?.revert();
    el._bpCtx?.revert();
    el._bpSplit = el._bpCtx = null;
}

const pendingReveals = new WeakMap();
let revealObserver;

function observeReveal(target, reveal) {
    revealObserver ??= new IntersectionObserver(
        (entries) => {
            const groups = new Map();
            for (const { target, isIntersecting } of entries) {
                const reveal = pendingReveals.get(target);
                if (!isIntersecting || !reveal) continue;
                if (!groups.has(reveal)) groups.set(reveal, []);
                groups.get(reveal).push(target);
            }
            for (const [reveal, targets] of groups) reveal(targets);
        },
        { rootMargin: '0px 0px -36px 0px' }
    );
    pendingReveals.set(target, reveal);
    revealObserver.observe(target);
}

function stopObservingReveal(target) {
    pendingReveals.delete(target);
    revealObserver?.unobserve(target);
}

/** v-reveal — a one-time entrance, staggered among the children entering together. */
export const vReveal = {
    mounted(el, { value, modifiers }) {
        if (reducedMotion()) return;
        const o = opts(value);
        const targets = modifiers.children ? Array.from(el.children) : [el];
        const instant = modifiers.now || o.now;
        const touch = window.matchMedia('(pointer: coarse)').matches;
        const distance = o.y ?? 20;
        const ctx = gsap.context(() => gsap.set(targets, { opacity: 0, y: touch ? distance * 0.6 : distance }));
        const animations = new Map();

        function reveal(visible) {
            const due = new Set(visible);
            // DOM order follows reading order in both languages, regardless of observer delivery order.
            const entering = targets.filter((target) => due.has(target));
            ctx.add(() => {
                entering.forEach((target, i) => {
                    stopObservingReveal(target);
                    if (!target.isConnected) return;
                    const stagger = Math.min(i * (o.stagger ?? 0.055), 0.18);
                    const tween = gsap.to(target, {
                        opacity: 1,
                        y: 0,
                        duration: o.duration ?? 0.65,
                        ease: 'power3.out',
                        delay: (o.delay ?? 0) + stagger,
                        clearProps: 'opacity,transform',
                        onComplete: () => animations.delete(target)
                    });
                    animations.set(target, tween);
                });
            });
        }

        function onFocus(event) {
            const target = targets.find((target) => target.contains(event.target));
            if (!target || !(pendingReveals.has(target) || animations.has(target))) return;
            stopObservingReveal(target);
            animations.get(target)?.kill();
            animations.delete(target);
            ctx.add(() => gsap.set(target, { clearProps: 'opacity,transform' }));
        }

        if (instant) reveal(targets);
        else targets.forEach((target) => observeReveal(target, reveal));
        el.addEventListener('focusin', onFocus);
        el._bpRevealCleanup = () => {
            el.removeEventListener('focusin', onFocus);
            targets.forEach(stopObservingReveal);
            ctx.revert();
        };
    },
    unmounted(el) {
        el._bpRevealCleanup?.();
    }
};

/** v-lines — masked line-by-line headline reveal (lines only, so Arabic shaping is never broken). */
export const vLines = {
    mounted(el, { value, modifiers }) {
        if (reducedMotion()) return;
        const o = opts(value);
        el.style.opacity = '0';
        const build = () => {
            el.classList.add('bp-split');
            el._bpSplit = SplitText.create(el, {
                type: 'lines',
                mask: 'lines',
                linesClass: 'bp-line',
                autoSplit: true,
                onSplit(self) {
                    el.style.opacity = '';
                    return gsap.from(self.lines, {
                        yPercent: 104,
                        duration: o.duration ?? 0.85,
                        ease: 'power4.out',
                        stagger: o.stagger ?? 0.065,
                        delay: o.delay ?? 0,
                        scrollTrigger: modifiers.now || o.now ? undefined : { trigger: el, start: o.start ?? 'top 92%', once: true }
                    });
                }
            });
        };
        build.needsFonts = true;
        later(el, build);
    },
    unmounted: cleanup
};

/** v-scrub-words — words brighten one by one as the paragraph scrolls through the viewport. */
export const vScrubWords = {
    mounted(el) {
        if (reducedMotion()) return;
        const build = () => {
            el._bpSplit = SplitText.create(el, {
                type: 'words',
                wordsClass: 'bp-word',
                autoSplit: true,
                onSplit(self) {
                    return gsap.fromTo(
                        self.words,
                        { opacity: 0.7 },
                        {
                            opacity: 1,
                            ease: 'none',
                            stagger: 0.1,
                            scrollTrigger: { trigger: el, start: 'top 88%', end: 'bottom 62%', scrub: true }
                        }
                    );
                }
            });
        };
        build.needsFonts = true;
        later(el, build);
    },
    unmounted: cleanup
};

/** v-parallax — let the hero photograph drift behind its copy as the section scrolls away. */
export const vParallax = {
    mounted(el, { value }) {
        if (reducedMotion() || !window.matchMedia('(pointer: fine)').matches) return;
        const hero = el.closest('[data-hero]');
        if (!hero) return;
        const distance = typeof value === 'number' ? value : 5;
        later(el, () => {
            gsap.to(el, {
                yPercent: distance,
                ease: 'none',
                scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
            });
        });
    },
    unmounted: cleanup
};

/** v-clip — image frame opens from an inset rectangle while the image settles from a zoom. */
export const vClip = {
    mounted(el, { value }) {
        if (reducedMotion()) return;
        const o = opts(value);
        const img = el.querySelector('img');
        gsap.set(el, { clipPath: 'inset(14% 12% 14% 12% round 28px)' });
        if (img) gsap.set(img, { scale: 1.25 });
        later(el, () => {
            const st = { trigger: el, start: o.start ?? 'top 85%', once: true };
            gsap.to(el, { clipPath: 'inset(0% 0% 0% 0% round 28px)', duration: 1.6, ease: 'expo.out', delay: o.delay ?? 0, scrollTrigger: st });
            if (img) gsap.to(img, { scale: 1, duration: 2, ease: 'expo.out', delay: o.delay ?? 0, scrollTrigger: { ...st } });
        });
    },
    unmounted: cleanup
};

// Stroke drawing ---------------------------------------------------------------
// A draw-on animates stroke-dashoffset from the stroke's length to 0. The line art is drawn with
// `vector-effect: non-scaling-stroke`, and browsers disagree on how that combines with the
// `pathLength` attribute: some measure the dash in screen pixels and ignore pathLength, so a
// "length 1" dash becomes a 1px dot pattern that flickers instead of drawing. So the length is
// measured instead, in the units the dash uses (screen pixels for non-scaling strokes, user units
// otherwise), at the moment the drawing plays, when layout has settled. pathLength is dropped.

function strokeLength(p) {
    let len = 0;
    try {
        len = p.getTotalLength();
    } catch {
        len = 0;
    }
    if (!len) return 2000;
    if (getComputedStyle(p).vectorEffect === 'non-scaling-stroke') {
        const svg = p.ownerSVGElement;
        const vb = svg?.viewBox?.baseVal;
        const box = svg?.getBoundingClientRect();
        if (vb?.width && vb?.height && box?.width) len *= Math.max(box.width / vb.width, box.height / vb.height);
        else len *= 4;
    }
    // A little over the true length, so no sliver of the stroke shows before it starts.
    return Math.ceil(len * 1.04 + 2);
}

/** Hides strokes until drawStrokes plays them (no dash yet: round caps would leave dots). */
export function hideStrokes(paths) {
    gsap.set(paths, { visibility: 'hidden' });
}

/** Measures each stroke and draws it on; returns the tween (add it to a timeline if needed). */
export function drawStrokes(paths, vars = {}) {
    const list = Array.from(paths);
    list.forEach((p) => {
        p.removeAttribute('pathLength');
        const len = strokeLength(p);
        gsap.set(p, { strokeDasharray: `${len} ${len}`, strokeDashoffset: len, visibility: 'visible' });
    });
    return gsap.to(list, {
        strokeDashoffset: 0,
        duration: 1.6,
        ease: 'power2.inOut',
        stagger: 0.1,
        ...vars,
        // Drop the dash once drawn: the finished art renders exactly as it would unanimated.
        onComplete() {
            gsap.set(list, { clearProps: 'strokeDasharray,strokeDashoffset,visibility' });
            vars.onComplete?.();
        }
    });
}

let drawObserver;
const pendingDraws = new WeakMap();

/** v-draw — draws an SVG's .bp-draw strokes (or, with { all: true }, every shape) as it comes into view. */
export const vDraw = {
    mounted(el, { value, modifiers }) {
        const o = opts(value);
        if (reducedMotion() || o.off) return;
        const paths = Array.from(el.querySelectorAll(o.all ? 'path, circle, rect, line, polyline, polygon, ellipse' : '.bp-draw'));
        if (!paths.length) return;
        const ctx = gsap.context(() => hideStrokes(paths));
        el._bpCtx = ctx;

        const play = () => {
            if (!el.isConnected || el._bpCtx !== ctx) return;
            ctx.add(() => drawStrokes(paths, { duration: o.duration ?? 2.2, stagger: o.stagger ?? 0.12, delay: o.delay ?? 0 }));
        };

        if (modifiers.now || o.now) {
            motionReady.then(play);
            return;
        }
        // An observer (not a ScrollTrigger) so drawings inside horizontal galleries play when
        // they are swiped into view, not merely when the page scrolls past them.
        drawObserver ??= new IntersectionObserver(
            (entries) => {
                for (const { target, isIntersecting } of entries) {
                    if (!isIntersecting) continue;
                    const run = pendingDraws.get(target);
                    pendingDraws.delete(target);
                    drawObserver.unobserve(target);
                    run?.();
                }
            },
            { rootMargin: '0px 0px -12% 0px', threshold: 0.2 }
        );
        pendingDraws.set(el, play);
        drawObserver.observe(el);
    },
    unmounted(el) {
        pendingDraws.delete(el);
        drawObserver?.unobserve(el);
        cleanup(el);
    }
};

export const directives = {
    reveal: vReveal,
    lines: vLines,
    'scrub-words': vScrubWords,
    parallax: vParallax,
    clip: vClip,
    draw: vDraw
};

export { gsap, ScrollTrigger, SplitText };
