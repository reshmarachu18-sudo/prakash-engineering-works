
"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const nodes = Array.from(
    { length: 8 },
    (_, index) => {
        const angle =
            (index * Math.PI * 2) / 8;

        return {
            x: 250 + Math.cos(angle) * 125,
            y: 250 + Math.sin(angle) * 125,
        };
    }
);

export default function ContactHero() {
    const heroRef = useRef<HTMLElement>(null);

    const graphicRef =
        useRef<SVGSVGElement>(null);

    useEffect(() => {
        const hero = heroRef.current;
        const graphic = graphicRef.current;

        if (!hero || !graphic) return;

        const media = gsap.matchMedia();

        media.add(
            "(prefers-reduced-motion: no-preference)",
            () => {
                const context = gsap.context(() => {
                    /* CONTENT ENTRANCE */

                    gsap.fromTo(
                        ".contact-hero-reveal",
                        {
                            opacity: 0,
                            y: 35,
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 1.2,
                            stagger: 0.15,
                            ease: "power3.out",
                            clearProps: "transform,opacity",
                        }
                    );

                    /* ANIMATION INITIAL STATE */

                    gsap.set(".orbit-node", {
                        transformOrigin: "50% 50%",
                    });

                    gsap.set(".orbit-system", {
                        svgOrigin: "250 250",
                    });

                    gsap.set(".connection-arm", {
                        svgOrigin: "250 250",
                    });

                    gsap.set(".center-light", {
                        svgOrigin: "250 250",
                    });

                    gsap.set(".pulse-ring", {
                        svgOrigin: "250 250",
                        scale: 0.5,
                        opacity: 0,
                    });

                    gsap.set(".outer-orbit", {
                        svgOrigin: "250 250",
                    });

                    /* CONTINUOUS ORBIT ROTATION */

                    gsap.to(".orbit-system", {
                        rotation: 360,
                        duration: 24,
                        repeat: -1,
                        ease: "none",
                    });

                    /* MAIN CONNECTION ARM */

                    gsap.to(".connection-arm", {
                        rotation: 360,
                        duration: 8,
                        repeat: -1,
                        ease: "none",
                    });

                    /* CENTRAL GLOW */

                    gsap.to(".center-light", {
                        scale: 1.2,
                        opacity: 0.75,
                        duration: 1.5,
                        repeat: -1,
                        yoyo: true,
                        ease: "sine.inOut",
                    });

                    /* OUTWARD LIGHT PULSES */

                    gsap.to(".pulse-ring", {
                        scale: 3.8,
                        opacity: 0,
                        duration: 2.8,
                        repeat: -1,
                        stagger: 0.7,
                        ease: "power1.out",
                        startAt: {
                            scale: 0.5,
                            opacity: 0.65,
                        },
                    });

                    /* INDIVIDUAL NODE ANIMATION */

                    const orbitNodes =
                        graphic.querySelectorAll(
                            ".orbit-node"
                        );

                    orbitNodes.forEach((node, index) => {
                        gsap.to(node, {
                            scale: 1.25,
                            opacity: 0.35,
                            duration: 1.3,
                            delay: index * 0.2,
                            repeat: -1,
                            yoyo: true,
                            ease: "sine.inOut",
                        });
                    });

                    /* REFERENCE-INSPIRED TRANSFORMATION */

                    const sequence = gsap.timeline({
                        repeat: -1,
                        repeatDelay: 0.5,
                    });

                    sequence
                        .to(".orbit-system", {
                            scale: 1,
                            opacity: 1,
                            duration: 2,
                            ease: "power2.inOut",
                        })
                        .to(".orbit-system", {
                            scale: 0.25,
                            opacity: 0.15,
                            duration: 1.2,
                            ease: "power3.inOut",
                        })
                        .to(
                            ".outer-orbit",
                            {
                                scale: 1.35,
                                opacity: 0.45,
                                duration: 1.2,
                                ease: "power2.out",
                            },
                            "<"
                        )
                        .to(".orbit-system", {
                            scale: 1.1,
                            opacity: 1,
                            duration: 1.6,
                            ease: "power3.out",
                        })
                        .to(
                            ".outer-orbit",
                            {
                                scale: 1,
                                opacity: 0.15,
                                duration: 1.6,
                            },
                            "<"
                        )
                        .to(".orbit-system", {
                            scale: 1,
                            duration: 1,
                            ease: "sine.inOut",
                        });
                }, hero);

                return () => context.revert();
            }
        );

        return () => media.revert();
    }, []);

    return (
        <section
            ref={heroRef}
            className="relative isolate overflow-hidden bg-[#071321] text-white"
        >

            <div className="relative mx-auto grid min-h-[580px] max-w-[1600px] items-center gap-4 px-6 py-16 sm:px-10 lg:min-h-[650px] lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 lg:px-16 lg:py-20">

                {/* LEFT SIDE CONTENT */}

                <div className="relative z-10">

                    <h1 className="contact-hero-reveal max-w-[750px] text-[42px] font-medium leading-[1.12] tracking-[-0.045em] sm:text-[56px] lg:text-[70px] xl:text-[86px]">

                        Let&apos;s build
                        <span className="block">
                            something
                        </span>
                        <span className="block">
                            together.
                        </span>

                    </h1>

                    <p className="contact-hero-reveal mt-7 max-w-[440px] text-[15px] leading-[1.9] text-[#cbd5e1] sm:text-[16px]">

                        Get in touch with Prakash Engineering
                        Works to discuss your engineering,
                        fabrication and roofing requirements.

                    </p>

                    {/* SCROLL BUTTON */}

                    <a
                        href="#contact-information"
                        className="contact-hero-reveal group mt-9 inline-flex items-center gap-4 text-[14px] font-medium text-white"
                    >

                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/40 transition-colors duration-300 group-hover:bg-white group-hover:text-[#071321]">

                            <svg
                                width="20"
                                height="20"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                aria-hidden="true"
                            >
                                <path d="M12 4V20M5 13L12 20L19 13" />
                            </svg>

                        </span>

                        Get in Touch

                    </a>

                </div>

                {/* RIGHT SIDE ANIMATED GRAPHIC */}

                <div className="relative flex min-h-[300px] items-center justify-center sm:min-h-[400px] lg:min-h-[500px]">

                    <svg
                        ref={graphicRef}
                        viewBox="0 0 500 500"
                        aria-hidden="true"
                        className="pointer-events-none h-auto w-full max-w-[540px] overflow-visible"
                    >

                        <defs>

                            {/* WHITE LIGHT GLOW */}

                            <radialGradient id="contact-light-glow">

                                <stop
                                    offset="0%"
                                    stopColor="#ffffff"
                                    stopOpacity="0.85"
                                />

                                <stop
                                    offset="35%"
                                    stopColor="#ffffff"
                                    stopOpacity="0.25"
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#ffffff"
                                    stopOpacity="0"
                                />

                            </radialGradient>

                            <linearGradient
                                id="contact-line-gradient"
                                x1="250"
                                y1="250"
                                x2="375"
                                y2="250"
                                gradientUnits="userSpaceOnUse"
                            >

                                <stop
                                    offset="0%"
                                    stopColor="#ffffff"
                                    stopOpacity="0.9"
                                />

                                <stop
                                    offset="100%"
                                    stopColor="#ffffff"
                                    stopOpacity="0.3"
                                />

                            </linearGradient>

                        </defs>

                        {/* SUBTLE OUTER CIRCLE */}

                        <circle
                            className="outer-orbit"
                            cx="250"
                            cy="250"
                            r="125"
                            fill="none"
                            stroke="white"
                            strokeWidth="0.6"
                            opacity="0.15"
                            strokeDasharray="2 9"
                        />

                        {/* EXPANDING PULSE RINGS */}

                        {[0, 1, 2].map((ring) => (

                            <circle
                                key={ring}
                                className="pulse-ring"
                                cx="250"
                                cy="250"
                                r="40"
                                fill="none"
                                stroke="#ffffff"
                                strokeWidth="0.7"
                                opacity="0"
                            />

                        ))}

                        {/* ROTATING OUTER NODES */}

                        <g className="orbit-system">

                            {nodes.map((node, index) => (

                                <g
                                    key={index}
                                    className="orbit-node"
                                >

                                    <circle
                                        cx={node.x}
                                        cy={node.y}
                                        r="15"
                                        fill="none"
                                        stroke="#ffffff"
                                        strokeWidth="1"
                                        opacity="0.65"
                                    />

                                    <circle
                                        cx={node.x}
                                        cy={node.y}
                                        r="10"
                                        fill="none"
                                        stroke="#ffffff"
                                        strokeWidth="0.5"
                                        opacity="0.15"
                                    />

                                </g>

                            ))}

                        </g>

                        {/* ROTATING CONNECTION */}

                        <g className="connection-arm">

                            <line
                                x1="250"
                                y1="250"
                                x2="375"
                                y2="250"
                                stroke="url(#contact-line-gradient)"
                                strokeWidth="1"
                            />

                            {/* OUTER NODE GLOW */}

                            <circle
                                cx="375"
                                cy="250"
                                r="36"
                                fill="url(#contact-light-glow)"
                            />

                            <circle
                                cx="375"
                                cy="250"
                                r="8"
                                fill="#ffffff"
                            />

                            <circle
                                cx="375"
                                cy="250"
                                r="16"
                                fill="none"
                                stroke="#ffffff"
                                strokeWidth="0.8"
                                opacity="0.7"
                            />

                            <circle
                                cx="375"
                                cy="250"
                                r="23"
                                fill="none"
                                stroke="#ffffff"
                                strokeWidth="0.6"
                                opacity="0.25"
                            />

                        </g>

                        {/* CENTRAL LIGHT */}

                        <g className="center-light">

                            <circle
                                cx="250"
                                cy="250"
                                r="55"
                                fill="url(#contact-light-glow)"
                            />

                            <circle
                                cx="250"
                                cy="250"
                                r="28"
                                fill="url(#contact-light-glow)"
                            />

                            <circle
                                cx="250"
                                cy="250"
                                r="13"
                                fill="#ffffff"
                            />

                        </g>

                    </svg>

                </div>

            </div>

        </section>
    );
}
