
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

const team = [
    {
        id: 1,
        image: "/team-images/team-05.webp",
        name: "Renjith",
        role: "Founder",
    },
    {
        id: 2,
        image: "/team-images/team-07.webp",
        name: "Ragesh",
        role: "Our Team",
    },
    {
        id: 3,
        image: "/team-images/team-02.webp",
        name: "Akhil",
        role: "Our Team",
    },
    {
        id: 4,
        image: "/team-images/team-06.webp",
        name: "Rahul",
        role: "Our Team",
    },
    {
        id: 5,
        image: "/team-images/team-04.webp",
        name: "Hari",
        role: "Our Team",
    },

    {
        id: 6,
        image: "/team-images/team-03.webp",
        name: "Team Member 06",
        role: "Our Team",
    },
    {
        id: 7,
        image: "/team-images/team-01.webp",
        name: "Arun",
        role: "Our Team",
    },
];

export default function TeamHero() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const mm = gsap.matchMedia();

        mm.add("(prefers-reduced-motion: no-preference)", () => {
            const observers: IntersectionObserver[] = [];

            const ctx = gsap.context(() => {

                // SCROLL ANIMATION HELPER

                const observe = (
                    element: Element,
                    timeline: gsap.core.Timeline
                ) => {
                    const observer = new IntersectionObserver(
                        ([entry]) => {
                            if (entry.isIntersecting) {
                                timeline.play();
                                observer.disconnect();
                            }
                        },
                        {
                            threshold: 0.05,
                        }
                    );

                    observer.observe(element);
                    observers.push(observer);
                };

                // =====================================
                // HEADER ANIMATION
                // =====================================

                const header = section.querySelector(".team-header");

                if (header) {
                    const headerTimeline = gsap.timeline({
                        paused: true,
                        defaults: {
                            ease: "power3.out",
                        },
                    });

                    // SECTION LABEL

                    headerTimeline.fromTo(
                        ".team-label",
                        {
                            opacity: 0,
                            x: -30,
                        },
                        {
                            opacity: 1,
                            x: 0,
                            duration: 0.8,
                        },
                        0
                    );

                    // SECTION DIVIDER

                    headerTimeline.fromTo(
                        ".team-divider",
                        {
                            scaleX: 0,
                            transformOrigin: "left center",
                        },
                        {
                            scaleX: 1,
                            duration: 1.2,
                        },
                        0
                    );

                    // HEADING LINE REVEAL

                    headerTimeline.fromTo(
                        ".team-heading-line",
                        {
                            yPercent: 110,
                            opacity: 0,
                        },
                        {
                            yPercent: 0,
                            opacity: 1,
                            duration: 1.2,
                            stagger: 0.18,
                            ease: "power4.out",
                        },
                        0.2
                    );

                    // DESCRIPTION

                    headerTimeline.fromTo(
                        ".team-description",
                        {
                            opacity: 0,
                            y: 30,
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 1,
                        },
                        0.6
                    );

                    observe(header, headerTimeline);
                }

                // =====================================
                // INDIVIDUAL PORTRAIT ANIMATION
                // =====================================

                const cards =
                    section.querySelectorAll<HTMLElement>(".team-card");

                cards.forEach((card, index) => {
                    const image = card.querySelector(".team-image");
                    const inner = card.querySelector(".team-image-inner");
                    const caption = card.querySelector(".team-caption");

                    if (!image || !inner || !caption) return;

                    const timeline = gsap.timeline({
                        paused: true,
                        delay: (index % 4) * 0.12,
                    });

                    // IMAGE MASK REVEAL

                    timeline.fromTo(
                        image,
                        {
                            clipPath: "inset(100% 0% 0% 0%)",
                        },
                        {
                            clipPath: "inset(0% 0% 0% 0%)",
                            duration: 1.2,
                            ease: "power3.inOut",
                        },
                        0
                    );

                    // IMAGE ZOOM REVEAL

                    timeline.fromTo(
                        inner,
                        {
                            scale: 1.15,
                        },
                        {
                            scale: 1,
                            duration: 1.6,
                            ease: "power3.out",
                        },
                        0
                    );

                    // NAME AND ROLE ANIMATION

                    timeline.fromTo(
                        caption,
                        {
                            opacity: 0,
                            y: 25,
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.8,
                            ease: "power3.out",
                        },
                        0.6
                    );

                    observe(card, timeline);
                });

                // =====================================
                // CTA ANIMATION
                // =====================================

                const cta = section.querySelector(".team-cta");

                if (cta) {
                    const ctaTimeline = gsap.timeline({
                        paused: true,
                    });

                    ctaTimeline.fromTo(
                        cta,
                        {
                            opacity: 0,
                            y: 25,
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 0.9,
                            ease: "power3.out",
                        }
                    );

                    observe(cta, ctaTimeline);
                }

                // =====================================
                // VALUES ANIMATION
                // =====================================

                const values = section.querySelector(".team-values");

                if (values) {
                    const valuesTimeline = gsap.timeline({
                        paused: true,
                    });

                    valuesTimeline.fromTo(
                        ".team-values-divider",
                        {
                            scaleX: 0,
                            transformOrigin: "left center",
                        },
                        {
                            scaleX: 1,
                            duration: 1.2,
                            ease: "power3.inOut",
                        },
                        0
                    );

                    valuesTimeline.fromTo(
                        ".team-values-content",
                        {
                            opacity: 0,
                            y: 30,
                        },
                        {
                            opacity: 1,
                            y: 0,
                            duration: 1,
                            stagger: 0.15,
                            ease: "power3.out",
                        },
                        0.4
                    );

                    observe(values, valuesTimeline);
                }

            }, section);

            return () => {
                observers.forEach((observer) => {
                    observer.disconnect();
                });

                ctx.revert();
            };
        });

        return () => mm.revert();
    }, []);

    return (
        <section

            ref={sectionRef}
            className="relative w-full overflow-hidden bg-white py-14 text-[#0b1d35] md:py-20 lg:py-24"
        >
            <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-14">

                {/* ===================================== */}
                {/* SECTION HEADER */}
                {/* ===================================== */}

                <div className="team-header">

                    {/* SECTION LABEL AND DIVIDER */}

                    <div className="relative left-1/2 mb-10 flex w-screen -translate-x-1/2 items-center gap-5 px-6 sm:px-10 lg:mb-14 lg:px-14">

                        <div className="team-label flex shrink-0 items-center gap-3">

                            <span className="h-[6px] w-[6px] shrink-0 bg-[#0b1d35]" />

                            <p className="text-[12px] font-semibold uppercase tracking-[0.16em]">
                                Our People
                            </p>

                        </div>

                        <div className="team-divider h-px flex-1 bg-[#cbd5e1]" />

                    </div>

                    {/* CENTERED HEADING */}

                    <div className="mx-auto max-w-[850px] text-center">

                        <h2 className="text-[32px] font-semibold leading-[1.12] tracking-[-0.035em] text-[#0b1d35] sm:text-[40px] lg:text-[48px]">

                            <span className="block overflow-hidden pb-1">

                                <span className="team-heading-line block">
                                    Skilled hands.
                                </span>

                            </span>

                            <span className="block overflow-hidden pb-1">

                                <span className="team-heading-line block">
                                    Shared commitment.
                                </span>

                            </span>

                        </h2>

                        {/* DESCRIPTION */}

                        <p className="team-description mx-auto mt-5 max-w-[650px] text-[14px] leading-[1.7] text-[#475569] sm:text-[16px]">

                            Behind every successful project is a dedicated
                            team. We bring skill, precision and commitment
                            to every job we undertake.

                        </p>

                    </div>

                </div>

                {/* ===================================== */}
                {/* FULL-WIDTH TEAM GRID */}
                {/* ===================================== */}

                <div className="mt-10 flex flex-wrap justify-center gap-x-4 gap-y-8 sm:gap-x-6 lg:mt-14 lg:gap-y-10">

                    {team.map((member) => (

                        <article
                            key={member.id}
                            className="team-card group min-w-0 w-[calc((100%-1rem)/2)] sm:w-[calc((100%-3rem)/3)] lg:w-[calc((100%-4.5rem)/4)]"
                        >

                            {/* TEAM PORTRAIT */}

                            <div className="team-image relative aspect-[4/5] overflow-hidden bg-[#f1f5f9]">

                                <div className="team-image-inner absolute inset-0">

                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        fill
                                        sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
                                        className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105 motion-reduce:transform-none"
                                    />

                                </div>

                            </div>

                            {/* NAME AND ROLE */}

                            <div className="team-caption border-b border-[#cbd5e1] pb-4 pt-4 transition-colors duration-300 group-hover:border-[#0b1d35]">

                                <h3 className="text-[16px] font-semibold leading-[1.3] tracking-[-0.02em] text-[#0b1d35] sm:text-[19px] lg:text-[21px]">

                                    {member.name}

                                </h3>

                                <p className="mt-1 text-[12px] leading-[1.6] text-[#475569] sm:text-[14px]">

                                    {member.role}

                                </p>

                            </div>

                        </article>

                    ))}

                </div>

                {/* ===================================== */}
                {/* VIEW ALL PHOTOS */}
                {/* ===================================== */}

                <div className="team-cta mt-10 flex justify-center lg:mt-14">

                    <Link
                        href="/photos"
                        className="group inline-flex min-h-[46px] items-center justify-center gap-6 bg-[#0b1d35] px-6 py-3 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-[#243c59]"
                    >

                        View All Photos

                        <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                        >

                            <path d="M5 12h14M13 6l6 6-6 6" />

                        </svg>

                    </Link>

                </div>


            </div>
        </section>
    );
}
