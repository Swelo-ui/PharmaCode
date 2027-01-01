"use client";

import Link from "next/link";
import type { ComponentProps, PointerEvent } from "react";
import motion from "./StudyMotion.module.css";

function reset({ currentTarget }: PointerEvent<HTMLAnchorElement>) {
    for (const key of ["pull-x", "pull-y", "tilt-x", "tilt-y", "light-x", "light-y"]) currentTarget.style.removeProperty(`--${key}`);
}

function attract(event: PointerEvent<HTMLAnchorElement>) {
    if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    const { currentTarget: link, clientX, clientY } = event;
    const rect = link.getBoundingClientRect();
    const x = (clientX - rect.left) / rect.width;
    const y = (clientY - rect.top) / rect.height;
    link.style.setProperty("--pull-x", `${6 * (x - .5)}px`);
    link.style.setProperty("--pull-y", `${6 * (y - .5)}px`);
    link.style.setProperty("--tilt-x", `${5 * (.5 - y)}deg`);
    link.style.setProperty("--tilt-y", `${5 * (x - .5)}deg`);
    link.style.setProperty("--light-x", `${x * 100}%`);
    link.style.setProperty("--light-y", `${y * 100}%`);
}

export function MagneticLink({ className, ...props }: ComponentProps<typeof Link>) {
    return <Link {...props} className={`${motion.card} ${className}`} onPointerMove={attract}
        onPointerLeave={reset} onPointerCancel={reset} />;
}
