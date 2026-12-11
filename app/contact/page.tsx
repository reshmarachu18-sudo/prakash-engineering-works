
"use client";
import ContactHero from "@/components/contact-hero";
import { useEffect, useRef, useState } from "react";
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

  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState("");
  const [submitError, setSubmitError] = useState("");

  function validateEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
      email.trim()
    );
  }

  function validatePhone(phone: string): boolean {
    return /^[6-9]\d{9}$/.test(phone.trim());
  }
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

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isSubmitting) return;

    setSubmitSuccess("");
    setSubmitError("");

    const form = event.currentTarget;
    const formData = new FormData(form);

    const name = String(
      formData.get("name") || ""
    ).trim();

    const email = String(
      formData.get("email") || ""
    ).trim();

    const phone = String(
      formData.get("phone") || ""
    ).trim();

    const service = String(
      formData.get("service") || ""
    ).trim();

    const message = String(
      formData.get("message") || ""
    ).trim();

    if (!name || !service || !message) {
      setSubmitError("Please complete all required fields.");
      return;
    }

    if (!validateEmail(email)) {
      setEmailError("Please enter a valid email address.");
      document.getElementById("email")?.focus();
      return;
    }

    setEmailError("");

    if (phone && !validatePhone(phone)) {
      setPhoneError(
        "Please enter a valid 10-digit mobile number."
      );

      document.getElementById("phone")?.focus();
      return;
    }

    setPhoneError("");
    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          service,
          message,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.error || "Unable to send message."
        );
      }

      setSubmitSuccess(
        "Thank you! Your message has been submitted successfully. Our team will contact you shortly."
      );

      form.reset();

    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );

    } finally {
      setIsSubmitting(false);
    }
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

              Let&apos;s build something together.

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
                    required
                    aria-invalid={Boolean(emailError)}
                    aria-describedby={
                      emailError ? "email-error" : undefined
                    }
                    onInvalid={(event) => {
                      setEmailError(
                        event.currentTarget.validity.valueMissing
                          ? "Email address is required."
                          : "Please enter a valid email address."
                      );
                    }}
                    onBlur={(event) => {
                      const value = event.target.value.trim();

                      if (!value) {
                        setEmailError("Email address is required.");
                      } else if (!validateEmail(value)) {
                        setEmailError(
                          "Please enter a valid email address."
                        );
                      } else {
                        setEmailError("");
                      }
                    }}
                    onChange={(event) => {
                      if (emailError) {
                        setEmailError(
                          validateEmail(event.target.value)
                            ? ""
                            : "Please enter a valid email address."
                        );
                      }
                    }}
                    className={`${inputClass} ${emailError
                      ? "!border-red-500 focus:!ring-red-500"
                      : ""
                      }`}
                  />

                  {emailError && (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-2 text-[12px] text-red-600"
                    >
                      {emailError}
                    </p>
                  )}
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
                    inputMode="numeric"
                    autoComplete="tel-national"
                    maxLength={10}
                    placeholder="Your phone number"
                    aria-invalid={Boolean(phoneError)}
                    aria-describedby={
                      phoneError ? "phone-error" : undefined
                    }
                    onChange={(event) => {
                      const value = event.target.value
                        .replace(/\D/g, "")
                        .slice(0, 10);

                      event.target.value = value;

                      if (phoneError) {
                        setPhoneError(
                          !value || validatePhone(value)
                            ? ""
                            : "Please enter a valid 10-digit mobile number."
                        );
                      }
                    }}
                    onBlur={(event) => {
                      const value = event.target.value.trim();

                      if (value && !validatePhone(value)) {
                        setPhoneError(
                          "Please enter a valid 10-digit mobile number."
                        );
                      } else {
                        setPhoneError("");
                      }
                    }}
                    className={`${inputClass} ${phoneError
                      ? "!border-red-500 focus:!ring-red-500"
                      : ""
                      }`}
                  />

                  {phoneError && (
                    <p
                      id="phone-error"
                      role="alert"
                      className="mt-2 text-[12px] text-red-600"
                    >
                      {phoneError}
                    </p>
                  )}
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

              {/* SUBMIT BUTTON */}

              <button
                type="submit"
                disabled={isSubmitting}
                className="group flex w-full cursor-pointer items-center justify-center gap-4 rounded-[6px] bg-[#0b1d35] px-6 py-4 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-[#243c59] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? (
                  <>
                    <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />

                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message

                    <span className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                      <ContactIcon type="arrow" />
                    </span>
                  </>
                )}
              </button>

              {/* SUCCESS MESSAGE */}

              {submitSuccess && (
                <div
                  role="status"
                  className="rounded-[6px] border border-green-200 bg-green-50 p-4 text-[13px] leading-relaxed text-green-700"
                >
                  {submitSuccess}
                </div>
              )}

              {/* ERROR MESSAGE */}

              {submitError && (
                <div
                  role="alert"
                  className="rounded-[6px] border border-red-200 bg-red-50 p-4 text-[13px] leading-relaxed text-red-600"
                >
                  {submitError}
                </div>
              )}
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
