
"use client";
import ContactHero from "@/components/contact-hero";
import { useEffect, useRef } from "react";
import type { FormEvent } from "react";
import { Inter } from "next/font/google";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

/* ========================================== */
/* CONTACT DETAILS */
/* ========================================== */

const contactDetails = {
  address: "Prakash Engineering Works, Palakkal, Thrissur, Kerala",
  phone: "1234567890",
  email: "prakashengineeringworks@gmail.com",
};

const services = [
  "Engineering Works",
  "Metal Fabrication",
  "Structural Works",
  "Roofing Solutions",
  "Gates & Railings",
  "Steel Pergolas",
  "Other Requirements",
];

/* ========================================== */
/* CONTACT ICONS */
/* ========================================== */

function ContactIcon({
  type,
}: {
  type: "location" | "phone" | "email" | "arrow";
}) {
  return (
    <svg
      width="23"
      height="23"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {type === "location" && (
        <>
          <path d="M20 10C20 16 12 22 12 22S4 16 4 10A8 8 0 1 1 20 10Z" />
          <circle cx="12" cy="10" r="2.5" />
        </>
      )}

      {type === "phone" && (
        <path d="M22 16.92V20A2 2 0 0 1 19.82 22A18 18 0 0 1 12 19.2A18 18 0 0 1 4.8 12A18 18 0 0 1 2 4.18A2 2 0 0 1 4 2H7.08A2 2 0 0 1 9.08 3.72L9.6 7A2 2 0 0 1 9.03 9.03L7.75 10.31A14 14 0 0 0 13.69 16.25L14.97 14.97A2 2 0 0 1 17 14.4L20.28 14.92A2 2 0 0 1 22 16.92Z" />
      )}

      {type === "email" && (
        <>
          <rect
            x="2"
            y="4"
            width="20"
            height="16"
            rx="2"
          />
          <path d="M2 6L12 13L22 6" />
        </>
      )}

      {type === "arrow" && (
        <path d="M5 19L19 5M5 5H19V19" />
      )}
    </svg>
  );
}

/* ========================================== */
/* CONTACT PAGE */
/* ========================================== */

