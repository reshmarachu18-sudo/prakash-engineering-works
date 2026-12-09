"use client";

import { useEffect, useRef, useState } from "react";
import { Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import ImageComparison from "@/components/image-comparison";
import { blueprintProjects } from "@/data/blueprint-projects";

const inter = Inter({
    subsets: ["latin"],
    display: "swap",
    weight: ["400", "500", "600"],
});

gsap.registerPlugin(ScrollTrigger);

export default function BlueprintToReality() {
    const [activeIndex, setActiveIndex] = useState(0);

    const sectionRef = useRef<HTMLElement>(null);
    const headingRef = useRef<HTMLDivElement>(null);
    const comparisonRef = useRef<HTMLDivElement>(null);
    const navigationRef = useRef<HTMLDivElement>(null);

    const totalProjects = blueprintProjects.length;
    const activeProject = blueprintProjects[activeIndex];

    function previousProject() {
        setActiveIndex(
            (current) =>
                (current - 1 + totalProjects) % totalProjects
        );
    }

    function nextProject() {
        setActiveIndex(
            (current) => (current + 1) % totalProjects
        );
    }

    /* Section entrance animation */
    useEffect(() => {
        const section = sectionRef.current;
        const heading = headingRef.current;
        const navigation = navigationRef.current;

        if (!section || !heading || !navigation) return;

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        const context = gsap.context(() => {
            gsap.fromTo(
                heading,
                {
                    opacity: 0,
                    y: 35,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    ease: "power3.out",
                    clearProps: "opacity,transform",
                    scrollTrigger: {
                        trigger: heading,
                        start: "top 90%",
                        once: true,
                    },
                }
            );

            gsap.fromTo(
                navigation,
                {
                    opacity: 0,
                    y: 20,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.8,
                    ease: "power2.out",
                    clearProps: "opacity,transform",
                    scrollTrigger: {
                        trigger: navigation,
                        start: "top 95%",
                        once: true,
                    },
                }
            );
        }, section);

        return () => context.revert();
    }, []);

    /* Image transition animation */
    useEffect(() => {
        const comparison = comparisonRef.current;

        if (!comparison) return;

        if (
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches
        ) {
            return;
        }

        const context = gsap.context(() => {
            gsap.fromTo(
                comparison,
                {
                    opacity: 0.4,
                },
                {
                    opacity: 1,
                    duration: 0.6,
                    ease: "power2.out",
                    clearProps: "opacity",
                }
            );
        });

        return () => context.revert();
    }, [activeIndex]);

    /* Preload next and previous image pairs */
    useEffect(() => {
        if (totalProjects < 2) return;

        const nextIndex =
            (activeIndex + 1) % totalProjects;

        const previousIndex =
            (activeIndex - 1 + totalProjects) %
            totalProjects;

        const projectsToPreload = [
            blueprintProjects[nextIndex],
            blueprintProjects[previousIndex],
        ];

        projectsToPreload.forEach((project) => {
            const blueprintImage = new window.Image();
            blueprintImage.src = project.blueprint;

            const realityImage = new window.Image();
            realityImage.src = project.reality;
        });
    }, [activeIndex, totalProjects]);

    if (!activeProject) return null;

    return (
        <section
            ref={sectionRef}
            id="blueprint-to-reality"
            aria-labelledby="blueprint-heading"
            className={`${inter.className} overflow-hidden bg-white py-12 text-[#0b1d35] antialiased sm:py-14 lg:py-16`}
        >
            {/* Section heading */}
            <div
                ref={headingRef}
                className="mx-auto mb-10 max-w-[950px] px-6 text-center lg:mb-14"
            >
                <h2
                    id="blueprint-heading"
                    className="text-[30px] font-medium leading-[1.2] tracking-normal sm:text-[40px] lg:text-[50px]"
                >
                    From Blueprint to Reality
                </h2>

                <p className="mx-auto mt-5 max-w-[700px] text-[15px] font-normal leading-[1.8] text-[#475569] sm:text-[16px]">
                    Every great structure begins with an idea.
                    We transform engineering designs into
                    precision-crafted reality.
                </p>
            </div>

            {/* Full-width image comparison */}
            <div
                ref={comparisonRef}
                className="relative mx-auto w-full max-w-[1200px] px-5 sm:px-8"
            >
                <ImageComparison
                    key={activeProject.id}
                    blueprint={activeProject.blueprint}
                    reality={activeProject.reality}
                    blueprintAlt={activeProject.blueprintAlt}
                    realityAlt={activeProject.realityAlt}
                    initialPosition={50}
                />
            </div>

            {/* Bottom navigation */}
            <div
                ref={navigationRef}
                className="px-6"
            >
                {/* Drag instruction */}
                <div className="flex items-center justify-center gap-3 pt-6">
                    <svg
                        width="24"
                        height="18"
                        viewBox="0 0 24 18"
                        fill="none"
                        stroke="#0b1d35"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M2 9H22M7 4L2 9L7 14M17 4L22 9L17 14" />
                    </svg>

                    <p className="text-[10px] font-medium tracking-[0.15em] text-[#64748b] sm:text-[11px]">
                        DRAG TO REVEAL REALITY
                    </p>
                </div>

                {/* Previous and next arrows */}
                <div className="mt-7 flex items-center justify-center gap-6">

                    {/* Previous button */}
                    <button
                        type="button"
                        onClick={previousProject}
                        aria-label="Previous project"
                        className="group flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-full border border-[#0b1d35] bg-white text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white sm:h-[56px] sm:w-[56px]"
                    >
                        <svg
                            width="23"
                            height="23"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="transition-transform duration-300 group-hover:-translate-x-1"
                            aria-hidden="true"
                        >
                            <path d="M20 12H4M11 5L4 12L11 19" />
                        </svg>
                    </button>

                    {/* Slide counter */}
                    <div
                        aria-live="polite"
                        aria-label={`Project ${activeIndex + 1} of ${totalProjects}: ${activeProject.title}`}
                        className="min-w-[65px] text-center text-[14px] font-medium tabular-nums text-[#0b1d35]"
                    >
                        {String(activeIndex + 1).padStart(2, "0")}

                        <span className="mx-2 text-[#94a3b8]">
                            /
                        </span>

                        <span className="text-[#64748b]">
                            {String(totalProjects).padStart(2, "0")}
                        </span>
                    </div>

                    {/* Next button */}
                    <button
                        type="button"
                        onClick={nextProject}
                        aria-label="Next project"
                        className="group flex h-[48px] w-[48px] cursor-pointer items-center justify-center rounded-full border border-[#0b1d35] bg-white text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white sm:h-[56px] sm:w-[56px]"
                    >
                        <svg
                            width="23"
                            height="23"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="transition-transform duration-300 group-hover:translate-x-1"
                            aria-hidden="true"
                        >
                            <path d="M4 12H20M13 5L20 12L13 19" />
                        </svg>
                    </button>

                </div>
            </div>
        </section>
    );
}