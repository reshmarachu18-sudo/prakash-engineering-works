
"use client";

import { useLayoutEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const ConstructionScene = dynamic(
    () => import("./construction-scene"),
    {
        ssr: false,
        loading: () => (
            <div className="flex h-full w-full items-center justify-center">
                <p className="text-sm text-slate-500">
                    Loading 3D environment...
                </p>
            </div>
        ),
    }
);

export default function ConstructionHero() {
    const sectionRef = useRef<HTMLElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const [progress, setProgress] = useState(0);

    useLayoutEffect(() => {
        gsap.registerPlugin(ScrollTrigger);

        const section = sectionRef.current;
        const content = contentRef.current;

        if (!section || !content) return;

        const getNavbarHeight = () => {
            const navbar = document.querySelector("nav");

            return navbar
                ? Math.round(navbar.getBoundingClientRect().height)
                : 0;
        };

        const updateHeight = () => {
            section.style.setProperty(
                "--hero-nav-offset",
                `${getNavbarHeight()}px`
            );
        };

        updateHeight();

        const ctx = gsap.context(() => {
            gsap.set(content, {
                autoAlpha: 0,
                y: 24,
                pointerEvents: "none",
            });

            const animation = { progress: 0 };

            gsap.to(animation, {
                progress: 1,
                ease: "none",

                onUpdate: () => {
                    const p = animation.progress;

                    setProgress(p);

                    // Reveal content only during the final 5%.
                    const reveal = Math.max(
                        0,
                        Math.min(1, (p - 0.95) / 0.05)
                    );

                    gsap.set(content, {
                        autoAlpha: reveal,
                        y: 24 * (1 - reveal),
                        pointerEvents:
                            reveal > 0.8 ? "auto" : "none",
                    });
                },

                scrollTrigger: {
                    trigger: section,
                    start: () => `top ${getNavbarHeight()}px`,
                    end: () => `+=${window.innerHeight * 5}`,
                    pin: true,
                    pinSpacing: true,
                    scrub: true,
                    anticipatePin: 1,
                    invalidateOnRefresh: true,
                    markers: false,
                },
            });
        }, section);

        const handleResize = () => {
            updateHeight();
            ScrollTrigger.refresh();
        };

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
            ctx.revert();
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            aria-label="Prakash Engineering Works"
            className="relative w-full overflow-hidden bg-[#f5f6f8]"
            style={{
                height:
                    "calc(100svh - var(--hero-nav-offset, 0px))",
                minHeight: "420px",
            }}
        >
            {/* Real-time 3D construction environment */}
            <div className="absolute inset-0 h-full w-full">
                <ConstructionScene progress={progress} />
            </div>

            {/* Final hero content */}
            <div
                ref={contentRef}
                className="pointer-events-none invisible absolute inset-x-0 bottom-0 z-10"
            >
                <div className="mx-auto max-w-7xl px-6 pb-8 md:px-12 md:pb-12 lg:px-16">
                    <div className="max-w-xl">

                        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#334155] md:text-sm">
                            Prakash Engineering Works
                        </p>

                        <h1 className="text-3xl font-semibold leading-[1.12] tracking-tight text-[#0b1d35] md:text-4xl lg:text-5xl">
                            Engineering Excellence.
                            <span className="block">
                                Built to Last.
                            </span>
                        </h1>

                        <p className="mt-4 max-w-md text-sm leading-relaxed text-[#475569] md:text-base">
                            Precision engineering, expert fabrication
                            and roofing solutions built for lasting
                            performance.
                        </p>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center rounded-md bg-[#0b1d35] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#203b5d]"
                            >
                                Get a Roof Estimate
                            </Link>

                            <Link
                                href="/projects"
                                className="inline-flex items-center justify-center rounded-md border border-[#0b1d35] bg-transparent px-5 py-3 text-sm font-medium text-[#0b1d35] transition-colors hover:bg-[#0b1d35] hover:text-white"
                            >
                                View Our Projects
                            </Link>
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}
