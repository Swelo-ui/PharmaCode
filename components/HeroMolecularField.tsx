"use client";

import { useEffect, useRef } from "react";

interface Node {
    x: number;
    y: number;
    vx: number;
    vy: number;
    r: number;
    color: string;
    alpha: number;
    pulsePhase: number;
}

interface HexRing {
    x: number;
    y: number;
    size: number;
    angle: number;
    rotSpeed: number;
    vx: number;
    vy: number;
    alpha: number;
}

const BRAND = ["#93C5FD", "#6EE7B7", "#FCA5A5"];
const NODE_COLORS = ["#93C5FD", "#6EE7B7", "#C7D2FE", "#BAE6FD"];

export function HeroMolecularField() {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const parent = canvas.parentElement;
        if (!parent) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Touch devices animate a single composited layer instead of redrawing the full canvas.
        const preference = window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)");
        let reducedMotion = preference.matches;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let rafId = 0;
        let isVisible = true;
        let isPageVisible = !document.hidden;
        let nodes: Node[] = [];
        let rings: HexRing[] = [];
        const pointer = { x: -9999, y: -9999, active: false };

        let strength = 0;
        let rotation = 0;
        let lastMove = 0;
        let lastFrame = 0;

        const initScene = () => {
            const rect = parent.getBoundingClientRect();
            width = Math.max(1, Math.floor(rect.width));
            height = Math.max(1, Math.floor(rect.height));
            dpr = Math.min(window.devicePixelRatio || 1, reducedMotion ? 1 : 1.5);

            canvas.width = Math.floor(width * dpr);
            canvas.height = Math.floor(height * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            const isMobile = width < 640;
            const nodeCount = isMobile ? 22 : Math.min(54, Math.max(36, Math.floor((width * height) / 17000)));
            const ringCount = isMobile ? 3 : 6;

            nodes = Array.from({ length: nodeCount }, (_, i) => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * (isMobile ? 0.24 : 0.34),
                vy: (Math.random() - 0.5) * (isMobile ? 0.24 : 0.34),
                r: i % 5 === 0 ? 2.6 : 1.5 + Math.random() * 1.1,
                color: NODE_COLORS[i % NODE_COLORS.length],
                alpha: 0.35 + Math.random() * 0.45,
                pulsePhase: Math.random() * Math.PI * 2,
            }));

            rings = Array.from({ length: ringCount }, (_, i) => ({
                x: ((i + 0.5) / ringCount) * width + (Math.random() - 0.5) * 90,
                y: height * (0.18 + Math.random() * 0.64),
                size: isMobile ? 24 + Math.random() * 16 : 34 + Math.random() * 28,
                angle: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() > 0.5 ? 1 : -1) * (0.0008 + Math.random() * 0.0012),
                vx: (Math.random() - 0.5) * 0.14,
                vy: (Math.random() - 0.5) * 0.12,
                alpha: 0.055 + Math.random() * 0.05,
            }));
        };

        const drawHexagon = (ring: HexRing) => {
            ctx.save();
            ctx.translate(ring.x, ring.y);
            ctx.rotate(ring.angle);
            ctx.beginPath();
            for (let i = 0; i < 6; i++) {
                const a = (Math.PI / 3) * i;
                const px = Math.cos(a) * ring.size;
                const py = Math.sin(a) * ring.size;
                if (i === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.strokeStyle = `rgba(147, 197, 253, ${ring.alpha})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();

            // Inner benzene ring circle
            ctx.beginPath();
            ctx.arc(0, 0, ring.size * 0.58, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(110, 231, 183, ${ring.alpha * 0.72})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
            ctx.restore();
        };

        const drawFrame = (time: number) => {
            ctx.clearRect(0, 0, width, height);

            const elapsed = Math.min(50, time - lastFrame);
            lastFrame = time;
            strength = Math.max(0, Math.min(1, strength + elapsed / (pointer.active ? 180 : -350)));
            const motion = Math.max(0, 1 - (time - lastMove) / 360);
            rotation += motion * elapsed * 0.002;
            const radius = 18 + 9 * strength;

            // Faint drifting benzene hexagons
            for (const ring of rings) {
                if (!reducedMotion) {
                    ring.x += ring.vx;
                    ring.y += ring.vy;
                    ring.angle += ring.rotSpeed;
                    if (ring.x < -ring.size * 2) ring.x = width + ring.size;
                    if (ring.x > width + ring.size * 2) ring.x = -ring.size;
                    if (ring.y < -ring.size * 2) ring.y = height + ring.size;
                    if (ring.y > height + ring.size * 2) ring.y = -ring.size;
                }
                drawHexagon(ring);
            }

            // Move nodes
            for (const n of nodes) {
                if (!reducedMotion) {
                    n.x += n.vx;
                    n.y += n.vy;
                    if (n.x < 0 || n.x > width) n.vx *= -1;
                    if (n.y < 0 || n.y > height) n.vy *= -1;
                    n.x = Math.max(0, Math.min(width, n.x));
                    n.y = Math.max(0, Math.min(height, n.y));
                }
            }

            // Molecular bond links
            const maxDist = width < 640 ? 95 : 132;
            const maxDistSq = maxDist * maxDist;
            ctx.lineWidth = 0.85;

            for (let i = 0; i < nodes.length; i++) {
                const a = nodes[i];
                for (let j = i + 1; j < nodes.length; j++) {
                    const b = nodes[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const dSq = dx * dx + dy * dy;
                    if (dSq < maxDistSq) {
                        const opacity = (1 - Math.sqrt(dSq) / maxDist) * 0.24;
                        ctx.strokeStyle = `rgba(199, 210, 254, ${opacity})`;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        ctx.stroke();
                    }
                }

                // Pull nearby particles visually toward the closest bond, without changing their drift.
                if (strength > 0) {
                    const dx = a.x - pointer.x;
                    const dy = a.y - pointer.y;
                    const distance = Math.hypot(dx, dy);
                    if (distance >= 150) continue;
                    const step = Math.PI / 3;
                    const vertex = Math.round((Math.atan2(dy, dx) - rotation) / step);
                    const angle = rotation + vertex * step;
                    const x = pointer.x + radius * Math.cos(angle);
                    const y = pointer.y + radius * Math.sin(angle);
                    const pull = (1 - distance / 150) * strength;
                    ctx.strokeStyle = BRAND[(vertex + 6) % 3];
                    ctx.globalAlpha = pull * 0.65;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(x, y);
                    ctx.stroke();
                    ctx.fillStyle = ctx.strokeStyle;
                    ctx.beginPath();
                    ctx.arc(a.x + (x - a.x) * pull, a.y + (y - a.y) * pull, 2, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.globalAlpha = 1;
                }
            }

            if (strength > 0) {
                ctx.save();
                ctx.translate(pointer.x, pointer.y);
                ctx.rotate(rotation);
                ctx.globalAlpha = strength;
                ctx.strokeStyle = "rgba(219,234,254,0.58)";
                ctx.lineWidth = 1.25;
                ctx.beginPath();
                for (let i = 0; i < 6; i++) {
                    const angle = i * Math.PI / 3;
                    ctx.lineTo(radius * Math.cos(angle), radius * Math.sin(angle));
                }
                ctx.closePath();
                ctx.stroke();
                for (const color of BRAND) {
                    ctx.fillStyle = color;
                    ctx.beginPath();
                    ctx.arc(radius, 0, 3.5, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.rotate(2 * Math.PI / 3);
                }
                ctx.restore();
            }

            // Glowing molecular nodes
            for (const n of nodes) {
                const pulse = reducedMotion ? 1 : 0.82 + 0.24 * Math.sin(time * 0.0018 + n.pulsePhase);
                ctx.beginPath();
                ctx.arc(n.x, n.y, n.r * pulse, 0, Math.PI * 2);
                ctx.fillStyle = n.color;
                ctx.globalAlpha = n.alpha * pulse;
                ctx.fill();
            }
            ctx.globalAlpha = 1;
        };

        const tick = (time: number) => {
            if (!isVisible || !isPageVisible || reducedMotion) {
                rafId = 0;
                return;
            }
            if (time - lastFrame >= 1000 / 45) drawFrame(time);
            rafId = window.requestAnimationFrame(tick);
        };

        const startLoop = () => {
            if (!reducedMotion && isVisible && isPageVisible && !rafId) {
                rafId = window.requestAnimationFrame(tick);
            }
        };

        const stopLoop = () => {
            if (rafId) {
                window.cancelAnimationFrame(rafId);
                rafId = 0;
            }
        };

        const handlePointerMove = (e: PointerEvent) => {
            if (reducedMotion || e.pointerType !== "mouse") return;
            lastMove = performance.now();
            const rect = parent.getBoundingClientRect();
            pointer.x = e.clientX - rect.left;
            pointer.y = e.clientY - rect.top;
            pointer.active = true;
        };

        const handlePointerLeave = () => {
            pointer.active = false;
        };

        const handleVisibility = () => {
            isPageVisible = !document.hidden;
            if (isPageVisible) startLoop();
            else stopLoop();
        };

        const syncMotion = () => {
            reducedMotion = preference.matches;
            pointer.active = false;
            strength = 0;
            if (reducedMotion) stopLoop();
            else startLoop();
            initScene();
            drawFrame(performance.now());
        };
        preference.addEventListener("change", syncMotion);
        const resizeObserver = new ResizeObserver(() => {
            if (parent.clientWidth === width && parent.clientHeight === height) return;
            initScene();
            if (reducedMotion) drawFrame(0);
        });

        const intersectionObserver = new IntersectionObserver(
            (entries) => {
                isVisible = Boolean(entries[0]?.isIntersecting);
                if (isVisible) startLoop();
                else stopLoop();
            },
            { threshold: 0.05 }
        );

        initScene();
        drawFrame(0);
        startLoop();

        resizeObserver.observe(parent);
        intersectionObserver.observe(parent);
        parent.addEventListener("pointermove", handlePointerMove, { passive: true });
        parent.addEventListener("pointerleave", handlePointerLeave, { passive: true });
        document.addEventListener("visibilitychange", handleVisibility);

        return () => {
            stopLoop();
            preference.removeEventListener("change", syncMotion);
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            parent.removeEventListener("pointermove", handlePointerMove);
            parent.removeEventListener("pointerleave", handlePointerLeave);
            document.removeEventListener("visibilitychange", handleVisibility);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="hero-molecules pointer-events-none absolute inset-0 h-full w-full"
        />
    );
}
