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

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let rafId = 0;
        let isVisible = true;
        let isPageVisible = !document.hidden;
        let nodes: Node[] = [];
        let rings: HexRing[] = [];
        const pointer = { x: -9999, y: -9999, active: false };

        const initScene = () => {
            const rect = parent.getBoundingClientRect();
            width = Math.max(1, Math.floor(rect.width));
            height = Math.max(1, Math.floor(rect.height));
            dpr = Math.min(window.devicePixelRatio || 1, 2);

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

            // Subtle interactive spotlight around pointer
            if (pointer.active) {
                const glow = ctx.createRadialGradient(
                    pointer.x,
                    pointer.y,
                    0,
                    pointer.x,
                    pointer.y,
                    190
                );
                glow.addColorStop(0, "rgba(147, 197, 253, 0.18)");
                glow.addColorStop(0.45, "rgba(110, 231, 183, 0.07)");
                glow.addColorStop(1, "rgba(76, 110, 245, 0)");
                ctx.fillStyle = glow;
                ctx.fillRect(0, 0, width, height);
            }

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

                // Luminous bond lines to mouse cursor
                if (pointer.active) {
                    const dx = a.x - pointer.x;
                    const dy = a.y - pointer.y;
                    const d = Math.sqrt(dx * dx + dy * dy);
                    if (d < 165) {
                        const opacity = (1 - d / 165) * 0.42;
                        ctx.strokeStyle = `rgba(110, 231, 183, ${opacity})`;
                        ctx.beginPath();
                        ctx.moveTo(a.x, a.y);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.stroke();
                    }
                }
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
            drawFrame(time);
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
            if (e.pointerType !== "mouse") return;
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

        const resizeObserver = new ResizeObserver(() => {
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
            className="pointer-events-none absolute inset-0 h-full w-full"
        />
    );
}
