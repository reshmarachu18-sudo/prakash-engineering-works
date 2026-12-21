
"use client";

import WeldingSparks from "@/components/welding-sparks";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ========================================== */
/* PROJECT DATA */
/* ========================================== */

const projects = [
  {
    id: "01",
    title: "Metal Staircases",
    category: "Architectural Metalwork",
    image: "/project-images/staircase.webp",
    description:
      "Custom metal staircases combining structural strength, practical design and refined architectural detailing.",
  },
  {
    id: "02",
    title: "Structural Engineering",
    category: "Steel Structures",
    image: "/project-images/structural.webp",
    description:
      "Precision-engineered steel structures designed to deliver strength, stability and lasting performance.",
  },
  {
    id: "03",
    title: "Gates & Railings",
    category: "Architectural Metalwork",
    image: "/project-images/gates.webp",
    description:
      "Contemporary metal gates and railings that bring together security, functionality and architectural appeal.",
  },
  {
    id: "04",
    title: "Steel Pergolas",
    category: "Outdoor Structures",
    image: "/project-images/pergola.webp",
    description:
      "Thoughtfully designed steel pergolas that enhance outdoor spaces with durable construction.",
  },
  {
    id: "05",
    title: "Roofing & Trusses",
    category: "Roofing Solutions",
    image: "/project-images/roofing.webp",
    description:
      "Reliable roofing and steel truss solutions developed with attention to strength and precision.",
  },
  {
    id: "06",
    title: "Metal Fabrication",
    category: "Custom Fabrication",
    image: "/project-images/fabrication.webp",
    description:
      "Precision metal fabrication and welding solutions tailored to individual engineering requirements.",
  },
];

type Project = (typeof projects)[number];

/* ========================================== */
/* ARROW ICON */
/* ========================================== */

function Arrow({
  direction = "diagonal",
  className = "h-6 w-6",
}: {
  direction?: "left" | "right" | "diagonal";
  className?: string;
}) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {direction === "left" ? (
        <path d="M20 12H4M11 5L4 12L11 19" />
      ) : direction === "right" ? (
        <path d="M4 12H20M13 5L20 12L13 19" />
      ) : (
        <path d="M5 19L19 5M5 5H19V19" />
      )}
    </svg>
  );
}

/* ========================================== */
/* PROJECTS PAGE */
/* ========================================== */

