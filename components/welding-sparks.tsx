
"use client";

import { useEffect, useRef } from "react";

interface Spark {
    x: number;
    y: number;
    vx: number;
    vy: number;
    life: number;
    maxLife: number;
    size: number;
    length: number;
}

export default function WeldingSparks() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;

        if (!canvas) return;

        const container = canvas.parentElement;
        const ctx = canvas.getContext("2d");

        if (!container || !ctx) return;

        if (
            window.matchMedia("(prefers-reduced-motion: reduce)")
                .matches
        ) {
            return;
        }

        let width = 0;
        let height = 0;
        let animationId = 0;
        let visible = true;

        let lastX: number | null = null;
        let lastY: number | null = null;

        const sparks: Spark[] = [];

        /* RESIZE CANVAS */

        const resize = () => {
            const rect = canvas.getBoundingClientRect();

            width = rect.width;
            height = rect.height;

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                2,
                4096 / Math.max(width, height, 1)
            );

            canvas.width = Math.max(
                1,
                Math.round(width * dpr)
            );

            canvas.height = Math.max(
                1,
                Math.round(height * dpr)
            );

            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        /* CREATE WELDING SPARKS */

        const createSparks = (
            x: number,
            y: number,
            dx: number,
            dy: number,
            count: number
        ) => {
            const maxSparks = width < 768 ? 180 : 450;

            for (let i = 0; i < count; i++) {
                const angle = Math.random() * Math.PI * 2;

                const speed = 1 + Math.random() * 5;

                const life = 25 + Math.random() * 55;

                sparks.push({
                    x,
                    y,

                    vx:
                        Math.cos(angle) * speed -
                        Math.max(-30, Math.min(30, dx)) * 0.15,

                    vy:
                        Math.sin(angle) * speed -
                        Math.max(-30, Math.min(30, dy)) * 0.15 -
                        1.5,

                    life,
                    maxLife: life,

                    size: 0.5 + Math.random() * 1.4,

                    length: 4 + Math.random() * 14,
                });
            }

            if (sparks.length > maxSparks) {
                sparks.splice(
                    0,
                    sparks.length - maxSparks
                );
            }
        };

        /* CURSOR INTERACTION */

        const handlePointerMove = (
            event: PointerEvent
        ) => {
            const rect = canvas.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const dx = lastX === null ? 0 : x - lastX;
            const dy = lastY === null ? 0 : y - lastY;

            const speed = Math.hypot(dx, dy);

            const count = Math.min(
                18,
                3 + Math.floor(speed / 3)
            );

            createSparks(x, y, dx, dy, count);

            lastX = x;
            lastY = y;
        };

        const handlePointerLeave = () => {
            lastX = null;
            lastY = null;
        };

        /* ANIMATION */

        const animate = () => {
            animationId = requestAnimationFrame(animate);

            if (!visible || document.hidden) return;

            ctx.clearRect(0, 0, width, height);

            /* SUBTLE AMBIENT SPARKS */

            if (
                lastX === null &&
                Math.random() < 0.12
            ) {
                createSparks(
                    Math.random() * width,
                    Math.random() * height,
                    0,
                    5,
                    1
                );
            }

            /* UPDATE PARTICLES */

            for (let i = sparks.length - 1; i >= 0; i--) {
                const spark = sparks[i];

                spark.x += spark.vx;
                spark.y += spark.vy;

                /* GRAVITY */

                spark.vy += 0.055;

                /* AIR RESISTANCE */

                spark.vx *= 0.985;
                spark.vy *= 0.99;

                spark.life -= 1;

                if (
                    spark.life <= 0 ||
                    spark.x < -30 ||
                    spark.x > width + 30 ||
                    spark.y < -30 ||
                    spark.y > height + 30
                ) {
                    sparks.splice(i, 1);
                    continue;
                }

                const opacity = Math.max(
                    0,
                    spark.life / spark.maxLife
                );

                const speed =
                    Math.hypot(spark.vx, spark.vy) || 1;

                const tailX =
                    spark.x -
                    (spark.vx / speed) * spark.length;

                const tailY =
                    spark.y -
                    (spark.vy / speed) * spark.length;

                const gradient = ctx.createLinearGradient(
                    spark.x,
                    spark.y,
                    tailX,
                    tailY
                );

                gradient.addColorStop(
                    0,
                    `rgba(255, 250, 210, ${opacity})`
                );

                gradient.addColorStop(
                    0.25,
                    `rgba(255, 190, 65, ${opacity})`
                );

                gradient.addColorStop(
                    0.65,
                    `rgba(255, 110, 20, ${opacity * 0.5})`
                );

                gradient.addColorStop(
                    1,
                    "rgba(255, 70, 0, 0)"
                );

                /* GLOWING SPARK TRAIL */

                ctx.beginPath();

                ctx.strokeStyle = gradient;
                ctx.lineWidth = spark.size;
                ctx.lineCap = "round";

                ctx.shadowColor =
                    "rgba(255, 145, 30, 0.85)";

                ctx.shadowBlur = 9;

                ctx.moveTo(spark.x, spark.y);
                ctx.lineTo(tailX, tailY);

                ctx.stroke();

                /* BRIGHT SPARK HEAD */

                ctx.beginPath();

                ctx.fillStyle =
                    `rgba(255, 245, 200, ${opacity})`;

                ctx.arc(
                    spark.x,
                    spark.y,
                    spark.size * 0.65,
                    0,
                    Math.PI * 2
                );

                ctx.fill();

                ctx.shadowBlur = 0;
            }
        };

        /* OBSERVERS */

        const resizeObserver = new ResizeObserver(resize);

        resizeObserver.observe(container);

        const intersectionObserver =
            new IntersectionObserver(
                ([entry]) => {
                    visible = entry.isIntersecting;

                    if (!visible) {
                        sparks.length = 0;
                        handlePointerLeave();
                    }
                },
                { threshold: 0 }
            );

        intersectionObserver.observe(container);

        /* EVENT LISTENERS */

        container.addEventListener(
            "pointermove",
            handlePointerMove,
            { passive: true }
        );

        container.addEventListener(
            "pointerleave",
            handlePointerLeave
        );

        container.addEventListener(
            "pointercancel",
            handlePointerLeave
        );

        container.addEventListener(
            "pointerup",
            handlePointerLeave
        );

        resize();
        animate();

        /* CLEANUP */

        return () => {
            cancelAnimationFrame(animationId);

            resizeObserver.disconnect();
            intersectionObserver.disconnect();

            container.removeEventListener(
                "pointermove",
                handlePointerMove
            );

            container.removeEventListener(
                "pointerleave",
                handlePointerLeave
            );

            container.removeEventListener(
                "pointercancel",
                handlePointerLeave
            );

            container.removeEventListener(
                "pointerup",
                handlePointerLeave
            );
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        />
    );
}
