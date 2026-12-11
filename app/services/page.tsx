
"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

gsap.registerPlugin(ScrollTrigger);

/* ========================================== */
/* SERVICE DATA */
/* ========================================== */

const services = [
  {
    id: "engineering",
    title: "Engineering Works",
    image: "/service-images/engineering.webp",
    description:
      "Practical engineering solutions with precision, quality workmanship and attention to detail.",
  },
  {
    id: "fabrication",
    title: "Metal Fabrication",
    image: "/service-images/fabrication.webp",
    description:
      "Custom metal fabrication for residential, commercial and industrial requirements.",
  },
  {
    id: "structural",
    title: "Structural Works",
    image: "/service-images/structural.webp",
    description:
      "Reliable steel structures and frameworks built around strength and functionality.",
  },
  {
    id: "roofing",
    title: "Roofing Solutions",
    image: "/service-images/roofing.webp",
    description:
      "Durable metal roofing solutions for residential, commercial and industrial spaces.",
  },
  {
    id: "gates",
    title: "Gates & Railings",
    image: "/service-images/gates.webp",
    description:
      "Custom-designed gates and railings combining functionality, security and appearance.",
  },
  {
    id: "pergola",
    title: "Steel Pergolas",
    image: "/service-images/pergola.webp",
    description:
      "Contemporary steel pergolas and outdoor structures tailored to your requirements.",
  },
];

/* ========================================== */
/* FEATURED SERVICES */
/* ========================================== */

const featuredServices = [
  services[2],
  services[1],
  services[3],
];

/* ========================================== */
/* STATISTICS */
/* ========================================== */

const statistics = [
  {
    value: 100,
    label: "Completed projects",
  },
  {
    value: 10,
    label: "Years of experience",
  },
  {
    value: 70,
    label: "Satisfied customers",
  },
  {
    value: 7,
    label: "Skilled team members",
  },
];

/* ========================================== */
/* WORK PROCESS */
/* ========================================== */

const process = [
  {
    number: "01",
    title: "Consultation & Planning",
    image: "/service-images/planning.webp",
    description:
      "Understanding your requirements and planning a suitable engineering solution.",
  },
  {
    number: "02",
    title: "Precision Fabrication",
    image: "/service-images/workshop.webp",
    description:
      "Careful material selection, accurate measurements and quality fabrication.",
  },
  {
    number: "03",
    title: "Installation & Completion",
    image: "/service-images/installation.webp",
    description:
      "Coordinated installation with attention to detail and quality workmanship.",
  },
];

/* ========================================== */
/* FAQ DATA */
/* ========================================== */

const faqs = [
  {
    question: "What engineering services do you offer?",
    answer:
      "Prakash Engineering Works offers engineering works, metal fabrication, structural works, roofing solutions, gates, railings and steel pergolas.",
  },
  {
    question: "Do you provide custom metal fabrication?",
    answer:
      "Yes. Metal fabrication solutions can be tailored to the design, dimensions and functional requirements of residential, commercial and industrial projects.",
  },
  {
    question: "What types of roofing solutions do you provide?",
    answer:
      "Our roofing services include residential roofing, industrial roofing, metal roofing, polycarbonate roofing and car porch roofing.",
  },
  {
    question: "Do you undertake residential and commercial projects?",
    answer:
      "Yes. Our engineering and fabrication services cater to residential, commercial and industrial project requirements.",
  },
  {
    question: "Can you manufacture custom gates and railings?",
    answer:
      "Yes. Gates and railings can be designed and fabricated according to your preferred dimensions, appearance and functional requirements.",
  },
  {
    question: "How can I request a project estimate?",
    answer:
      "You can contact our team through the website and share your project requirements. The team can discuss suitable solutions and provide further information regarding the estimate.",
  },
];

/* ========================================== */
/* ARROW ICON */
/* ========================================== */

