
"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Photos", href: "/photos" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  // CLOSE MOBILE MENU WHEN PAGE CHANGES

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  // CLOSE MOBILE MENU USING ESCAPE KEY

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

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

      {/* ===================================== */}
      {/* MOBILE NAVIGATION PANEL */}
      {/* ===================================== */}

      <div
        id="mobile-navigation"
        inert={!menuOpen}
        aria-hidden={!menuOpen}
        className={`absolute inset-x-0 top-full grid bg-white transition-all duration-500 ease-in-out motion-reduce:transition-none xl:hidden ${menuOpen ? "grid-rows-[1fr] border-b border-[#cbd5e1] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"}`}
      >

        <div className="min-h-0 overflow-hidden">

          <div className="max-h-[calc(100dvh-84px)] overflow-y-auto px-5 pb-7 pt-3 sm:px-8">

            {/* MOBILE NAVIGATION LINKS */}

            <div className="flex flex-col">

              {navigationLinks.map((item, index) => (

                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  style={{
                    transitionDelay: menuOpen
                      ? `${index * 45}ms`
                      : "0ms",
                  }}
                  className={`flex items-center justify-between border-b border-[#e2e8f0] py-4 text-[19px] font-medium tracking-[-0.02em] transition-all duration-300 motion-reduce:transition-none ${menuOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"} ${isActive(item.href) ? "text-[#0b1d35]" : "text-[#475569] hover:text-[#0b1d35]"}`}
                >

                  {item.name}

                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >

                    <path d="M7 17 17 7M7 7h10v10" />

                  </svg>

                </Link>

              ))}

            </div>

            {/* MOBILE CTA BUTTONS */}

            <div className="mt-7 grid gap-3 sm:grid-cols-2">

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center justify-center bg-[#f1f5f9] px-5 py-3 text-[14px] font-medium text-[#0b1d35] transition-colors duration-300 hover:bg-[#e2e8f0]"
              >

                Contact Us

              </Link>

              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center justify-center bg-[#0b1d35] px-5 py-3 text-[14px] font-medium text-white transition-colors duration-300 hover:bg-[#243c59]"
              >

                Get a Roof Estimate

              </Link>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
}
