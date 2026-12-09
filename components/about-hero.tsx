
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Inter } from "next/font/google";
import gsap from "gsap";

// ==========================================
// FONT CONFIGURATION
// ==========================================

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

// ==========================================
// GALLERY IMAGES
// ==========================================

const images = [
  { src: "welding.webp", title: "Welding Works" },
  { src: "onsite.webp", title: "On-site Construction" },
  { src: "roofing.webp", title: "Metal Roofing" },
  { src: "railing.webp", title: "Metal Railings" },
  { src: "pergola.webp", title: "Steel Pergola" },
  { src: "gate.webp", title: "Designer Gate" },
  { src: "sunshade.webp", title: "Sunshade" },
  { src: "polycarbonate.webp", title: "Polycarbonate Roofing" },
  { src: "staircase.webp", title: "Steel Staircase" },
  { src: "fabrication.webp", title: "Metal Fabrication" },
  { src: "grill.webp", title: "Designer Grill" },
  { src: "carporch.webp", title: "Car Porch Roofing" },
];

export default function AboutHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const galleryRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const groupRef = useRef<HTMLDivElement>(null);

  const animationRef = useRef<gsap.core.Tween | null>(null);
  const pausedRef = useRef(false);

  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const gallery = galleryRef.current;
    const track = trackRef.current;
    const group = groupRef.current;

    if (!section || !content || !gallery || !track || !group) {
      return;
    }

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      let contentTimeline: gsap.core.Timeline;
      let galleryTimeline: gsap.core.Timeline;

      const ctx = gsap.context(() => {

        // =====================================
        // INITIAL CONTENT ANIMATION STATES
        // =====================================

        gsap.set(".about-label", {
          opacity: 0,
          x: -45,
        });

        gsap.set(".about-accent", {
          scale: 0,
          rotation: -45,
        });

        gsap.set(".about-heading-line", {
          yPercent: 110,
          opacity: 0,
        });

        gsap.set(".about-description", {
          opacity: 0,
          y: 40,
        });

        gsap.set(".about-button", {
          opacity: 0,
          y: 30,
        });

        gsap.set(".gallery-reveal", {
          opacity: 0,
          y: 40,
        });

        gsap.set(".about-divider", {
          scaleX: 0,
          transformOrigin: "left center",
        });

        // =====================================
        // CONTENT ANIMATION TIMELINE
        // =====================================

        contentTimeline = gsap.timeline({
          paused: true,
          defaults: {
            ease: "power3.out",
          },
        });

        // ABOUT US LABEL

        contentTimeline.to(
          ".about-label",
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
          },
          0
        );

        // SQUARE ACCENT

        contentTimeline.to(
          ".about-accent",
          {
            scale: 1,
            rotation: 0,
            duration: 0.7,
          },
          0.15
        );

        // HEADING LINE REVEAL

        contentTimeline.to(
          ".about-heading-line",
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.3,
            stagger: 0.22,
            ease: "power4.out",
          },
          0.2
        );

        // DESCRIPTION REVEAL

        contentTimeline.to(
          ".about-description",
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            stagger: 0.2,
          },
          0.65
        );

        // CTA BUTTON REVEAL

        contentTimeline.to(
          ".about-button",
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
          },
          1.1
        );

        // =====================================
        // GALLERY ENTRANCE ANIMATION
        // =====================================

        galleryTimeline = gsap.timeline({
          paused: true,
          defaults: {
            ease: "power3.out",
          },
        });

        galleryTimeline.to(".gallery-reveal", {
          opacity: 1,
          y: 0,
          duration: 1.3,
        });

        galleryTimeline.to(
          ".about-divider",
          {
            scaleX: 1,
            duration: 1.3,
          },
          0.5
        );

        // =====================================
        // CONTINUOUS HORIZONTAL CAROUSEL
        // =====================================

        animationRef.current = gsap.fromTo(
          track,
          {
            x: 0,
          },
          {
            x: () => -group.offsetWidth,
            duration: 55,
            repeat: -1,
            ease: "none",
            paused: pausedRef.current,
          }
        );

      }, section);

      // =====================================
      // CONTENT VIEWPORT OBSERVER
      // =====================================

      const contentObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            contentTimeline.play();
          } else if (entry.boundingClientRect.top > 0) {
            contentTimeline.pause(0);
          }
        },
        {
          threshold: 0.05,
          rootMargin: "0px 0px -5% 0px",
        }
      );

      contentObserver.observe(content);

      // =====================================
      // GALLERY VIEWPORT OBSERVER
      // =====================================

      const galleryObserver = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            galleryTimeline.play();
          } else if (entry.boundingClientRect.top > 0) {
            galleryTimeline.pause(0);
          }
        },
        {
          threshold: 0.05,
        }
      );

      galleryObserver.observe(gallery);

      // =====================================
      // RESPONSIVE CAROUSEL RESIZE
      // =====================================

      const resizeObserver = new ResizeObserver(() => {
        const animation = animationRef.current;

        if (animation) {
          const progress = animation.progress();

          animation.invalidate();
          animation.progress(progress);
        }
      });

      resizeObserver.observe(group);

      // =====================================
      // CLEANUP
      // =====================================

      return () => {
        contentObserver.disconnect();
        galleryObserver.disconnect();
        resizeObserver.disconnect();

        ctx.revert();

        animationRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  // =====================================
  // PAUSE AND RESUME CAROUSEL
  // =====================================

  const toggleAnimation = () => {
    const nextPaused = !pausedRef.current;

    pausedRef.current = nextPaused;
    setPaused(nextPaused);

    if (nextPaused) {
      animationRef.current?.pause();
    } else {
      animationRef.current?.resume();
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`${inter.className} relative overflow-hidden bg-white py-14 antialiased md:py-20 lg:py-24`}
    >

      {/* ===================================== */}
      {/* ABOUT CONTENT */}
      {/* ===================================== */}

      <div
        ref={contentRef}
        className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14"
      >

        {/* SECTION DIVIDER */}

        <div className="mb-8 md:mb-10 lg:mb-12">

          <div className="mt-8 h-px w-full bg-[#cbd5e1] md:mt-10" />

        </div>

        <div className="grid items-start gap-7 lg:grid-cols-[0.35fr_1.1fr_1fr] lg:gap-10">

          {/* SECTION LABEL */}

          <div className="about-label flex items-center gap-3 pt-2">

            <span className="about-accent h-[6px] w-[6px] shrink-0 bg-[#0b1d35]" />

            <p className="text-[14px] font-medium leading-normal tracking-normal text-[#0b1d35]">

              About Us

            </p>

          </div>

          {/* MAIN HEADING */}

          <div>

            <h2 className="text-[30px] font-medium leading-[1.25] tracking-normal text-[#0b1d35] sm:text-[36px] lg:text-[40px] xl:text-[44px]">

              {/* FIRST HEADING LINE */}

              <span className="block overflow-hidden pb-1">

                <span className="about-heading-line block">

                  Engineering strength.

                </span>

              </span>

              {/* SECOND HEADING LINE */}

              <span className="block overflow-hidden pb-1">

                <span className="about-heading-line block">

                  Building lasting trust.

                </span>

              </span>

            </h2>

          </div>

          {/* ABOUT DESCRIPTION */}

          <div>

            <p className="about-description mb-5 text-[15px] font-normal leading-[1.8] tracking-normal text-[#475569] sm:text-[16px]">

              Welcome to Prakash Engineering Works.
              We deliver quality engineering and metal
              fabrication solutions with a focus on
              strength, precision and durability.

            </p>

            <p className="about-description mb-6 text-[15px] font-normal leading-[1.8] tracking-normal text-[#475569] sm:text-[16px]">

              Every project reflects our commitment
              to careful workmanship, reliable service
              and customer satisfaction.

            </p>

            {/* CTA BUTTON */}

            <div className="about-button">

              <Link
                href="/projects"
                className="inline-flex min-h-[48px] items-center justify-center bg-[#0b1d35] px-6 py-3 text-[14px] font-medium leading-normal tracking-normal text-white transition-colors duration-300 hover:bg-[#243c59]"
              >

                Explore Our Projects

              </Link>

            </div>

          </div>

        </div>

      </div>

      {/* ===================================== */}
      {/* HORIZONTAL IMAGE GALLERY */}
      {/* ===================================== */}

      <div
        ref={galleryRef}
        className="mt-10 md:mt-14"
      >

        <div className="gallery-reveal">

          {/* GALLERY PAUSE / PLAY CONTROL */}

          <div className="mx-auto mb-5 flex max-w-[1440px] items-center justify-end px-5 sm:px-8 lg:px-14">

            <button
              type="button"
              onClick={toggleAnimation}
              aria-label={paused ? "Play gallery" : "Pause gallery"}
              className="flex h-9 w-9 items-center justify-center border border-[#0b1d35] text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white motion-reduce:hidden"
            >

              {paused ? (

                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >

                  <path d="M8 5v14l11-7z" />

                </svg>

              ) : (

                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >

                  <path d="M6 5h4v14H6zM14 5h4v14h-4z" />

                </svg>

              )}

            </button>

          </div>

          {/* CONTINUOUS IMAGE CAROUSEL */}

          <div
            className="w-full overflow-hidden motion-reduce:overflow-x-auto"
            onMouseEnter={() => {
              animationRef.current?.pause();
            }}
            onMouseLeave={() => {
              if (!pausedRef.current) {
                animationRef.current?.resume();
              }
            }}
          >

            <div
              ref={trackRef}
              className="flex w-max will-change-transform motion-reduce:will-change-auto"
            >

              {/* FIRST IMAGE GROUP */}

              <div
                ref={groupRef}
                className="flex shrink-0 gap-4 pr-4"
              >

                {images.map((image) => (

                  <div
                    key={image.src}
                    className="group relative h-[130px] w-[190px] shrink-0 overflow-hidden bg-[#f1f5f9] sm:h-[150px] sm:w-[220px] lg:h-[170px] lg:w-[250px]"
                  >

                    <Image
                      src={`/about-images/${image.src}`}
                      alt={image.title}
                      fill
                      loading="eager"
                      sizes="(max-width: 639px) 190px, (max-width: 1023px) 220px, 250px"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                    />

                  </div>

                ))}

              </div>

              {/* DUPLICATE GROUP FOR SEAMLESS LOOP */}

              <div
                aria-hidden="true"
                className="flex shrink-0 gap-4 pr-4 motion-reduce:hidden"
              >

                {images.map((image) => (

                  <div
                    key={`duplicate-${image.src}`}
                    className="group relative h-[130px] w-[190px] shrink-0 overflow-hidden bg-[#f1f5f9] sm:h-[150px] sm:w-[220px] lg:h-[170px] lg:w-[250px]"
                  >

                    <Image
                      src={`/about-images/${image.src}`}
                      alt=""
                      fill
                      loading="eager"
                      sizes="(max-width: 639px) 190px, (max-width: 1023px) 220px, 250px"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 motion-reduce:transform-none"
                    />

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

        {/* ANIMATED BOTTOM DIVIDER */}

        <div className="mx-auto mt-7 max-w-[1440px] px-5 sm:px-8 lg:px-14">

          <div className="about-divider h-px w-full bg-[#cbd5e1]" />

        </div>

      </div>

    </section>
  );
}