function Arrow() {
  return (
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
      <path d="M5 19L19 5M5 5H19V19" />
    </svg>
  );
}

/* ========================================== */
/* CUSTOM ENGINEERING ICONS */
/* ========================================== */

function ServiceIcon({
  type,
  className = "",
}: {
  type: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* ENGINEERING */}

      {type === "engineering" && (
        <>
          <circle cx="40" cy="18" r="6" />
          <path d="M35 23L17 66L23 69L40 32" />
          <path d="M45 23L63 66L57 69L40 32" />
          <path d="M25 47H55" />
          <path d="M40 8V12" />
          <path d="M40 43V52" />
          <path d="M14 72H66" />
        </>
      )}

      {/* METAL FABRICATION */}

      {type === "fabrication" && (
        <>
          <path d="M12 30H68V39H12Z" />
          <path d="M24 39L30 48H50L56 39" />
          <path d="M35 48V58H24V66H56V58H45V48" />
          <path d="M19 30L25 23H55L62 30" />
          <path d="M40 8V16" />
          <path d="M25 12L30 19" />
          <path d="M55 12L50 19" />
          <path d="M12 19L19 23" />
          <path d="M68 19L61 23" />
        </>
      )}

      {/* STRUCTURAL WORKS */}

      {type === "structural" && (
        <>
          <path d="M13 20L45 8L67 18L35 31Z" />
          <path d="M13 20V28L35 39L67 26V18" />
          <path d="M29 36V55L49 47V34" />
          <path d="M13 57L29 51" />
          <path d="M49 44L67 51L35 64L13 57Z" />
          <path d="M13 57V65L35 76L67 63V51" />
          <path d="M35 31V39" />
          <path d="M35 64V76" />
        </>
      )}

      {/* ROOFING */}

      {type === "roofing" && (
        <>
          <path d="M7 35L40 12L73 35" />
          <path d="M13 35L40 17L67 35" />
          <path d="M15 35V66H65V35" />
          <path d="M15 35H65" />
          <path d="M15 35L28 47L40 35L52 47L65 35" />
          <path d="M28 47V35M52 47V35" />
          <path d="M34 66V50H46V66" />
        </>
      )}

      {/* GATES AND RAILINGS */}

      {type === "gates" && (
        <>
          <rect x="10" y="14" width="8" height="54" />
          <rect x="62" y="14" width="8" height="54" />
          <rect x="18" y="24" width="44" height="36" />
          <path d="M40 24V60" />
          <path d="M25 24V60M32 24V60M48 24V60M55 24V60" />
          <path d="M18 35H62M18 49H62" />
          <path d="M36 42H38M42 42H44" />
          <path d="M7 68H73" />
        </>
      )}

      {/* PERGOLA */}

      {type === "pergola" && (
        <>
          <path d="M10 28L33 13H72L49 28Z" />
          <path d="M10 28V34H49L72 19V13" />
          <path d="M15 34V69M45 34V69" />
          <path d="M67 23V55M35 34V55" />
          <path d="M15 69L45 69L67 55" />
          <path d="M20 28L43 13M30 28L53 13M40 28L63 13" />
          <path d="M21 34L21 69M51 33L51 65" />
        </>
      )}
    </svg>
  );
}

/* ========================================== */
/* REUSABLE BUTTON */
/* ========================================== */