export default function ContactPage() {
  const pageRef = useRef<HTMLElement>(null);

  const inputClass =
    "w-full rounded-[6px] border border-[#dbe1e8] bg-white px-4 py-3.5 text-[14px] text-[#0b1d35] outline-none transition-colors duration-300 placeholder:text-[#94a3b8] focus:border-[#0b1d35] focus:ring-1 focus:ring-[#0b1d35]";

  const labelClass =
    "mb-2 block text-[13px] font-medium text-[#0b1d35]";

  /* ========================================== */
  /* GSAP ANIMATIONS */
  /* ========================================== */

  useEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const media = gsap.matchMedia();

    media.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        const context = gsap.context(() => {
          /* BANNER IMAGE */

          gsap.fromTo(
            ".contact-banner-image",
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

          /* BANNER CONTENT */

          gsap.fromTo(
            ".contact-hero-text",
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              stagger: 0.15,
              ease: "power3.out",
              clearProps: "transform,opacity",
            }
          );

          /* CONTACT INFORMATION */

          gsap.fromTo(
            ".contact-info",
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,
              duration: 0.9,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ".contact-information",
                start: "top 90%",
                once: true,
              },
            }
          );

          /* CONTACT FORM */

          gsap.fromTo(
            ".contact-form-panel",
            {
              opacity: 0,
              y: 40,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ".contact-form-panel",
                start: "top 90%",
                once: true,
              },
            }
          );

          /* MAP SECTION */

          gsap.fromTo(
            ".contact-map",
            {
              opacity: 0,
              y: 35,
            },
            {
              opacity: 1,
              y: 0,
              duration: 1,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ".contact-map",
                start: "top 95%",
                once: true,
              },
            }
          );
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
  /* EMAIL FORM SUBMISSION */
  /* ========================================== */

  function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const formData = new FormData(
      event.currentTarget
    );

    const name = String(
      formData.get("name") || ""
    );

    const email = String(
      formData.get("email") || ""
    );

    const phone = String(
      formData.get("phone") || ""
    );

    const service = String(
      formData.get("service") || ""
    );

    const message = String(
      formData.get("message") || ""
    );

    const subject = encodeURIComponent(
      `New Project Enquiry - ${service || "General Enquiry"}`
    );

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nService: ${service}\n\nMessage:\n${message}`
    );

    window.location.href =
      `mailto:${contactDetails.email}?subject=${subject}&body=${body}`;
  }

  return (
    <main
      ref={pageRef}
      className={`${inter.className} min-h-screen overflow-hidden bg-white text-[#0b1d35] antialiased`}
    >

      {/* ====================================== */}
      {/* SECTION 1: CONTACT BANNER */}
      {/* ====================================== */}

      <ContactHero />

      {/* ====================================== */}
      {/* SECTION 2: CONTACT INFORMATION & FORM */}
      {/* ====================================== */}

      <section id="contact-information"
        className="scroll-mt-24 bg-white py-16 sm:py-20 lg:py-28">

        <div className="mx-auto grid max-w-[1440px] gap-12 px-6 sm:px-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:px-16 xl:gap-28">

          {/* LEFT SIDE: CONTACT INFORMATION */}

          <div className="contact-information">

            {/* CONTACT HEADING */}

            <h2 className="contact-info max-w-[500px] text-[34px] font-medium leading-[1.2] tracking-[-0.035em] sm:text-[42px] lg:text-[52px]">

              Let's build something together.

            </h2>

            {/* DESCRIPTION */}

            <p className="contact-info mt-6 max-w-[450px] text-[15px] leading-[1.9] text-[#475569] sm:text-[16px]">

              Whether you are planning a new
              construction project, looking for
              custom metal fabrication or need
              expert roofing solutions, our team
              is here to assist you.

            </p>

            {/* CONTACT DETAILS */}

            <div className="mt-10 space-y-8 sm:mt-12">

              {/* ADDRESS */}

              <div className="contact-info flex items-start gap-5">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#0b1d35]">

                  <ContactIcon type="location" />

                </div>

                <div className="pt-0.5">

                  <h3 className="text-[15px] font-medium">

                    Visit Us

                  </h3>

                  <p className="mt-2 text-[14px] leading-[1.8] text-[#475569] sm:text-[15px]">

                    Prakash Engineering Works
                    <br />
                    Palakkal, Thrissur
                    <br />
                    Kerala, India

                  </p>

                </div>

              </div>

              {/* PHONE */}

              <div className="contact-info flex items-start gap-5">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#0b1d35]">

                  <ContactIcon type="phone" />

                </div>

                <div className="pt-0.5">

                  <h3 className="text-[15px] font-medium">

                    Call Us

                  </h3>

                  <a
                    href={`tel:+91${contactDetails.phone}`}
                    className="mt-2 block text-[14px] text-[#475569] transition-colors hover:text-[#0b1d35] sm:text-[15px]"
                  >

                    +91 {contactDetails.phone}

                  </a>

                </div>

              </div>

              {/* EMAIL */}

              <div className="contact-info flex items-start gap-5">

                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#f1f5f9] text-[#0b1d35]">

                  <ContactIcon type="email" />

                </div>

                <div className="min-w-0 pt-0.5">

                  <h3 className="text-[15px] font-medium">

                    Email Us

                  </h3>

                  <a
                    href={`mailto:${contactDetails.email}`}
                    className="mt-2 block break-all text-[14px] text-[#475569] transition-colors hover:text-[#0b1d35] sm:text-[15px]"
                  >

                    {contactDetails.email}

                  </a>

                </div>

              </div>

            </div>

          </div>

          {/* RIGHT SIDE: CONTACT FORM */}

          <div className="contact-form-panel rounded-[10px] border border-[#e2e8f0] bg-[#f8fafc] p-6 sm:p-9 lg:p-10 xl:p-12">

            {/* FORM HEADING */}

            <h2 className="text-[26px] font-medium leading-[1.3] tracking-[-0.025em] sm:text-[32px]">

              Send Us a Message

            </h2>

            <p className="mt-3 text-[14px] leading-[1.8] text-[#475569]">

              Fill in the details below to tell us
              about your requirements.

            </p>

            {/* ENQUIRY FORM */}

            <form
              onSubmit={handleSubmit}
              className="mt-8 space-y-6"
            >

              {/* NAME AND EMAIL */}

              <div className="grid gap-6 sm:grid-cols-2">

                <div>

                  <label
                    htmlFor="name"
                    className={labelClass}
                  >

                    Full Name *

                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your full name"
                    className={inputClass}
                    required
                  />

                </div>

                <div>

                  <label
                    htmlFor="email"
                    className={labelClass}
                  >

                    Email Address *

                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="Your email address"
                    className={inputClass}
                    required
                  />

                </div>

              </div>

              {/* PHONE AND SERVICE */}

              <div className="grid gap-6 sm:grid-cols-2">

                <div>

                  <label
                    htmlFor="phone"
                    className={labelClass}
                  >

                    Phone Number

                  </label>

                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Your phone number"
                    className={inputClass}
                  />

                </div>

                <div>

                  <label
                    htmlFor="service"
                    className={labelClass}
                  >

                    Select a Service *

                  </label>

                  <select
                    id="service"
                    name="service"
                    defaultValue=""
                    className={`${inputClass} cursor-pointer`}
                    required
                  >

                    <option value="" disabled>

                      Choose a service

                    </option>

                    {services.map((service) => (

                      <option
                        key={service}
                        value={service}
                      >

                        {service}

                      </option>

                    ))}

                  </select>

                </div>

              </div>

              {/* MESSAGE */}

              <div>

                <label
                  htmlFor="message"
                  className={labelClass}
                >

                  Your Message *

                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell us about your project requirements..."
                  className={`${inputClass} min-h-[150px] resize-y`}
                  required
                />

              </div>

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                className="group flex w-full cursor-pointer items-center justify-center gap-4 rounded-[6px] bg-[#0b1d35] px-6 py-4 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-[#243c59]"
              >

                Send Message

                <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">

                  <ContactIcon type="arrow" />

                </span>

              </button>

              <p className="text-center text-[12px] leading-relaxed text-[#64748b]">

                Opens your email application to
                send your enquiry.

              </p>

            </form>

          </div>

        </div>

      </section>

      {/* ====================================== */}
      {/* SECTION 3: GOOGLE MAP */}
      {/* ====================================== */}

      <section className="bg-white pb-16 sm:pb-20 lg:pb-28">

        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">

          <div className="contact-map overflow-hidden rounded-[10px] border border-[#e2e8f0]">

            <iframe
              title="Prakash Engineering Works Location"
              src="https://maps.google.com/maps?q=Prakash%20Engineering%20Works%20Palakkal%20Thrissur%20Kerala&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="450"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              className="block h-[350px] w-full border-0 sm:h-[400px] lg:h-[450px]"
            />

          </div>

        </div>

      </section>

    </main>
  );
}
