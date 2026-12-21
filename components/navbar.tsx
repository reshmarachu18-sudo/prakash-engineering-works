
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Gallery", href: "/photos" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const wasOpenRef = useRef(false);
  const lastPathnameRef = useRef(pathname);

  // CLOSE MOBILE MENU WHEN PAGE CHANGES

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  // MANAGE SCROLL LOCK, FOCUS, ESCAPE KEY & DESKTOP RESIZE

  useEffect(() => {
    if (!menuOpen) {
      if (wasOpenRef.current) {
        wasOpenRef.current = false;

        if (lastPathnameRef.current === pathname) {
          menuButtonRef.current?.focus({ preventScroll: true });
        }
      }

      lastPathnameRef.current = pathname;
      return;
    }

    wasOpenRef.current = true;
    lastPathnameRef.current = pathname;

    const previousBodyOverflow = document.body.style.overflow;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    closeButtonRef.current?.focus({ preventScroll: true });

    const desktopMedia = window.matchMedia("(min-width: 1280px)");

    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const drawer = drawerRef.current;

      if (!drawer) return;

      const focusableElements = drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      );

      if (focusableElements.length === 0) return;

      const firstElement = focusableElements[0];
      const lastElement = focusableElements[focusableElements.length - 1];

      if (event.shiftKey && document.activeElement === firstElement) {
        event.preventDefault();
        lastElement.focus();
      } else if (!event.shiftKey && document.activeElement === lastElement) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    desktopMedia.addEventListener("change", handleMediaChange);

    return () => {
      document.body.style.overflow = previousBodyOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      desktopMedia.removeEventListener("change", handleMediaChange);
    };
  }, [menuOpen, pathname]);

// ACTIVE PAGE CHECK

const isActive = (href: string) => {
  if (href === "/") {
    return pathname === "/";
  }

  return (
    pathname === href ||
    pathname.startsWith(`${href}/`)
  );
};