function ActionButton({
  href,
  children,
  light = false,
}: {
  href: string;
  children: React.ReactNode;
  light?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-4 rounded-md border px-6 py-3.5 text-[14px] font-medium transition-all duration-300 ${light ? "border-white/50 bg-white/10 text-white hover:bg-white hover:text-[#071321]" : "border-[#0b1d35] bg-[#0b1d35] text-white hover:bg-[#243c59]"}`}
    >
      {children}

      <span className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        <Arrow />
      </span>
    </Link>
  );
}

/* ========================================== */
/* SERVICES PAGE */
/* ========================================== */

export default function ServicesPage() {
  const pageRef = useRef<HTMLElement>(null);
  const statisticsRef = useRef<HTMLDivElement>(null);

  /* ========================================== */
  /* GSAP ANIMATIONS */
  /* ========================================== */

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const mm = gsap.matchMedia();

    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const context = gsap.context(() => {

          /* HERO IMAGE */

          gsap.fromTo(
            ".service-hero-image",
            {
              scale: 1.08,
            },
            {
              scale: 1,
              duration: 2.4,
              ease: "power3.out",
              clearProps: "transform",
            }
          );

          /* HERO CONTENT */

          gsap.fromTo(
            ".hero-reveal",
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1.1,
              delay: 0.25,
              stagger: 0.15,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );

          /* FEATURED SERVICE CARDS */

          gsap.fromTo(
            ".featured-service-card",
            {
              opacity: 0,
              y: 55,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.16,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ".featured-service-grid",
                start: "top 90%",
                once: true,
              },
            }
          );

          /* GENERAL SCROLL REVEAL */

          gsap.utils
            .toArray<HTMLElement>(".service-reveal")
            .forEach((element) => {
              gsap.fromTo(
                element,
                {
                  opacity: 0,
                  y: 35,
                },
                {
                  opacity: 1,
                  y: 0,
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

          /* ENGINEERING SERVICE GRID */

          gsap.fromTo(
            ".engineering-service-item",
            {
              opacity: 0,
              y: 30,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.75,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ".engineering-service-grid",
                start: "top 85%",
                once: true,
              },
            }
          );

          /* ANIMATED STATISTICS */

          const statisticsSection =
            statisticsRef.current;

          if (statisticsSection) {
            const counters =
              statisticsSection.querySelectorAll<HTMLElement>(
                ".stat-counter"
              );

            const timeline = gsap.timeline({
              scrollTrigger: {
                trigger: statisticsSection,
                start: "top 90%",
                once: true,
              },
            });

            counters.forEach((counter, index) => {
              const target = Number(
                counter.dataset.value || 0
              );

              const number = {
                value: 0,
              };

              timeline.to(
                number,
                {
                  value: target,
                  duration: 2.2,
                  ease: "power2.out",
                  onUpdate: () => {
                    counter.textContent =
                      Math.round(number.value) + "+";
                  },
                },
                index * 0.12
              );
            });
          }
        }, page);

        return () => {
          context.revert();

          statisticsRef.current
            ?.querySelectorAll<HTMLElement>(
              ".stat-counter"
            )
            .forEach((counter) => {
              counter.textContent =
                `${counter.dataset.value}+`;
            });
        };
      }
    );

    const frame = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(frame);
      mm.revert();
    };
  }, []);

  return (
    <main
      ref={pageRef}
      className={`${inter.className} min-h-screen overflow-hidden bg-white text-[#0b1d35] antialiased`}
    >

      {/* ========================================== */}
      {/* 01 — FULL WIDTH INDUSTRIAL HERO */}
      {/* ========================================== */}

      <section className="relative isolate overflow-hidden bg-[#071321] text-white">

        {/* HERO IMAGE CONTAINER */}

        <div className="relative flex min-h-[580px] items-end justify-center overflow-hidden sm:min-h-[650px] lg:min-h-[760px]">

          {/* BACKGROUND IMAGE */}

          <div className="service-hero-image absolute inset-0">

            <Image
              src="/service-images/fabrication.webp"
              alt="Precision welding and metal fabrication inside an engineering workshop"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />

          </div>

          {/* DARK IMAGE OVERLAY */}

          <div className="absolute inset-0 bg-[#071321]/20" />

          {/* HERO GRADIENT */}

          <div className="absolute inset-0 bg-gradient-to-t from-[#071321] via-[#071321]/45 to-transparent" />

          {/* BOTTOM FADE */}

          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#071321] to-transparent" />

          {/* HERO CONTENT */}

          <div className="relative z-10 mx-auto w-full max-w-[1100px] px-6 pb-24 pt-36 text-center sm:px-10 sm:pb-28 lg:pb-36">

            <p className="hero-reveal mb-5 text-[13px] font-medium uppercase tracking-[0.2em] text-[#cbd5e1]">

              Prakash Engineering Works

            </p>

            <h1 className="hero-reveal text-[36px] font-semibold leading-[1.12] tracking-[-0.035em] text-white sm:text-[48px] lg:text-[64px]">

              Precision Engineering

              <span className="block">

                & Metal Fabrication

              </span>

            </h1>

            <p className="hero-reveal mx-auto mt-6 max-w-[650px] text-[15px] leading-[1.8] text-[#e2e8f0] sm:text-[16px]">

              Expert engineering, structural fabrication
              and roofing solutions built for strength,
              durability and lasting performance.

            </p>

            <div className="hero-reveal mt-8">

              <ActionButton href="/contact" light>

                Get a Project Estimate

              </ActionButton>

            </div>

          </div>

        </div>

        {/* ========================================== */}
        {/* FEATURED SERVICE CARDS */}
        {/* ========================================== */}

        <div className="relative z-20 mx-auto -mt-12 max-w-[1200px] px-6 pb-16 sm:px-10 lg:-mt-20 lg:px-14 lg:pb-24">

          <div className="featured-service-grid grid gap-5 md:grid-cols-3">

            {featuredServices.map((service) => (

              <article
                key={service.id}
                className="featured-service-card group relative flex h-full flex-col overflow-hidden rounded-xl border border-white/15 bg-gradient-to-br from-[#263544] via-[#172635] to-[#111d2b] p-7 transition-colors duration-500 hover:border-white/40 lg:p-8"
              >

                {/* SUBTLE TOP HIGHLIGHT */}

                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />

                {/* ENGINEERING ICON */}

                <ServiceIcon
                  type={service.id}
                  className="mb-6 h-[70px] w-[70px] text-[#cbd5e1] transition-transform duration-500 group-hover:-translate-y-1"
                />

                {/* CARD TITLE */}

                <h2 className="max-w-[250px] text-[25px] font-medium leading-[1.25] tracking-[-0.02em] text-white lg:text-[28px]">

                  {service.title}

                </h2>

                {/* CARD DESCRIPTION */}

                <p className="mt-4 flex-1 text-[14px] leading-[1.8] text-[#cbd5e1]">

                  {service.description}

                </p>

                {/* CARD LINK */}

                <Link
                  href={`#service-${service.id}`}
                  className="mt-7 inline-flex w-fit items-center gap-3 text-[13px] font-medium text-white transition-colors hover:text-[#94a3b8]"
                >

                  Explore Service

                  <Arrow />

                </Link>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* ========================================== */}
      {/* 02 — COMPLETE ENGINEERING SOLUTIONS */}
      {/* ========================================== */}

      <section
        id="services"
        className="relative scroll-mt-24 bg-white py-20 lg:py-28"
      >

        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">

          {/* SECTION HEADING */}

          <div className="service-reveal mx-auto mb-12 max-w-[750px] text-center lg:mb-16">

            <h2 className="text-[32px] font-medium leading-[1.2] tracking-[-0.025em] sm:text-[42px] lg:text-[48px]">

              Complete Engineering Solutions

            </h2>

            <p className="mx-auto mt-5 max-w-[580px] text-[15px] leading-[1.8] text-[#475569]">

              Comprehensive engineering and fabrication
              services tailored to residential, commercial
              and industrial project requirements.

            </p>

          </div>

          {/* SIX SERVICE ICONS */}

          <div className="engineering-service-grid grid overflow-hidden rounded-lg border border-[#e2e8f0] bg-[#e2e8f0] gap-px sm:grid-cols-2 lg:grid-cols-3">

            {services.map((service) => (

              <article
                id={`service-${service.id}`}
                key={service.id}
                className="engineering-service-item group flex scroll-mt-28 flex-col items-center bg-white px-7 py-10 text-center transition-colors duration-500 hover:bg-[#f1f5f9] lg:px-10 lg:py-12"
              >

                {/* SERVICE ICON */}

                <ServiceIcon
                  type={service.id}
                  className="mb-6 h-[85px] w-[85px] text-[#0b1d35] transition-transform duration-500 group-hover:-translate-y-2"
                />

                {/* SERVICE TITLE */}

                <h3 className="text-[21px] font-medium leading-[1.3] tracking-[-0.015em] lg:text-[23px]">

                  {service.title}

                </h3>

                {/* SERVICE DESCRIPTION */}

                <p className="mt-4 max-w-[290px] text-[14px] leading-[1.8] text-[#475569]">

                  {service.description}

                </p>

                {/* SERVICE LINK */}

                <Link
                  href="/contact"
                  className="mt-6 inline-flex items-center gap-2 text-[13px] font-medium text-[#0b1d35] transition-colors hover:text-[#64748b]"
                >

                  Enquire Now

                  <Arrow />

                </Link>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* ========================================== */}
      {/* 03 — INDUSTRIAL PORTFOLIO AND COMPANY */}
      {/* ========================================== */}

      <section className="bg-[#071321] py-12 text-white lg:py-16">

        <div className="mx-auto grid max-w-[1440px] gap-5 px-6 sm:px-10 lg:grid-cols-2 lg:px-14">

          {/* ========================================== */}
          {/* PROJECT PORTFOLIO */}
          {/* ========================================== */}

          <article className="service-reveal flex h-full flex-col rounded-xl border border-white/10 bg-[#142337] p-6 sm:p-8">

            <h2 className="mb-7 text-center text-[26px] font-medium tracking-[-0.02em] sm:text-[30px]">

              Our Project Portfolio

            </h2>

            {/* PROJECT IMAGES */}

            <div className="grid grid-cols-2 gap-3">

              <div className="group relative aspect-[4/3] overflow-hidden rounded-md">

                <Image
                  src="/service-images/structural.webp"
                  alt="Structural steel framework"
                  fill
                  sizes="(max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <p className="absolute bottom-4 left-4 text-[12px] font-medium text-white">

                  Structural Works

                </p>

              </div>

              <div className="group relative aspect-[4/3] overflow-hidden rounded-md">

                <Image
                  src="/service-images/roofing.webp"
                  alt="Metal roofing construction"
                  fill
                  sizes="(max-width: 1023px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

                <p className="absolute bottom-4 left-4 text-[12px] font-medium text-white">

                  Roofing Solutions

                </p>

              </div>

            </div>

            <p className="mx-auto mt-6 max-w-[420px] text-center text-[14px] leading-[1.8] text-[#cbd5e1]">

              Discover engineering solutions where
              practical design meets precision workmanship.

            </p>

            <div className="mt-auto pt-6 text-center">

              <ActionButton href="/projects" light>

                Explore Our Projects

              </ActionButton>

            </div>

          </article>

          {/* ========================================== */}
          {/* QUALITY AND WORKMANSHIP */}
          {/* ========================================== */}

          <article className="service-reveal relative isolate flex min-h-[400px] flex-col justify-end overflow-hidden rounded-xl border border-white/10">

            <Image
              src="/service-images/workshop.webp"
              alt="Skilled engineering and fabrication workmanship"
              fill
              sizes="(max-width: 1023px) 100vw, 50vw"
              className="object-cover"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#071321] via-[#071321]/65 to-[#071321]/10" />

            <div className="relative z-10 p-7 sm:p-9">

              <h2 className="text-[30px] font-medium leading-[1.2] tracking-[-0.025em] sm:text-[36px]">

                Quality in Every Detail.

              </h2>

              <p className="mt-5 max-w-[480px] text-[15px] leading-[1.8] text-[#cbd5e1]">

                At Prakash Engineering Works, we combine
                practical experience, skilled craftsmanship
                and careful planning to deliver dependable
                engineering and fabrication solutions.

              </p>

              <div className="mt-7">

                <Link
                  href="/about"
                  className="inline-flex items-center gap-3 border-b border-white/40 pb-2 text-[14px] font-medium text-white transition-colors hover:text-[#94a3b8]"
                >

                  More About Us

                  <Arrow />

                </Link>

              </div>

            </div>

          </article>

          {/* ========================================== */}
          {/* INDUSTRIAL STATISTICS */}
          {/* ========================================== */}

          <article
            ref={statisticsRef}
            className="service-reveal rounded-xl bg-white p-7 text-[#0b1d35] sm:p-9"
          >

            <h2 className="mb-8 text-center text-[26px] font-medium tracking-[-0.02em] sm:text-[30px]">

              Our Achievements

            </h2>

            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-md bg-[#e2e8f0]">

              {statistics.map((stat) => (

                <div
                  key={stat.label}
                  className="bg-white px-3 py-8 text-center"
                >

                  <p
                    data-value={stat.value}
                    className="stat-counter text-[44px] font-semibold leading-none tracking-[-0.04em] tabular-nums sm:text-[54px] lg:text-[60px]"
                  >

                    {stat.value}+

                  </p>

                  <p className="mt-4 text-[13px] leading-[1.5] text-[#475569] sm:text-[14px]">

                    {stat.label}

                  </p>

                </div>

              ))}

            </div>

          </article>

          {/* ========================================== */}
          {/* TEAM SHOWCASE */}
          {/* ========================================== */}

          <article className="service-reveal flex h-full flex-col rounded-xl bg-white p-7 text-[#0b1d35] sm:p-9">

            <h2 className="mb-7 text-center text-[26px] font-medium tracking-[-0.02em] sm:text-[30px]">

              Our Skilled Workforce

            </h2>

            <div className="group relative aspect-[16/10] overflow-hidden rounded-md bg-[#f1f5f9]">

              <Image
                src="/photo11.png"
                alt="Prakash Engineering Works team"
                fill
                sizes="(max-width: 1023px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
              />

            </div>

            <p className="mt-6 text-center text-[14px] leading-[1.8] text-[#475569]">

              Skilled professionals committed to quality
              workmanship and dependable engineering solutions.

            </p>

            <div className="mt-auto pt-6 text-center">

              <Link
                href="/about"
                className="inline-flex items-center gap-3 border-b border-[#0b1d35] pb-2 text-[14px] font-medium transition-colors hover:text-[#64748b]"
              >

                Meet Our Team

                <Arrow />

              </Link>

            </div>

          </article>

        </div>

      </section>

      {/* ========================================== */}
      {/* 04 — WORK PROCESS */}
      {/* ========================================== */}

      <section className="bg-[#f1f5f9] py-20 lg:py-28">

        <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">

          {/* SECTION HEADING */}

          <div className="service-reveal mx-auto mb-12 max-w-[700px] text-center">

            <h2 className="text-[32px] font-medium leading-[1.2] tracking-[-0.025em] sm:text-[42px] lg:text-[48px]">

              From Concept to Completion

            </h2>

            <p className="mt-5 text-[15px] leading-[1.8] text-[#475569]">

              A practical and organised approach to engineering,
              fabrication and installation.

            </p>

          </div>

          {/* PROCESS CARDS */}

          <div className="grid gap-6 md:grid-cols-3">

            {process.map((item) => (

              <article
                key={item.number}
                className="service-reveal group h-full overflow-hidden rounded-xl border border-[#e2e8f0] bg-white"
              >

                {/* PROCESS IMAGE */}

                <div className="relative aspect-[16/11] overflow-hidden">

                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent" />

                </div>

                {/* PROCESS CONTENT */}

                <div className="p-7 lg:p-8">

                  <p className="mb-5 text-[34px] font-medium tracking-[-0.03em] text-[#94a3b8]">

                    {item.number}

                  </p>

                  <h3 className="text-[22px] font-medium leading-[1.3] tracking-[-0.02em]">

                    {item.title}

                  </h3>

                  <p className="mt-4 text-[14px] leading-[1.8] text-[#475569]">

                    {item.description}

                  </p>

                </div>

              </article>

            ))}

          </div>

        </div>

      </section>

      {/* ========================================== */}
      {/* 05 — FAQ SECTION */}
      {/* ========================================== */}

      {/* ========================================== */}
      {/* 05 — FAQ SECTION */}
      {/* ========================================== */}

      <section className="bg-white py-16 lg:py-20">

        <div className="mx-auto grid w-full items-start gap-10 px-6 sm:px-10 lg:grid-cols-[0.8fr_1.4fr] lg:gap-16 lg:px-14">

          {/* FAQ LEFT CONTENT */}

          <div className="service-reveal min-w-0">

            <h2 className="text-[30px] font-medium leading-[1.25] tracking-normal sm:text-[36px] lg:text-[40px] xl:text-[44px]">

              Frequently

              <span className="block">
                Asked Questions
              </span>

            </h2>

            <p className="mt-6 max-w-[420px] text-[15px] leading-[1.8] text-[#475569]">

              Find answers to common questions about our
              engineering, fabrication and roofing services.

            </p>

            <div className="mt-8">

              <ActionButton href="/contact">

                Ask a Question

              </ActionButton>

            </div>

          </div>

          {/* FAQ ACCORDION */}

          <div className="min-w-0 space-y-3">

            {faqs.map((faq, index) => (

              <div
                key={faq.question}
                className="service-reveal"
              >

                <details
                  name="services-faq"
                  open={index === 0}
                  className="group overflow-hidden rounded-md border border-[#e2e8f0] bg-white transition-colors duration-300 open:bg-[#f8fafc]"
                >

                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 px-6 py-5 text-[15px] font-medium leading-[1.5] [&::-webkit-details-marker]:hidden">

                    {faq.question}

                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#0b1d35] text-[20px] transition-all duration-300 group-open:rotate-45 group-open:bg-[#0b1d35] group-open:text-white">

                      +

                    </span>

                  </summary>

                  <p className="px-6 pb-6 pr-12 text-[14px] leading-[1.8] text-[#475569]">

                    {faq.answer}

                  </p>

                </details>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* ========================================== */}
      {/* 06 — CONTACT CTA */}
      {/* ========================================== */}

      <section className="relative isolate overflow-hidden bg-[#071321] text-white">

        {/* BACKGROUND IMAGE */}

        <Image
          src="/service-images/contact.webp"
          alt="Engineering plans and structural construction"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />

        {/* DARK OVERLAY */}

        <div className="absolute inset-0 bg-[#071321]/85" />

        {/* CTA CONTENT */}

        <div className="service-reveal relative z-10 mx-auto max-w-[1320px] px-6 py-20 text-center sm:px-10 lg:px-14 lg:py-28">

          <h2 className="mx-auto max-w-[850px] text-[34px] font-medium leading-[1.2] tracking-[-0.03em] sm:text-[46px] lg:text-[56px]">

            Have an engineering project in mind?

          </h2>

          <p className="mx-auto mt-6 max-w-[580px] text-[15px] leading-[1.8] text-[#cbd5e1] sm:text-[16px]">

            Whether you need structural engineering,
            metal fabrication or roofing solutions,
            we are ready to discuss your requirements.

          </p>

          <div className="mt-8">

            <ActionButton href="/contact" light>

              Discuss Your Project

            </ActionButton>

          </div>

        </div>

      </section>

    </main>
  );
}