export default function ProjectsPage() {
  const pageRef = useRef<HTMLElement>(null);

  const autoSliderRef =
    useRef<HTMLDivElement>(null);

  const showcaseRef =
    useRef<HTMLElement>(null);

  const showcaseContentRef =
    useRef<HTMLDivElement>(null);

  const dialogRef =
    useRef<HTMLDialogElement>(null);

  /* AUTOMATIC SLIDER STATE */

  const [autoIndex, setAutoIndex] =
    useState(0);

  const [isPaused, setIsPaused] =
    useState(false);

  const [reducedMotion, setReducedMotion] =
    useState(false);

  /* INTERACTIVE SHOWCASE STATE */

  const [activeIndex, setActiveIndex] =
    useState(0);

  /* PROJECT POPUP STATE */

  const [selectedProject, setSelectedProject] =
    useState<Project | null>(null);

  const isPopupOpen =
    selectedProject !== null;

  /* CURRENT AUTOMATIC PROJECT */

  const autoProject = projects[autoIndex];

  const autoNextIndex =
    (autoIndex + 1) % projects.length;

  const autoNextProject =
    projects[autoNextIndex];

  /* CURRENT SHOWCASE PROJECT */

  const activeProject = projects[activeIndex];

  /* ========================================== */
  /* MANUAL SHOWCASE NAVIGATION */
  /* ========================================== */

  function nextProject() {
    setActiveIndex(
      (current) =>
        (current + 1) % projects.length
    );
  }

  function previousProject() {
    setActiveIndex(
      (current) =>
        (current - 1 + projects.length) %
        projects.length
    );
  }

  function selectProject(index: number) {
    setActiveIndex(index);
  }

  /* ========================================== */
  /* REDUCED MOTION ACCESSIBILITY */
  /* ========================================== */

  useEffect(() => {
    const media = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    function updatePreference() {
      setReducedMotion(media.matches);
    }

    updatePreference();

    media.addEventListener(
      "change",
      updatePreference
    );

    return () => {
      media.removeEventListener(
        "change",
        updatePreference
      );
    };
  }, []);

  /* ========================================== */
  /* AUTOMATIC PROJECT SLIDER */
  /* MOVES EVERY FIVE SECONDS */
  /* ========================================== */

  useEffect(() => {
    if (
      isPaused ||
      isPopupOpen ||
      reducedMotion
    ) {
      return;
    }

    const interval = window.setInterval(() => {
      setAutoIndex(
        (current) =>
          (current + 1) % projects.length
      );
    }, 5000);

    return () => {
      window.clearInterval(interval);
    };
  }, [
    autoIndex,
    isPaused,
    isPopupOpen,
    reducedMotion,
  ]);

  /* ========================================== */
  /* PAGE ENTRY AND SCROLL ANIMATIONS */
  /* ========================================== */

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const context = gsap.context(() => {
          /* HERO IMAGE */

          gsap.fromTo(
            ".project-hero-image",
            {
              scale: 1.08,
            },
            {
              scale: 1,
              duration: 2,
              ease: "power3.out",
              clearProps: "transform",
            }
          );

          /* HERO TITLE */

          gsap.fromTo(
            ".hero-title-line",
            {
              yPercent: 110,
              opacity: 0,
            },
            {
              yPercent: 0,
              opacity: 1,
              duration: 1.2,
              stagger: 0.15,
              ease: "power4.out",
              clearProps: "transform,opacity",
            }
          );

          /* HERO DESCRIPTION AND BUTTON */

          gsap.fromTo(
            ".hero-reveal",
            {
              y: 25,
              opacity: 0,
            },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              delay: 0.4,
              stagger: 0.15,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );

          /* SCROLL REVEAL */

          const elements =
            gsap.utils.toArray<HTMLElement>(
              ".scroll-reveal"
            );

          elements.forEach((element) => {
            gsap.fromTo(
              element,
              {
                y: 35,
                opacity: 0,
              },
              {
                y: 0,
                opacity: 1,
                duration: 0.9,
                ease: "power3.out",
                clearProps: "transform,opacity",
                scrollTrigger: {
                  trigger: element,
                  start: "top 90%",
                  once: true,
                },
              }
            );
          });
        }, page);

        return () => context.revert();
      }
    );

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(frame);
      media.revert();
    };
  }, []);

  /* ========================================== */
  /* AUTOMATIC SLIDER ANIMATION */
  /* ========================================== */

  useEffect(() => {
    const slider = autoSliderRef.current;

    if (!slider || reducedMotion) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline();

      /* PROJECT CONTENT ANIMATION */

      timeline.fromTo(
        ".auto-slide-text",
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0
      );

      /* PROJECT IMAGE ANIMATION */

      timeline.fromTo(
        ".auto-slide-image",
        {
          opacity: 0,
          x: 100,
        },
        {
          opacity: 1,
          x: 0,
          duration: 1.1,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0
      );
    }, slider);

    return () => context.revert();
  }, [autoIndex, reducedMotion]);

  /* ========================================== */
  /* INTERACTIVE SHOWCASE ANIMATION */
  /* ========================================== */

  useEffect(() => {
    const showcase = showcaseContentRef.current;

    if (!showcase || reducedMotion) return;

    const context = gsap.context(() => {
      const timeline = gsap.timeline();

      timeline.fromTo(
        ".showcase-image",
        {
          opacity: 0,
          scale: 1.035,
        },
        {
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );

      timeline.fromTo(
        ".showcase-text",
        {
          opacity: 0,
          y: 18,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
        0.1
      );
    }, showcase);

    return () => context.revert();
  }, [activeIndex, reducedMotion]);

  /* ========================================== */
  /* PROJECT POPUP */
  /* ========================================== */

  useEffect(() => {
    const dialog = dialogRef.current;

    if (!dialog || !isPopupOpen) return;

    if (!dialog.open) {
      dialog.showModal();
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      if (dialog.open) {
        dialog.close();
      }

      document.body.style.overflow =
        previousOverflow;
    };
  }, [isPopupOpen]);

  /* ========================================== */
  /* PAGE CONTENT */
  /* ========================================== */

  return (
    <main
      ref={pageRef}
      className="min-h-screen overflow-hidden bg-[#071321] antialiased"
    >

      {/* ====================================== */}
      {/* SECTION 1: PROJECT HERO */}
      {/* ====================================== */}

      <section className="relative isolate flex min-h-[580px] items-end overflow-hidden bg-[#071321] text-white sm:min-h-[650px] lg:min-h-[760px]">

        {/* HERO BACKGROUND IMAGE */}

        <div className="project-hero-image absolute inset-0">

          <Image
            src="/bannerpro.png"
            alt="Prakash Engineering Works projects"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center"
          />

        </div>

        {/* HERO GRADIENT */}

        <div className="absolute inset-0 bg-gradient-to-t from-[#071321] via-[#071321]/35 to-[#071321]/10" />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[100px] bg-gradient-to-t from-[#071321] to-transparent" />

        {/* HERO CONTENT */}

        <div className="relative z-10 mx-auto w-full px-6 pb-16 sm:px-10 sm:pb-20 lg:px-14 lg:pb-24">

          <div className="hero-reveal mb-6 flex items-center gap-3">

            <span className="h-2 w-2 rounded-full bg-white" />

            <p className="text-[13px] font-medium text-white/90">

              Our Projects

            </p>

          </div>

          {/* MAIN TITLE */}

          <h1 className="text-[48px] font-medium leading-[1.04] tracking-[-0.045em] sm:text-[72px] lg:text-[100px] xl:text-[120px]">

            <span className="block overflow-hidden">

              <span className="hero-title-line block">

                Engineering

              </span>

            </span>

            <span className="block overflow-hidden">

              <span className="hero-title-line block">

                in every detail.

              </span>

            </span>

          </h1>

          {/* DESCRIPTION */}

          <p className="hero-reveal mt-7 max-w-[480px] text-[15px] leading-[1.8] text-[#cbd5e1] sm:text-[16px]">

            Discover our engineering and fabrication
            capabilities, where practical design
            meets precision workmanship.

          </p>

          {/* EXPLORE PROJECTS BUTTON */}

          <a
            href="#project-gallery"
            className="hero-reveal group mt-8 inline-flex items-center gap-4 text-[14px] font-medium text-white"
          >

            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/60 transition-colors duration-300 group-hover:bg-white group-hover:text-[#071321]">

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

            Explore Our Work

          </a>

        </div>

      </section>

      {/* ====================================== */}
      {/* SECTION 2: AUTOMATIC PROJECT SLIDER */}
      {/* ====================================== */}

      <section
        id="project-gallery"
        aria-labelledby="project-gallery-heading"
        className="relative isolate scroll-mt-24 overflow-hidden bg-[#071321] text-white"
      >

        {/* WELDING SPARKS */}

        <WeldingSparks />

        {/* SECTION CONTENT */}

        <div className="relative z-10 mx-auto w-full py-16 sm:py-20 lg:py-24">
          {/* SECTION HEADING */}

          <div className="scroll-reveal mb-10 px-6 sm:px-10 lg:mb-14 lg:px-14">

            <h2
              id="project-gallery-heading"
              className="text-[30px] font-medium leading-[1.2] tracking-[-0.025em] text-white sm:text-[38px] lg:text-[46px]"
            >

              Our Latest Projects

            </h2>

          </div>

          {/* AUTOMATIC SLIDER */}

          <div
            ref={autoSliderRef}
            className="grid w-full items-center gap-10 pl-6 sm:pl-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-12 lg:pl-14"
          >

            {/* LEFT SIDE CONTENT */}

            <div className="flex min-w-0 flex-col justify-center pr-6 sm:pr-10 lg:pr-4">

              {/* PROJECT TITLE */}

              <h3 className="auto-slide-text max-w-[550px] text-[34px] font-medium leading-[1.15] tracking-[-0.035em] text-white sm:text-[44px] lg:text-[52px] xl:text-[60px]">

                {autoProject.title}

              </h3>

              {/* PROJECT DESCRIPTION */}

              <p className="auto-slide-text mt-6 max-w-[430px] text-[15px] font-normal leading-[1.9] text-[#cbd5e1] sm:text-[16px]">

                {autoProject.description}

              </p>

            </div>

            {/* RIGHT SIDE IMAGES */}

            <div className="relative flex min-w-0 items-center gap-4 overflow-hidden sm:gap-6">

              {/* ACTIVE PROJECT IMAGE */}

              <div className="auto-slide-image group relative h-[350px] w-[80%] shrink-0 overflow-hidden bg-[#142337] sm:h-[450px] lg:h-[550px] xl:h-[620px]">

                <Image
                  key={autoProject.image}
                  src={autoProject.image}
                  alt={autoProject.title}
                  fill
                  sizes="(max-width: 1023px) 80vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                />

                {/* IMAGE OVERLAY */}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                {/* VIEW PROJECT BUTTON */}

                <button
                  type="button"
                  onClick={() =>
                    setSelectedProject(autoProject)
                  }
                  className="absolute bottom-5 right-5 flex cursor-pointer items-center gap-3 rounded-full bg-[#071321] px-5 py-3 text-[12px] font-medium text-white transition-colors duration-300 hover:bg-white hover:text-[#071321] sm:bottom-7 sm:right-7"
                >

                  View Project

                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M6 18L18 6M6 6H18V18" />
                  </svg>

                </button>

              </div>

              {/* NEXT PROJECT PREVIEW */}

              <button
                type="button"
                onClick={() =>
                  setAutoIndex(autoNextIndex)
                }
                aria-label={`Show ${autoNextProject.title}`}
                className="auto-slide-image group relative h-[290px] w-[65%] shrink-0 cursor-pointer overflow-hidden bg-[#142337] sm:h-[380px] lg:h-[460px] xl:h-[530px]"
              >

                <Image
                  key={autoNextProject.image}
                  src={autoNextProject.image}
                  alt={autoNextProject.title}
                  fill
                  sizes="(max-width: 1023px) 65vw, 40vw"
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div className="pointer-events-none absolute inset-0 bg-black/15 transition-colors duration-500 group-hover:bg-transparent" />

              </button>

            </div>

          </div>

          {/* PLAY AND PAUSE CONTROL */}

          <div className="mt-6 flex justify-end px-6 sm:px-10 lg:px-14">

            <button
              type="button"
              disabled={reducedMotion}
              onClick={() =>
                setIsPaused(
                  (current) => !current
                )
              }
              aria-label={
                reducedMotion
                  ? "Autoplay disabled by motion preference"
                  : isPaused
                    ? "Play slideshow"
                    : "Pause slideshow"
              }
              className="cursor-pointer text-[12px] text-[#94a3b8] transition-colors hover:text-white disabled:cursor-default disabled:opacity-50"
            >

              {reducedMotion
                ? "Autoplay disabled"
                : isPaused
                  ? "Play"
                  : "Pause"}

            </button>

          </div>

        </div>

      </section>

      {/* ====================================== */}
      {/* SECTION 3: INTERACTIVE PROJECT SHOWCASE */}
      {/* ====================================== */}

      <section
        ref={showcaseRef}
        id="project-showcase"
        className="scroll-mt-24 bg-[#f1f5f9] py-12 text-[#0b1d35] sm:py-16 lg:py-28"
      >

        <div className="mx-auto w-full px-4 sm:px-10 lg:px-14">

          {/* SECTION INTRODUCTION */}

          <div className="scroll-reveal mb-8 flex flex-col justify-between gap-4 sm:mb-12 sm:gap-6 lg:mb-16 lg:flex-row lg:items-end">

            <div>

              <p className="mb-3 text-[11px] font-medium uppercase tracking-[0.15em] text-[#64748b] sm:mb-5 sm:text-[12px]">

                Explore Our Expertise

              </p>

              <h2 className="text-[30px] font-medium leading-[1.15] tracking-[-0.035em] sm:text-[48px] lg:text-[60px]">

                Precision in practice.

              </h2>

            </div>

            <p className="max-w-[370px] text-[14px] leading-[1.7] text-[#475569] sm:text-[16px] sm:leading-[1.8]">

              Explore the possibilities of custom
              engineering and architectural fabrication.

            </p>

          </div>

          {/* INTERACTIVE PROJECT LAYOUT */}

          <div className="grid grid-cols-[minmax(0,42fr)_minmax(0,58fr)] items-start gap-3 sm:gap-6 md:gap-8 lg:grid-cols-[0.8fr_1.5fr] lg:gap-20">

            {/* LEFT SIDE PROJECT LIST */}

            <div className="scroll-reveal min-w-0">

              {projects.map((project, index) => {
                const isActive =
                  activeIndex === index;

                return (

                  <button
                    key={project.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() =>
                      selectProject(index)
                    }
                    className={`group flex w-full cursor-pointer items-center justify-between gap-1.5 border-b border-[#cbd5e1] py-2.5 text-left transition-colors duration-300 sm:gap-3 sm:py-4 lg:gap-4 lg:py-7 ${isActive ? "text-[#0b1d35]" : "text-[#64748b] hover:text-[#0b1d35]"}`}
                  >

                    <div className="flex min-w-0 items-start gap-1.5 sm:items-center sm:gap-3 lg:gap-5">

                      <span className="shrink-0 pt-0.5 text-[10px] tabular-nums sm:pt-0 sm:text-[12px]">

                        {project.id}

                      </span>

                      <span className="min-w-0 text-[12px] font-medium leading-[1.35] sm:text-[15px] sm:leading-[1.4] lg:text-[21px]">

                        {project.title}

                      </span>

                    </div>

                    <span
                      className={`shrink-0 transition-all duration-300 ${isActive ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`}
                    >

                      <Arrow
                        direction="right"
                        className="h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-6 lg:w-6"
                      />

                    </span>

                  </button>

                );
              })}

              {/* MANUAL NAVIGATION */}

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 sm:mt-6 lg:mt-10 lg:flex-nowrap">

                <div className="flex items-center gap-1.5 sm:gap-2.5 lg:gap-3">

                  {/* PREVIOUS PROJECT */}

                  <button
                    type="button"
                    onClick={previousProject}
                    aria-label="Previous project"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#0b1d35] text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white sm:h-10 sm:w-10 lg:h-12 lg:w-12"
                  >

                    <Arrow
                      direction="left"
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-6 lg:w-6"
                    />

                  </button>

                  {/* NEXT PROJECT */}

                  <button
                    type="button"
                    onClick={nextProject}
                    aria-label="Next project"
                    className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#0b1d35] text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white sm:h-10 sm:w-10 lg:h-12 lg:w-12"
                  >

                    <Arrow
                      direction="right"
                      className="h-3.5 w-3.5 sm:h-4 sm:w-4 lg:h-6 lg:w-6"
                    />

                  </button>

                </div>

                {/* PROJECT COUNTER */}

                <div className="flex items-center gap-1 text-[11px] font-medium tabular-nums sm:gap-2 sm:text-[13px] lg:gap-3 lg:text-[14px]">

                  <span>

                    {String(
                      activeIndex + 1
                    ).padStart(2, "0")}

                  </span>

                  <span className="text-[#94a3b8]">

                    /

                  </span>

                  <span className="text-[#64748b]">

                    {String(
                      projects.length
                    ).padStart(2, "0")}

                  </span>

                </div>

              </div>

            </div>

            {/* RIGHT SIDE ACTIVE PROJECT */}

            <div ref={showcaseContentRef} className="min-w-0">

              {/* PROJECT IMAGE */}

              <div className="relative aspect-[4/3] overflow-hidden bg-[#e2e8f0] lg:aspect-[16/11]">

                <div
                  key={activeProject.id}
                  className="showcase-image absolute inset-0"
                >

                  <Image
                    src={activeProject.image}
                    alt={activeProject.title}
                    fill
                    sizes="(max-width: 1023px) 58vw, 65vw"
                    className="object-cover object-center"
                  />

                </div>

              </div>

              {/* PROJECT DETAILS */}

              <div className="mt-3.5 flex flex-col justify-between gap-3 sm:mt-5 sm:flex-row sm:items-start sm:gap-4 lg:mt-7 lg:gap-5">

                <div className="min-w-0 max-w-[520px]">

                  <h3 className="showcase-text text-[17px] font-medium leading-[1.25] sm:text-[24px] sm:leading-[1.3] lg:text-[32px] lg:leading-[1.5]">

                    {activeProject.title}

                  </h3>

                  <p className="showcase-text mt-1.5 text-[12px] leading-[1.6] text-[#475569] sm:mt-2 sm:text-[14px] sm:leading-[1.7] lg:mt-3 lg:text-[15px] lg:leading-[1.8]">

                    {activeProject.description}

                  </p>

                </div>

                {/* CONTACT ARROW */}

                <Link
                  href="/contact"
                  aria-label={`Enquire about ${activeProject.title}`}
                  className="showcase-text flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0b1d35] text-white transition-colors duration-300 hover:bg-[#243c59] sm:h-10 sm:w-10 lg:h-12 lg:w-12"
                >

                  <Arrow className="h-4 w-4 sm:h-5 sm:w-5 lg:h-6 lg:w-6" />

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ====================================== */}
      {/* PROJECT DETAILS POPUP */}
      {/* ====================================== */}

      {selectedProject && (

        <dialog
          ref={dialogRef}
          aria-label={selectedProject.title}
          onCancel={(event) => {
            event.preventDefault();
            setSelectedProject(null);
          }}
          onClick={(event) => {
            if (
              event.target === event.currentTarget
            ) {
              setSelectedProject(null);
            }
          }}
          className="fixed inset-0 m-auto max-h-[94svh] w-[94%] max-w-[1100px] overflow-y-auto rounded-xl border-0 bg-white p-0 text-[#0b1d35] backdrop:bg-[#071321]/90 backdrop:backdrop-blur-sm"
        >

          <div className="relative">

            {/* CLOSE BUTTON */}

            <button
              type="button"
              onClick={() =>
                setSelectedProject(null)
              }
              aria-label="Close project details"
              className="absolute right-4 top-4 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-white text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white"
            >

              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M6 6L18 18M18 6L6 18" />
              </svg>

            </button>

            {/* FULL PROJECT IMAGE */}

            <div className="relative h-[40svh] min-h-[250px] w-full bg-[#071321] sm:h-[55svh]">

              <Image
                src={selectedProject.image}
                alt={selectedProject.title}
                fill
                sizes="(max-width: 1100px) 94vw, 1100px"
                className="object-contain"
              />

            </div>

            {/* PROJECT INFORMATION */}

            <div className="flex flex-col justify-between gap-6 p-6 sm:p-10 lg:flex-row lg:items-end">

              <div className="max-w-[650px]">

                <h2 className="text-[28px] font-medium leading-[1.2] tracking-[-0.025em] sm:text-[36px]">

                  {selectedProject.title}

                </h2>

                <p className="mt-4 text-[15px] leading-[1.8] text-[#475569]">

                  {selectedProject.description}

                </p>

              </div>

              <Link
                href="/contact"
                className="inline-flex w-fit shrink-0 items-center gap-4 rounded-full bg-[#0b1d35] px-6 py-4 text-[13px] font-medium text-white transition-colors duration-300 hover:bg-[#243c59]"
              >

                Enquire Now

                <Arrow />

              </Link>

            </div>

          </div>

        </dialog>

      )}

    </main>
  );
}
