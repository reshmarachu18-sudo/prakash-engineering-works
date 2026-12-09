
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";

const highlights = [
  {
    number: "01",
    title: "Custom Fabrication",
    description: "Metalwork tailored to your requirements.",
  },
  {
    number: "02",
    title: "Structural Projects",
    description: "Strong, practical engineering solutions.",
  },
  {
    number: "03",
    title: "Gates & Railings",
    description: "Functional designs with a quality finish.",
  },
];

export default function ProjectsHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const highlightsRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const header = headerRef.current;
    const featured = featuredRef.current;
    const highlightsContainer = highlightsRef.current;
    const button = buttonRef.current;

    if (
      !section ||
      !header ||
      !featured ||
      !highlightsContainer ||
      !button
    ) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const observers: IntersectionObserver[] = [];

      const observeAnimation = (
        element: HTMLElement,
        timeline: gsap.core.Timeline
      ) => {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              timeline.play();
            } else if (entry.boundingClientRect.top > 0) {
              timeline.pause(0);
            }
          },
          {
            threshold: 0.08,
          }
        );

        observer.observe(element);
        observers.push(observer);
      };

      const ctx = gsap.context(() => {

        // =====================================
        // HEADER CONTENT ANIMATION
        // =====================================

        const headerTimeline = gsap.timeline({
          paused: true,
          defaults: {
            ease: "power3.out",
          },
        });

        // SECTION DIVIDER

        headerTimeline.fromTo(
          ".projects-divider",
          {
            scaleX: 0,
            transformOrigin: "left center",
          },
          {
            scaleX: 1,
            duration: 1.3,
          },
          0
        );

        // PORTFOLIO LABEL

        headerTimeline.fromTo(
          ".projects-label",
          {
            opacity: 0,
            x: -40,
          },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
          },
          0.1
        );

        // MAIN HEADING REVEAL

        headerTimeline.fromTo(
          ".projects-heading-line",
          {
            yPercent: 115,
            opacity: 0,
          },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.3,
            stagger: 0.22,
            ease: "power4.out",
          },
          0.25
        );

        // DESCRIPTION REVEAL

        headerTimeline.fromTo(
          ".projects-description",
          {
            opacity: 0,
            y: 45,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
          },
          0.65
        );

        observeAnimation(header, headerTimeline);

        // =====================================
        // FEATURED IMAGE ANIMATION
        // =====================================

        const featuredTimeline = gsap.timeline({
          paused: true,
          defaults: {
            ease: "power3.out",
          },
        });

        // IMAGE CLIP-PATH REVEAL

        featuredTimeline.fromTo(
          ".projects-image-reveal",
          {
            clipPath: "inset(0% 0% 100% 0%)",
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.5,
            ease: "power3.inOut",
          },
          0
        );

        // IMAGE SCALE ANIMATION

        featuredTimeline.fromTo(
          ".projects-image-inner",
          {
            scale: 1.12,
          },
          {
            scale: 1,
            duration: 1.8,
            ease: "power3.out",
          },
          0
        );

        // FEATURED WHITE PANEL

        featuredTimeline.fromTo(
          ".projects-featured-panel",
          {
            opacity: 0,
            y: 60,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
          },
          0.7
        );

        // FEATURED PANEL CONTENT

        featuredTimeline.fromTo(
          ".projects-featured-text",
          {
            opacity: 0,
            y: 20,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
          },
          1
        );

        observeAnimation(featured, featuredTimeline);

        // =====================================
        // PROJECT HIGHLIGHTS ANIMATION
        // =====================================

        const highlightsTimeline = gsap.timeline({
          paused: true,
          defaults: {
            ease: "power3.out",
          },
        });

        highlightsTimeline.fromTo(
          ".projects-highlight-line",
          {
            scaleX: 0,
            transformOrigin: "left center",
          },
          {
            scaleX: 1,
            duration: 1,
            stagger: 0.15,
          },
          0
        );

        highlightsTimeline.fromTo(
          ".projects-highlight-content",
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
          },
          0.2
        );

        observeAnimation(
          highlightsContainer,
          highlightsTimeline
        );

        // =====================================
        // CTA BUTTON ANIMATION
        // =====================================

        const buttonTimeline = gsap.timeline({
          paused: true,
        });

        buttonTimeline.fromTo(
          button,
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

        observeAnimation(button, buttonTimeline);

      }, section);

      // CLEANUP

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
      className="relative overflow-hidden bg-[#0b1d35] py-14 md:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">

        {/* ===================================== */}
        {/* PORTFOLIO HEADER */}
        {/* ===================================== */}

        <div ref={headerRef} className="mb-10 lg:mb-14">

          {/* SECTION LABEL AND DIVIDER */}

          <div className="mb-8 flex items-center gap-5 lg:mb-12">

            <div className="projects-label flex shrink-0 items-center gap-3">

              <span className="h-[6px] w-[6px] shrink-0 bg-white" />

              <p className="text-[12px] font-semibold uppercase tracking-[0.16em] text-[#cbd5e1]">
                Our Portfolio
              </p>

            </div>

            <div className="projects-divider h-px flex-1 bg-white/25" />

          </div>

          {/* TWO COLUMN CONTENT LAYOUT */}

          <div className="grid items-end gap-6 lg:grid-cols-[1.25fr_0.75fr] lg:gap-20">

            {/* MAIN HEADING */}

            <h2 className="text-[36px] font-semibold leading-[1.12] tracking-[-0.035em] text-white sm:text-[44px] lg:text-[52px] xl:text-[60px]">

              <span className="block overflow-hidden pb-1">

                <span className="projects-heading-line block">
                  Crafted with skill.
                </span>

              </span>

              <span className="block overflow-hidden pb-1">

                <span className="projects-heading-line block">
                  Built to last.
                </span>

              </span>

            </h2>

            {/* DESCRIPTION */}

            <p className="projects-description max-w-[500px] text-[14px] leading-[1.8] text-[#cbd5e1] sm:text-[16px] lg:pb-2">

              Discover our engineering and fabrication
              projects, where practical design meets
              precision workmanship. Every project is
              built with a focus on strength, durability
              and quality.

            </p>

          </div>

        </div>

        {/* ===================================== */}
        {/* FEATURED PROJECT */}
        {/* ===================================== */}

        <div
          ref={featuredRef}
          className="group relative"
        >

          {/* FEATURED IMAGE */}

          <div className="projects-image-reveal relative h-[280px] overflow-hidden bg-[#243c59] sm:h-[380px] lg:h-[480px] xl:h-[520px]">

            <div className="projects-image-inner absolute inset-0">

              <Image
                src="/photo14.png"
                alt="Featured metal staircase project by Prakash Engineering Works"
                fill
                sizes="(max-width: 768px) 100vw, 1328px"
                className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03] motion-reduce:transform-none"
              />

            </div>

          </div>

          {/* FEATURED PROJECT CONTENT PANEL */}

          <div className="projects-featured-panel relative bg-white p-5 sm:p-7 lg:absolute lg:bottom-8 lg:left-8 lg:max-w-[480px] lg:p-8 xl:bottom-10 xl:left-10">

            <p className="projects-featured-text mb-3 text-[12px] font-semibold uppercase tracking-[0.16em] text-[#0b1d35]">

              Featured Work

            </p>

            <h3 className="projects-featured-text mb-4 text-[25px] font-semibold leading-[1.2] tracking-[-0.035em] text-[#0b1d35] sm:text-[30px] lg:text-[34px]">

              Engineering That Makes an Impact

            </h3>

            <p className="projects-featured-text text-[14px] leading-[1.7] text-[#475569] sm:text-[15px]">

              From custom metal structures to detailed
              fabrication, explore the workmanship
              behind our projects.

            </p>

          </div>

        </div>

        {/* ===================================== */}
        {/* PROJECT HIGHLIGHTS */}
        {/* ===================================== */}

        <div
          ref={highlightsRef}
          className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-3 lg:mt-12 lg:gap-10"
        >

          {highlights.map((item) => (

            <div
              key={item.number}
              className="group relative"
            >

              {/* ANIMATED TOP BORDER */}

              <div className="projects-highlight-line h-px w-full bg-white/25 transition-colors duration-300 group-hover:bg-white" />

              {/* HIGHLIGHT CONTENT */}

              <div className="projects-highlight-content pt-5 lg:pt-7">

                <span className="mb-4 block text-[13px] font-medium text-[#94a3b8]">

                  {item.number}

                </span>

                <h3 className="mb-2 text-[19px] font-semibold leading-[1.3] tracking-[-0.02em] text-white lg:text-[22px]">

                  {item.title}

                </h3>

                <p className="max-w-[300px] text-[14px] leading-[1.7] text-[#cbd5e1]">

                  {item.description}

                </p>

              </div>

            </div>

          ))}

        </div>

        {/* ===================================== */}
        {/* CALL TO ACTION */}
        {/* ===================================== */}

        <div
          ref={buttonRef}
          className="mt-10 flex justify-start sm:justify-end lg:mt-12"
        >

          <Link
            href="/projects#project-gallery"
            className="inline-flex min-h-[46px] items-center justify-center border border-white bg-white px-5 py-3 text-[13px] font-medium text-[#0b1d35] transition-colors duration-300 hover:bg-transparent hover:text-white"
          >

            Explore All Projects

          </Link>

        </div>

      </div>

    </section>
  );
}
