"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  BadgeCheck,
  DraftingCompass,
  Handshake,
  ShieldCheck,
  Users,
  Ruler,
  BrickWall,
  HeartHandshake,
} from "lucide-react";
const statistics = [
  {
    value: 10,
    suffix: "+",
    label: "Years of experience",
  },
  {
    value: 100,
    suffix: "+",
    label: "Successfully completed projects",
  },
  {
    value: 70,
    suffix: "+",
    label: "Satisfied customers",
  },
  {
    value: 7,
    suffix: "+",
    label: "Skilled team members",
  },
];

const expertise = [
  "Metal Fabrication",
  "Structural Engineering",
  "Roofing Solutions",
  "Steel Pergolas",
  "Gates & Railings",
  "Polycarbonate Roofing",
  "Custom Metalwork",
  "Sunshades",
];

const principles = [
  {
    number: "01",
    icon: BadgeCheck,
    title: "Quality First",
    description:
      "We focus on quality materials and careful workmanship throughout every stage of a project.",
  },
  {
    number: "02",
    icon: DraftingCompass,
    title: "Precision Engineering",
    description:
      "Attention to detail helps us deliver practical, accurate and dependable fabrication solutions.",
  },
  {
    number: "03",
    icon: Handshake,
    title: "Reliable Service",
    description:
      "We work towards dependable project execution and clear communication with our customers.",
  },
  {
    number: "04",
    icon: ShieldCheck,
    title: "Safety Matters",
    description:
      "We recognise the importance of safe working practices during fabrication and installation.",
  },
  {
    number: "05",
    icon: Users,
    title: "People First",
    description:
      "Our skilled team brings dedication, practical knowledge and craftsmanship to every project.",
  },
  {
    number: "06",
    icon: Ruler,
    title: "Practical Design",
    description:
      "We develop engineering solutions that balance functionality, strength and appearance.",
  },
  {
    number: "07",
    icon: BrickWall,
    title: "Built for Durability",
    description:
      "Our approach prioritises durable materials and structures designed for lasting performance.",
  },
  {
    number: "08",
    icon: HeartHandshake,
    title: "Customer Commitment",
    description:
      "We aim to understand customer requirements and deliver solutions that meet their expectations.",
  },
];
export default function AboutPage() {
  const pageRef = useRef<HTMLElement>(null);
  const statisticsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const page = pageRef.current;
    const statisticsSection = statisticsRef.current;

    if (!page || !statisticsSection) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const ctx = gsap.context(() => {

        // ====================================
        // HERO CONTENT ANIMATION
        // ====================================

        const heroTimeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        heroTimeline.fromTo(
          ".about-title-line",
          {
            yPercent: 110,
            opacity: 0,
          },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.18,
          }
        );

        heroTimeline.fromTo(
          ".about-header-copy",
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.15,
          },
          0.3
        );

        heroTimeline.fromTo(
          ".about-feature",
          {
            opacity: 0,
            y: 15,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.12,
          },
          0.5
        );

        // ====================================
        // HERO IMAGE REVEAL
        // ====================================

        heroTimeline.fromTo(
          ".about-banner",
          {
            clipPath: "inset(8% 0% 8% 0%)",
            opacity: 0,
          },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 1.5,
            ease: "power3.inOut",
          },
          0.3
        );

        // ====================================
        // SCROLL CONTENT ANIMATION
        // ====================================

        gsap.utils
          .toArray<HTMLElement>(".about-reveal", page)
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
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: element,
                  start: "top 95%",
                  once: true,
                },
              }
            );
          });

        // ====================================
        // ANIMATED STATISTICS COUNTERS
        // ====================================

        const counterElements =
          statisticsSection.querySelectorAll<HTMLElement>(
            ".stat-counter"
          );

        const counterTimeline = gsap.timeline({
          scrollTrigger: {
            trigger: statisticsSection,
            start: "top 90%",
            once: true,
          },
        });

        counterElements.forEach((element, index) => {
          const target = Number(element.dataset.value);

          if (!Number.isFinite(target)) return;

          const counter = {
            value: 0,
          };

          element.textContent = "0";

          counterTimeline.to(
            counter,
            {
              value: target,
              duration: 2.5,
              ease: "power2.out",

              onUpdate: () => {
                element.textContent = String(
                  Math.round(counter.value)
                );
              },

              onComplete: () => {
                element.textContent = String(target);
              },
            },
            index * 0.12
          );
        });

        // ====================================
        // PRINCIPLES ANIMATION
        // ====================================

        gsap.fromTo(
          ".about-principle-card",
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ".about-principles-grid",
              start: "top 90%",
              once: true,
            },
          }
        );

      }, page);

      const refreshFrame = requestAnimationFrame(() => {
        ScrollTrigger.refresh();
      });

      return () => {
        cancelAnimationFrame(refreshFrame);
        ctx.revert();

        statisticsSection
          .querySelectorAll<HTMLElement>(".stat-counter")
          .forEach((element) => {
            element.textContent = element.dataset.value ?? "0";
          });
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <main
      ref={pageRef}
      className="min-h-screen overflow-hidden bg-white text-[#0b1d35]"
    >

      {/* ==================================== */}
      {/* 01 — ABOUT HERO */}
      {/* ==================================== */}

      <section className="pb-10 pt-10 sm:pt-14 lg:pb-16 lg:pt-16">

        <div className="mx-auto w-full px-6 sm:px-10 lg:px-14">

          {/* TOP HEADING */}

          <div className="grid grid-cols-1 items-start gap-5 md:gap-7 lg:grid-cols-[0.6fr_1.8fr_1.6fr] lg:gap-10">

            {/* SECTION LABEL */}

            <div className="about-header-copy flex items-center gap-3 lg:pt-2">

              <span className="h-[6px] w-[6px] shrink-0 bg-[#0b1d35]" />

              <p className="text-[14px] font-medium leading-normal uppercase tracking-normal text-[#0b1d35]">
                About Us
              </p>

            </div>

            {/* MAIN HEADING */}

            <div className="min-w-0">

              <h1 className="text-[30px] font-medium leading-[1.25] tracking-normal text-[#0b1d35] sm:text-[36px] lg:text-[40px] xl:text-[44px]">

                <span className="block overflow-hidden pb-1">

                  <span className="about-title-line block">
                    Engineering.
                  </span>

                </span>

                <span className="block overflow-hidden pb-1">

                  <span className="about-title-line block">
                    Built to Last.
                  </span>

                </span>

              </h1>

            </div>

            {/* RIGHT DESCRIPTION */}

            <div className="min-w-0">

              <p className="about-header-copy text-[15px] font-normal leading-[1.8] tracking-normal text-[#475569] sm:text-[16px]">

                Transforming ideas into durable structures
                through precision engineering, skilled
                fabrication and reliable workmanship.

              </p>

            </div>

          </div>

          {/* FEATURE STRIP */}

          <div className="mt-8 grid gap-4 border-t border-[#e2e8f0] py-6 sm:grid-cols-3 lg:mt-10 lg:py-8">

            {[
              "Precision Engineering",
              "Quality Fabrication",
              "Reliable Solutions",
            ].map((feature) => (

              <div
                key={feature}
                className="about-feature flex items-center gap-3"
              >

                <span className="h-[6px] w-[6px] shrink-0 bg-[#0b1d35]" />

                <p className="text-[11px] font-medium uppercase tracking-[0.08em] sm:text-[12px]">

                  {feature}

                </p>

              </div>

            ))}

          </div>

          {/* LARGE HERO IMAGE */}

          <div className="about-banner group relative h-[320px] overflow-hidden rounded-xl bg-[#e2e8f0] sm:h-[430px] lg:h-[550px] xl:h-[620px]">

            <Image
              src="/banner.png"
              alt="Illustration of a modern steel engineering structure"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center transition-transform duration-1000 group-hover:scale-[1.025] motion-reduce:transform-none"
            />

            {/* BOTTOM GRADIENT */}

            <div className="absolute inset-0 bg-linear-to-t from-black/55 via-transparent to-transparent" />

            {/* COMPANY NAME */}

            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 lg:p-10">

              <p className="text-[32px] font-medium leading-none tracking-[-0.055em] text-white sm:text-[55px] lg:text-[76px] xl:text-[90px]">

                PRAKASH

              </p>

              <p className="mt-2 text-[12px] font-medium uppercase tracking-[0.2em] text-white sm:text-[16px]">

                Engineering Works

              </p>

            </div>

            {/* FEATURED INFORMATION */}

            <div className="absolute bottom-8 right-8 hidden w-[230px] rounded-lg bg-white p-5 lg:block">

              <p className="mb-3 text-[12px] font-medium uppercase tracking-wide text-[#64748b]">

                Our Commitment

              </p>

              <h2 className="text-[20px] font-semibold leading-[1.3]">

                Strength in every detail.

              </h2>

              <p className="mt-3 text-[13px] leading-[1.7] text-[#475569]">

                Practical engineering solutions with
                quality workmanship at every stage.

              </p>

              <Link
                href="/projects"
                aria-label="Explore our projects"
                className="mt-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#0b1d35] transition-colors hover:bg-[#0b1d35] hover:text-white"
              >

                ↗

              </Link>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================== */}
      {/* 02 — COMPANY INTRODUCTION */}
      {/* ==================================== */}

      <section className="pb-14 lg:pb-20">

        <div className="mx-auto w-full px-6 sm:px-10 lg:px-14">

          <div className="about-reveal max-w-[820px]">

            <h2 className="text-[27px] font-medium leading-[1.3] tracking-[-0.035em] sm:text-[34px] lg:text-[42px]">

              We bring strength, precision and practical
              engineering together to create structures
              that stand the test of time.

            </h2>

            <Link
              href="/projects"
              className="group mt-6 inline-flex items-center gap-4 rounded-full bg-[#0b1d35] py-1.5 pl-5 pr-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#243c59]"
            >

              Explore Our Projects

              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#0b1d35]">

                ↗

              </span>

            </Link>

          </div>

          {/* ==================================== */}
          {/* 03 — ANIMATED STATISTICS */}
          {/* ==================================== */}

          <div className="mt-12 grid items-stretch gap-8 lg:mt-16 lg:grid-cols-[1fr_0.85fr_1fr] lg:gap-12">

            {/* LEFT IMAGE */}

            <div className="about-reveal flex flex-col justify-between">

              <p className="mb-6 text-[12px] font-medium uppercase tracking-[0.12em] text-[#64748b]">

                Why We Are Different

              </p>

              <div className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-[#e2e8f0]">

                <Image
                  src="/about-images/welding.webp"
                  alt="Precision welding and fabrication"
                  fill
                  sizes="(max-width: 1024px) 100vw, 420px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
                />

              </div>

            </div>

            {/* ANIMATED COUNTERS */}

            <div
              ref={statisticsRef}
              className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-1 lg:gap-5"
            >

              {statistics.map((stat) => (

                <div
                  key={stat.label}
                  className="border-b border-[#e2e8f0] pb-5"
                >

                  <p
                    aria-label={`${stat.value}${stat.suffix}`}
                    className="text-[42px] font-medium leading-none tracking-[-0.05em] text-[#0b1d35] tabular-nums sm:text-[48px] lg:text-[54px]"
                  >

                    <span
                      aria-hidden="true"
                      className="stat-counter"
                      data-value={stat.value}
                    >

                      {stat.value}

                    </span>

                    <span aria-hidden="true">

                      {stat.suffix}

                    </span>

                  </p>

                  <p className="mt-2 text-[14px] leading-[1.6] text-[#64748b]">

                    {stat.label}

                  </p>

                </div>

              ))}

            </div>

            {/* RIGHT TEAM IMAGE */}

            <div className="about-reveal group relative min-h-[320px] overflow-hidden rounded-lg bg-[#e2e8f0]">

              <Image
                src="/photo11.png"
                alt="Prakash Engineering Works team"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105 motion-reduce:transform-none"
              />

            </div>

          </div>

        </div>

      </section>

      {/* ==================================== */}
      {/* 04 — MISSION AND VISION */}
      {/* ==================================== */}

      <section className="pb-14 lg:pb-20">

        <div className="mx-auto w-full px-6 sm:px-10 lg:px-14">

          <div className="grid gap-8 rounded-xl bg-[#f1f5f9] p-4 sm:p-6 lg:grid-cols-2 lg:gap-12 lg:p-8">

            {/* LEFT IMAGE */}

            <div className="about-reveal group relative min-h-[300px] overflow-hidden rounded-lg bg-[#e2e8f0] sm:min-h-[420px] lg:min-h-[540px]">

              <Image
                src="/about-images/pergola.webp"
                alt="Modern steel pergola and fabrication design"
                fill
                sizes="(max-width: 1024px) 100vw, 650px"
                className="object-cover transition-transform duration-1000 group-hover:scale-105 motion-reduce:transform-none"
              />

            </div>

            {/* RIGHT CONTENT */}

            <div className="flex flex-col justify-between px-2 py-4 sm:px-4 lg:py-8">

              <div>

                <h2 className="about-reveal text-[30px] font-medium leading-[1.15] tracking-[-0.04em] sm:text-[38px] lg:text-[44px]">

                  Turning ideas into

                  <span className="block">

                    lasting structures.

                  </span>

                </h2>

                {/* MISSION */}

                <div className="about-reveal mt-7">

                  <h3 className="mb-3 text-[18px] font-semibold">

                    Our Mission

                  </h3>

                  <p className="text-[14px] leading-[1.8] text-[#475569] sm:text-[15px]">

                    To deliver reliable engineering and
                    fabrication solutions through careful
                    planning, durable materials and quality
                    workmanship. We aim to provide practical
                    solutions that meet customer requirements.

                  </p>

                </div>

                {/* VISION */}

                <div className="about-reveal mt-6">

                  <h3 className="mb-3 text-[18px] font-semibold">

                    Our Vision

                  </h3>

                  <p className="text-[14px] leading-[1.8] text-[#475569] sm:text-[15px]">

                    To build lasting customer relationships
                    through dependable service, skilled
                    craftsmanship and a consistent commitment
                    to engineering quality.

                  </p>

                </div>

              </div>

              {/* EXPERTISE */}

              <div className="about-reveal mt-10">

                <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.12em] text-[#64748b]">

                  Our Expertise

                </p>

                <div className="flex flex-wrap gap-2">

                  {expertise.map((item) => (

                    <span
                      key={item}
                      className="rounded-sm bg-white px-3 py-2 text-[12px] font-medium text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white"
                    >

                      {item}

                    </span>

                  ))}

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* ==================================== */}
      {/* 05 — OPERATING PRINCIPLES */}
      {/* ==================================== */}

      <section className="pb-14 lg:pb-20">

        <div className="mx-auto w-full px-6 sm:px-10 lg:px-14">

          {/* SECTION HEADING */}

          <div className="mb-8 grid items-end gap-5 lg:grid-cols-2">

            <h2 className="about-reveal text-[30px] font-medium tracking-[-0.04em] sm:text-[40px] lg:text-[46px]">

              Our operating principles

            </h2>

            <p className="about-reveal max-w-[400px] text-[14px] leading-[1.7] text-[#475569] lg:justify-self-end">

              Our principles guide the way we approach
              engineering, fabrication and customer service.

            </p>

          </div>

          {/* PRINCIPLES GRID */}

          <div className="about-principles-grid grid grid-cols-1 gap-px border border-[#e2e8f0] bg-[#e2e8f0] sm:grid-cols-2 lg:grid-cols-4">

            {principles.map((item) => {

              const Icon = item.icon;

              return (

                <article
                  key={item.number}
                  className="about-principle-card group min-h-[220px] bg-white p-6 transition-colors duration-500 hover:bg-[#f1f5f9] lg:p-7"
                >

                  {/* PRINCIPLE ICON */}

                  <div className="mb-5 text-[#0b1d35]">

                    <Icon
                      size={30}
                      strokeWidth={1.5}
                      aria-hidden="true"
                    />

                  </div>

                  {/* TITLE */}

                  <h3 className="mb-4 text-[19px] font-semibold leading-[1.3] tracking-[-0.025em]">

                    {item.title}

                  </h3>

                  {/* DESCRIPTION */}

                  <p className="text-[14px] leading-[1.8] text-[#475569]">

                    {item.description}

                  </p>

                </article>

              );

            })}

          </div>

        </div>

      </section>

      {/* ==================================== */}
      {/* 07 — CONTACT CTA */}
      {/* ==================================== */}

      <section className="py-14 lg:py-20">

        <div className="mx-auto w-full px-6 sm:px-10 lg:px-14">

          <div className="about-reveal grid items-center gap-8 overflow-hidden rounded-xl bg-[#0b1d35] p-5 text-white sm:p-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14 lg:p-10">

            {/* CTA IMAGE */}

            <div className="group relative aspect-[16/10] overflow-hidden rounded-lg">

              <Image
                src="/banner2.png"
                alt="Metal roofing and engineering project"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-cover transition-transform duration-1000 group-hover:scale-105 motion-reduce:transform-none"
              />

            </div>

            {/* CTA CONTENT */}

            <div>

              <p className="mb-4 text-[12px] font-medium uppercase tracking-[0.14em] text-[#cbd5e1]">

                Let&apos;s Build Together

              </p>

              <h2 className="text-[30px] font-medium leading-[1.15] tracking-[-0.04em] sm:text-[40px] lg:text-[48px]">

                Have an engineering
                project in mind?

              </h2>

              <p className="mt-5 max-w-[450px] text-[15px] leading-[1.8] text-[#cbd5e1]">

                From structural engineering to custom
                metal fabrication, we are ready to discuss
                your project requirements.

              </p>

              <Link
                href="/contact"
                className="mt-7 inline-flex items-center gap-5 rounded-full bg-white py-1.5 pl-5 pr-1.5 text-[13px] font-medium text-[#0b1d35] transition-colors hover:bg-[#e2e8f0]"
              >

                Get in Touch

                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0b1d35] text-white">

                  ↗

                </span>

              </Link>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}