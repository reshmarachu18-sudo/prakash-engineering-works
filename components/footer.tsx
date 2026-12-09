
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { Inter } from "next/font/google";
import gsap from "gsap";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

// QUICK LINKS

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Contact Us", href: "/contact" },
];

// SERVICE LINKS

const serviceLinks = [
  { name: "Metal Fabrication", href: "/services" },
  { name: "Metal Roofing", href: "/services" },
  { name: "Gates & Railings", href: "/services" },
  { name: "Steel Structures", href: "/services" },
  { name: "Pergola & Sunshade", href: "/services" },
];

// EXPLORE LINKS

const exploreLinks = [
  { name: "Our Projects", href: "/projects" },
  { name: "Photo Gallery", href: "/photos" },
  { name: "Our Team", href: "/#our-team" },
];

// REUSABLE FOOTER LINKS

function FooterLinks({
  title,
  links,
}: {
  title: string;
  links: { name: string; href: string }[];
}) {
  return (
    <nav
      aria-label={title}
      className="footer-reveal"
    >
      <h2 className="mb-6 text-[15px] font-semibold text-white">
        {title}
      </h2>

      <ul className="space-y-3.5">
        {links.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              className="inline-block text-[14px] leading-[1.7] text-[#e2e8f0] transition-all duration-300 hover:translate-x-1 hover:text-white motion-reduce:transform-none"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

const emptySubscribe = () => () => {};
const getClientYear = () => new Date().getFullYear();
const getServerYear = () => 2026;

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  const year = useSyncExternalStore(
    emptySubscribe,
    getClientYear,
    getServerYear
  );

  // ==========================================
  // GSAP SCROLL ANIMATIONS
  // ==========================================

  useEffect(() => {
    const footer = footerRef.current;

    if (!footer) return;

    if (
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
    ) {
      return;
    }

    const elements =
      footer.querySelectorAll<HTMLElement>(
        ".footer-reveal"
      );

    const animations: gsap.core.Tween[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const animation = gsap.fromTo(
            entry.target,
            {
              opacity: 0,
              y: 22,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              ease: "power3.out",
              clearProps: "opacity,transform",
            }
          );

          animations.push(animation);

          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.08,
      }
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();

      animations.forEach((animation) => {
        animation.kill();
      });

      gsap.set(elements, {
        clearProps: "opacity,transform",
      });
    };
  }, []);

  return (
    <footer
      ref={footerRef}
      className={`${inter.className} relative w-full overflow-hidden border-t border-white/15 bg-[#0b1d35] text-white antialiased`}
    >

      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14">

        {/* ===================================== */}
        {/* TOP ROW — LOGO AND CONTACT BUTTON */}
        {/* ===================================== */}

        <div className="footer-reveal flex flex-wrap items-center justify-between gap-6 pb-8 pt-12 md:pb-10 md:pt-16 lg:pt-20">

          {/* COMPANY LOGO */}

          <Link
            href="/"
            className="inline-flex items-center gap-3 text-white sm:gap-4"
          >

            <Image
              src="/logo-new.png"
              alt="Prakash Engineering Works"
              width={55}
              height={55}
              className="h-[50px] w-[50px] shrink-0 object-contain sm:h-[55px] sm:w-[55px]"
            />

            <div>

              <p className="text-[16px] font-semibold leading-[1.3] text-white sm:text-[20px]">
                Prakash Engineering
              </p>

              <p className="mt-1.5 text-[10px] font-medium uppercase tracking-[0.25em] text-[#e2e8f0] sm:text-[11px]">
                Works
              </p>

            </div>

          </Link>

          {/* CONTACT BUTTON */}

          <Link
            href="/contact"
            className="group inline-flex min-h-[44px] items-center justify-center gap-6 rounded-full bg-white px-6 py-3 text-[13px] font-medium text-[#0b1d35] transition-colors duration-300 hover:bg-[#e2e8f0]"
          >

            Get in Touch

            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
              aria-hidden="true"
            >
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>

          </Link>

        </div>

        {/* DIVIDER */}

        <div className="h-px w-full bg-white/20" />

        {/* ===================================== */}
        {/* MAIN FOOTER NAVIGATION */}
        {/* ===================================== */}

        <div className="grid grid-cols-2 items-start gap-x-6 gap-y-10 py-10 md:py-14 lg:grid-cols-[0.85fr_1.15fr_0.85fr_1.4fr] lg:gap-12 lg:py-16">

          {/* QUICK LINKS */}

          <FooterLinks
            title="Quick Links"
            links={quickLinks}
          />

          {/* SERVICES */}

          <FooterLinks
            title="Our Services"
            links={serviceLinks}
          />

          {/* EXPLORE */}

          <FooterLinks
            title="Explore"
            links={exploreLinks}
          />

          {/* ===================================== */}
          {/* CONTACT DETAILS */}
          {/* ===================================== */}

          <div className="footer-reveal col-span-2 min-w-0 lg:col-span-1">

            <h2 className="mb-6 text-[15px] font-semibold text-white">
              Contact Details
            </h2>

            <address className="space-y-5 text-[14px] not-italic leading-[1.8] text-[#e2e8f0]">

              {/* LOCATION */}

              <a
                href="https://www.google.com/maps/search/?api=1&query=Prakash+Engineering+Works+Palakkal+Thrissur"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 text-[#e2e8f0] transition-colors duration-300 hover:text-white"
              >

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1 shrink-0 text-white"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

                <span>
                  Prakash Engineering Works,
                  <br />
                  Palakkal, Thrissur, Kerala
                </span>

              </a>

              {/* PHONE */}

              <a
                href="tel:+911234567890"
                className="flex items-center gap-3 text-[#e2e8f0] transition-colors duration-300 hover:text-white"
              >

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="shrink-0 text-white"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.09 5.18 2 2 0 0 1 5.08 3h3a2 2 0 0 1 2 1.72l.5 3a2 2 0 0 1-.57 2.11L8.74 11.1a16 16 0 0 0 4.16 4.16l1.27-1.27a2 2 0 0 1 2.11-.57l3 .5A2 2 0 0 1 22 16.92Z" />
                </svg>

                <span>
                  +91 1234567890
                </span>

              </a>

              {/* EMAIL */}

              <a
                href="mailto:prakashengineeringworks@gmail.com"
                className="flex items-start gap-3 text-[#e2e8f0] transition-colors duration-300 hover:text-white"
              >

                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="mt-1 shrink-0 text-white"
                  aria-hidden="true"
                >
                  <rect
                    x="3"
                    y="5"
                    width="18"
                    height="14"
                    rx="2"
                  />
                  <path d="m3 7 9 6 9-6" />
                </svg>

                <span className="min-w-0 break-all">
                  prakashengineeringworks@gmail.com
                </span>

              </a>

            </address>

          </div>

        </div>

        {/* DIVIDER */}

        <div className="h-px w-full bg-white/20" />

        {/* ===================================== */}
        {/* COPYRIGHT AND BACK TO TOP */}
        {/* ===================================== */}

        <div className="flex flex-col items-start justify-between gap-5 py-6 sm:flex-row sm:items-center lg:py-7">

          <p className="text-[12px] leading-[1.8] text-[#cbd5e1]">

            © {year} Prakash Engineering Works.
            All rights reserved.

          </p>

          {/* BACK TO TOP */}

          <button
            type="button"
            onClick={() => {
              const reducedMotion = window.matchMedia(
                "(prefers-reduced-motion: reduce)"
              ).matches;

              window.scrollTo({
                top: 0,
                behavior: reducedMotion
                  ? "instant"
                  : "smooth",
              });
            }}
            className="group flex cursor-pointer items-center gap-3 text-[12px] font-medium text-white"
          >

            Back to Top

            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white transition-colors duration-300 group-hover:border-white group-hover:bg-white group-hover:text-[#0b1d35]">

              <svg
                width="15"
                height="15"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M12 19V5M5 12l7-7 7 7" />
              </svg>

            </span>

          </button>

        </div>

      </div>

    </footer>
  );
}