return (
  <>
  <header className="sticky top-0 z-50 w-full border-b border-[#e2e8f0] bg-white">

    <nav
      aria-label="Main navigation"
      className="mx-auto flex h-[76px] w-full max-w-[1920px] items-center justify-between gap-6 px-5 sm:px-8 lg:h-[84px] lg:px-10 2xl:px-14"
    >

      {/* ===================================== */}
      {/* COMPANY LOGO */}
      {/* ===================================== */}

      <Link
        href="/"
        onClick={() => setMenuOpen(false)}
        className="flex shrink-0 items-center gap-3"
      >

        <Image
          src="/logo-new.png"
          alt="Prakash Engineering Works"
          width={45}
          height={45}
          priority
          className="h-[42px] w-[42px] object-contain lg:h-[46px] lg:w-[46px]"
        />

        {/* COMPANY NAME */}

        <div className="flex flex-col">

          <span className="text-[20px] font-bold leading-[1.1] tracking-[0.025em] text-[#0b1d35] lg:text-[23px]">

            PRAKASH

          </span>

          <span className="mt-1 text-[9px] font-medium leading-none tracking-[0.14em] text-[#0b1d35] lg:text-[10px]">

            ENGINEERING WORKS

          </span>

        </div>

      </Link>

      {/* ===================================== */}
      {/* DESKTOP NAVIGATION */}
      {/* ===================================== */}

      <div className="hidden flex-1 items-center justify-center gap-6 xl:flex 2xl:gap-9">

        {navigationLinks.map((item) => (

          <Link
            key={item.href}
            href={item.href}
            aria-current={isActive(item.href) ? "page" : undefined}
            className={`group relative whitespace-nowrap py-2 text-[15px] font-normal transition-colors duration-300 2xl:text-[16px] ${isActive(item.href) ? "text-[#0b1d35]" : "text-[#334155] hover:text-[#0b1d35]"}`}
          >

            {item.name}

            {/* ANIMATED UNDERLINE */}

            <span
              className={`absolute bottom-0 left-0 h-px bg-[#0b1d35] transition-all duration-300 ease-out ${isActive(item.href) ? "w-full" : "w-0 group-hover:w-full"}`}
            />

          </Link>

        ))}

      </div>

      {/* ===================================== */}
      {/* DESKTOP CTA BUTTONS */}
      {/* ===================================== */}

      <div className="hidden shrink-0 items-center gap-3 xl:flex">

        {/* CONTACT BUTTON */}

        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap bg-[#f1f5f9] px-5 py-3 text-[14px] font-medium text-[#0b1d35] transition-colors duration-300 hover:bg-[#e2e8f0]"
        >

          Contact Us

        </Link>

        {/* PRIMARY CTA */}

        <Link
          href="/contact"
          className="inline-flex min-h-[44px] items-center justify-center whitespace-nowrap bg-[#0b1d35] px-5 py-3 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-[#243c59]"
        >

          Get a Roof Estimate

        </Link>

      </div>

      {/* ===================================== */}
      {/* MOBILE MENU BUTTON */}
      {/* ===================================== */}

      <button
        ref={menuButtonRef}
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        onClick={() => setMenuOpen((current) => !current)}
        className="relative flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-[#cbd5e1] text-[#0b1d35] transition-colors duration-300 hover:bg-[#f1f5f9] xl:hidden"
      >

        <span
          className={`absolute h-[1.5px] w-5 bg-[#0b1d35] transition-transform duration-300 ${menuOpen ? "rotate-45" : "-translate-y-[6px]"}`}
        />

        <span
          className={`absolute h-[1.5px] w-5 bg-[#0b1d35] transition-opacity duration-300 ${menuOpen ? "opacity-0" : "opacity-100"}`}
        />

        <span
          className={`absolute h-[1.5px] w-5 bg-[#0b1d35] transition-transform duration-300 ${menuOpen ? "-rotate-45" : "translate-y-[6px]"}`}
        />

      </button>

    </nav>

  </header>

  {/* ===================================== */}
  {/* MOBILE FLY-OUT BACKDROP OVERLAY */}
  {/* ===================================== */}

  <div
    aria-hidden="true"
    onClick={() => setMenuOpen(false)}
    className={`fixed inset-0 z-[90] bg-[#071321]/60 backdrop-blur-[2px] transition-opacity duration-300 ease-in-out motion-reduce:transition-none xl:hidden ${
      menuOpen
        ? "opacity-100"
        : "pointer-events-none opacity-0"
    }`}
  />

  {/* ===================================== */}
  {/* MOBILE SIDE FLY-OUT MENU */}
  {/* ===================================== */}

  <aside
    ref={drawerRef}
    id="mobile-navigation"
    role="dialog"
    aria-modal="true"
    aria-label="Mobile navigation"
    inert={!menuOpen}
    aria-hidden={!menuOpen}
    className={`fixed inset-y-0 right-0 z-[100] flex h-dvh w-[80%] max-w-[360px] flex-col bg-[#0b1d35] text-white shadow-2xl motion-reduce:transition-none xl:hidden ${
      menuOpen
        ? "visible translate-x-0 [transition:transform_300ms_ease-in-out,visibility_0s_linear_0s]"
        : "pointer-events-none invisible translate-x-full [transition:transform_300ms_ease-in-out,visibility_0s_linear_300ms]"
    }`}
  >

    {/* DRAWER TOP BAR: LOGO & CLOSE BUTTON */}

    <div className="flex shrink-0 items-center justify-between border-b border-white/15 px-5 py-4 sm:px-6">

      <Link
        href="/"
        onClick={() => setMenuOpen(false)}
        className="flex min-w-0 items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >

        <Image
          src="/logo-new.png"
          alt="Prakash Engineering Works"
          width={40}
          height={40}
          className="h-[38px] w-[38px] shrink-0 object-contain"
        />

        <div className="flex flex-col">

          <span className="text-[18px] font-bold leading-[1.1] tracking-[0.025em] text-white">

            PRAKASH

          </span>

          <span className="mt-1 text-[8.5px] font-medium leading-none tracking-[0.14em] text-white/85">

            ENGINEERING WORKS

          </span>

        </div>

      </Link>

      <button
        ref={closeButtonRef}
        type="button"
        aria-label="Close navigation"
        onClick={() => setMenuOpen(false)}
        className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-white/20 text-white transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >

        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >

          <path d="M18 6 6 18M6 6l12 12" />

        </svg>

      </button>

    </div>

    {/* DRAWER BODY: VERTICAL LINKS & CTAs */}

    <div className="flex flex-1 flex-col justify-between overflow-y-auto px-5 py-6 sm:px-6">

      {/* MOBILE NAVIGATION LINKS */}

      <nav
        aria-label="Mobile navigation links"
        className="flex flex-col gap-1.5"
      >

        {navigationLinks.map((item) => {
          const active = isActive(item.href);

          return (

            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={() => setMenuOpen(false)}
              className={`flex items-center justify-between rounded-md px-3.5 py-3.5 text-[16px] leading-[1.4] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                active
                  ? "border-l-2 border-white bg-white/12 font-semibold text-white"
                  : "font-normal text-white/80 hover:bg-white/8 hover:text-white"
              }`}
            >

              <span>{item.name}</span>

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
                className={active ? "text-white" : "text-white/50"}
              >

                <path d="M7 17 17 7M7 7h10v10" />

              </svg>

            </Link>

          );
        })}

      </nav>

      {/* MOBILE CTA BUTTONS */}

      <div className="mt-8 flex flex-col gap-3 border-t border-white/15 pt-6">

        <Link
          href="/contact"
          onClick={() => setMenuOpen(false)}
          className="flex min-h-[46px] items-center justify-center rounded-md border border-white/25 bg-white/10 px-5 py-3 text-[14px] font-medium text-white transition-colors duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >

          Contact Us

        </Link>

        <Link
          href="/contact"
          onClick={() => setMenuOpen(false)}
          className="flex min-h-[46px] items-center justify-center rounded-md bg-white px-5 py-3 text-[14px] font-medium text-[#0b1d35] transition-colors duration-200 hover:bg-[#e2e8f0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >

          Get a Roof Estimate

        </Link>

      </div>

    </div>

  </aside>
  </>
);
}
