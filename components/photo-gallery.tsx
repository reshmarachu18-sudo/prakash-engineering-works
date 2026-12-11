
"use client";

import {
    useEffect,
    useLayoutEffect,
    useMemo,
    useRef,
    useState,
} from "react";

import Image from "next/image";
import { Inter } from "next/font/google";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import type {
    GalleryPhoto,
} from "@/lib/gallery-images";

gsap.registerPlugin(ScrollTrigger);

const inter = Inter({
    subsets: ["latin"],
    weight: ["400", "500", "600"],
    display: "swap",
});

const categoryOrder = [
    "Completed Projects",
    "Metal Fabrication",
    "Structural Works",
    "Roofing Solutions",
    "Gates & Railings",
    "Steel Pergolas",
    "Workshop & Equipment",

];

/* ========================================== */
/* ARROW ICON */
/* ========================================== */

function Arrow({
    direction = "right",
}: {
    direction?: "left" | "right";
}) {
    return (
        <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {direction === "left" ? (
                <path d="M19 12H5M12 5L5 12L12 19" />
            ) : (
                <path d="M5 12H19M12 5L19 12L12 19" />
            )}
        </svg>
    );
}

/* ========================================== */
/* EXPAND ICON */
/* ========================================== */

function ExpandIcon() {
    return (
        <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            <path d="M8 4H4V8M16 4H20V8M4 16V20H8M20 16V20H16" />
        </svg>
    );
}

/* ========================================== */
/* CAROUSEL DISTANCE */
/* ========================================== */

function getDistance(
    index: number,
    activeIndex: number,
    total: number
) {
    let distance = index - activeIndex;

    if (distance > total / 2) {
        distance -= total;
    }

    if (distance < -total / 2) {
        distance += total;
    }

    return distance;
}

/* ========================================== */
/* PHOTO GALLERY COMPONENT */
/* ========================================== */

export default function PhotoGallery({
    photos,
}: {
    photos: GalleryPhoto[];
}) {
    const pageRef = useRef<HTMLElement>(null);

    const carouselRef =
        useRef<HTMLDivElement>(null);

    const masonryRef =
        useRef<HTMLDivElement>(null);

    const dialogRef =
        useRef<HTMLDialogElement>(null);

    const touchStart =
        useRef<{ x: number; y: number } | null>(
            null
        );

    const swipeDetected = useRef(false);

    /* STATE */

    const [activeCategory, setActiveCategory] =
        useState("All Photos");

    const [activeIndex, setActiveIndex] =
        useState(0);

    const [selectedIndex, setSelectedIndex] =
        useState<number | null>(null);

    const [isHovered, setIsHovered] =
        useState(false);

    const [isFocused, setIsFocused] =
        useState(false);

    const [isTouching, setIsTouching] =
        useState(false);

    const [isPaused, setIsPaused] =
        useState(false);

    const [isVisible, setIsVisible] =
        useState(false);

    const [reducedMotion, setReducedMotion] =
        useState(false);
    /* ========================================== */
    /* EXCLUDE FOUNDER AND TEAM PHOTOS */
    /* ========================================== */

    const galleryPhotos = useMemo(() => {
        return photos.filter((photo) => {
            const image = photo.image.toLowerCase();
            const category = photo.category.toLowerCase();
            const title = photo.title.toLowerCase();
            const filename = image.split("/").pop() ?? "";

            return (
                !image.includes("/team-images/") &&
                !image.includes("/team-portraits/") &&
                !image.includes("founder") &&
                !/^(team|portrait)[-_ .]/.test(filename) &&
                !category.includes("founder") &&
                !category.includes("team") &&
                !title.includes("founder") &&
                !/\bteam\b/.test(title)
            );
        });
    }, [photos]);

    /* ========================================== */
    /* AVAILABLE CATEGORIES */
    /* ========================================== */

    const categories = useMemo(
        () => [
            "All Photos",
            ...categoryOrder.filter((category) =>
                galleryPhotos.some(
                    (photo) => photo.category === category
                )
            ),
        ],
        [galleryPhotos]
    );

    /* ========================================== */
    /* FILTERED PHOTOS */
    /* ========================================== */

    const filteredPhotos = useMemo(() => {
        if (activeCategory === "All Photos") {
            return galleryPhotos;
        }

        return galleryPhotos.filter(
            (photo) => photo.category === activeCategory
        );
    }, [galleryPhotos, activeCategory]);

    const totalPhotos = filteredPhotos.length;

    /* ========================================== */
    /* SELECTED PHOTO */
    /* ========================================== */

    const selectedPhoto =
        selectedIndex !== null
            ? filteredPhotos[selectedIndex] ?? null
            : null;

    const isPopupOpen = selectedPhoto !== null;

    /* ========================================== */
    /* CAROUSEL NAVIGATION */
    /* ========================================== */

    function previousPhoto() {
        if (totalPhotos < 2) return;

        setActiveIndex(
            (current) =>
                (current - 1 + totalPhotos) % totalPhotos
        );
    }

    function nextPhoto() {
        if (totalPhotos < 2) return;

        setActiveIndex(
            (current) =>
                (current + 1) % totalPhotos
        );
    }

    function changeCategory(category: string) {
        setActiveCategory(category);
        setActiveIndex(0);
        setSelectedIndex(null);
    }
    /* ========================================== */
    /* LIGHTBOX NAVIGATION */
    /* ========================================== */

    function closePopup() {
        setSelectedIndex(null);
    }

    function showPrevious() {
        if (totalPhotos < 2) return;

        setSelectedIndex((current) =>
            current === null
                ? null
                : (current - 1 + totalPhotos) %
                totalPhotos
        );
    }

    function showNext() {
        if (totalPhotos < 2) return;

        setSelectedIndex((current) =>
            current === null
                ? null
                : (current + 1) % totalPhotos
        );
    }

    /* ========================================== */
    /* REDUCED MOTION */
    /* ========================================== */

    useEffect(() => {
        const media = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        const update = () => {
            setReducedMotion(media.matches);
        };

        update();

        media.addEventListener("change", update);

        return () => {
            media.removeEventListener(
                "change",
                update
            );
        };
    }, []);

    /* ========================================== */
    /* CAROUSEL VISIBILITY */
    /* ========================================== */

    useEffect(() => {
        const carousel = carouselRef.current;

        if (!carousel) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                setIsVisible(entry.isIntersecting);
            },
            {
                threshold: 0.2,
            }
        );

        observer.observe(carousel);

        return () => observer.disconnect();
    }, []);

    /* ========================================== */
    /* AUTOMATIC SLIDER — EVERY 5 SECONDS */
    /* ========================================== */

    useEffect(() => {
        if (
            totalPhotos < 2 ||
            isHovered ||
            isFocused ||
            isTouching ||
            isPaused ||
            !isVisible ||
            isPopupOpen ||
            reducedMotion
        ) {
            return;
        }

        const interval = window.setInterval(() => {
            if (document.hidden) return;

            setActiveIndex(
                (current) =>
                    (current + 1) % totalPhotos
            );
        }, 5000);

        return () => window.clearInterval(interval);
    }, [
        activeIndex,
        totalPhotos,
        isHovered,
        isFocused,
        isTouching,
        isPaused,
        isVisible,
        isPopupOpen,
        reducedMotion,
    ]);

    /* ========================================== */
    /* PAGE ENTRY ANIMATION */
    /* ========================================== */

    useEffect(() => {
        const page = pageRef.current;

        if (!page || reducedMotion) return;

        const context = gsap.context(() => {
            gsap.fromTo(
                ".gallery-heading",
                {
                    opacity: 0,
                    y: 30,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.9,
                    stagger: 0.15,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                }
            );

            gsap.fromTo(
                ".gallery-filter",
                {
                    opacity: 0,
                    y: 15,
                },
                {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.06,
                    delay: 0.25,
                    ease: "power3.out",
                    clearProps: "transform,opacity",
                }
            );
        }, page);

        return () => context.revert();
    }, [reducedMotion]);

    /* ========================================== */
    /* OVERLAPPING CAROUSEL ANIMATION */
    /* ========================================== */

    useLayoutEffect(() => {
        const carousel = carouselRef.current;

        if (!carousel || totalPhotos === 0) {
            return;
        }

        const cards =
            carousel.querySelectorAll<HTMLElement>(
                ".carousel-photo"
            );

        cards.forEach((card) => {
            const index = Number(
                card.dataset.index
            );

            const distance = getDistance(
                index,
                activeIndex,
                totalPhotos
            );

            const absoluteDistance =
                Math.abs(distance);

            const scale =
                absoluteDistance === 0
                    ? 1
                    : absoluteDistance === 1
                        ? 0.8
                        : 0.6;

            const opacity =
                absoluteDistance > 2
                    ? 0
                    : absoluteDistance === 2
                        ? 0.85
                        : 1;

            gsap.to(card, {
                xPercent: -50 + distance * 67,
                yPercent: -50,
                scale,
                opacity,
                zIndex: 20 - absoluteDistance,
                duration: reducedMotion ? 0 : 0.85,
                ease: "power3.inOut",
                overwrite: true,
            });
        });

        return () => {
            gsap.killTweensOf(cards);
        };
    }, [
        activeIndex,
        activeCategory,
        totalPhotos,
        reducedMotion,
    ]);

    /* ========================================== */
    /* MASONRY SCROLL ANIMATION */
    /* ========================================== */

    useEffect(() => {
        const masonry = masonryRef.current;

        if (!masonry || reducedMotion) return;

        const context = gsap.context(() => {
            const cards =
                gsap.utils.toArray<HTMLElement>(
                    ".masonry-photo"
                );

            gsap.set(cards, {
                opacity: 0,
                y: 30,
            });

            ScrollTrigger.batch(cards, {
                start: "top 95%",
                once: true,
                onEnter: (elements) => {
                    gsap.to(elements, {
                        opacity: 1,
                        y: 0,
                        duration: 0.75,
                        stagger: 0.07,
                        ease: "power3.out",
                        clearProps: "transform,opacity",
                        overwrite: true,
                    });
                },
            });
        }, masonry);

        const frame = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });

        return () => {
            cancelAnimationFrame(frame);
            context.revert();
        };
    }, [activeCategory, reducedMotion]);

    /* ========================================== */
    /* FULL SCREEN PHOTO VIEWER */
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

        function handleKeyDown(
            event: KeyboardEvent
        ) {
            if (event.key === "ArrowLeft") {
                event.preventDefault();

                setSelectedIndex((current) =>
                    current === null
                        ? null
                        : (current - 1 + totalPhotos) %
                        totalPhotos
                );
            }

            if (event.key === "ArrowRight") {
                event.preventDefault();

                setSelectedIndex((current) =>
                    current === null
                        ? null
                        : (current + 1) % totalPhotos
                );
            }
        }

        document.addEventListener(
            "keydown",
            handleKeyDown
        );

        return () => {
            if (dialog.open) {
                dialog.close();
            }

            document.body.style.overflow =
                previousOverflow;

            document.removeEventListener(
                "keydown",
                handleKeyDown
            );
        };
    }, [isPopupOpen, totalPhotos]);

    return (
        <main
            ref={pageRef}
            className={`${inter.className} min-h-screen overflow-hidden bg-white text-[#0b1d35] antialiased`}
        >

            {/* ====================================== */}
            {/* SECTION 1 — GALLERY CAROUSEL */}
            {/* ====================================== */}

            <section className="relative overflow-hidden bg-white pb-16 pt-20 sm:pb-20 sm:pt-24 lg:pb-24 lg:pt-28">

                {/* CENTRED HEADING */}

                <div className="mx-auto max-w-[750px] px-6 text-center">

                    <h1 className="gallery-heading text-[36px] font-medium leading-[1.2] tracking-[-0.035em] sm:text-[44px] lg:text-[54px]">

                        Our Photos

                    </h1>
                    <p className="mt-4 max-w-[480px] text-[15px] leading-[1.8] text-[#475569]">
                        Discover our engineering work,
                        fabrication projects and precision
                        craftsmanship.
                    </p>
                </div>

                {/* CATEGORY FILTERS */}

                <div className="mx-auto mt-10 max-w-[1500px] px-5 sm:mt-12 sm:px-10">

                    <div className="flex flex-wrap items-center justify-center gap-2.5">

                        {categories.map((category) => (

                            <button
                                key={category}
                                type="button"
                                aria-pressed={
                                    activeCategory === category
                                }
                                onClick={() =>
                                    changeCategory(category)
                                }
                                className={`gallery-filter cursor-pointer rounded-full border px-4 py-2.5 text-[12px] font-medium transition-colors duration-300 sm:px-5 sm:py-3 sm:text-[13px] ${activeCategory === category ? "border-[#0b1d35] bg-[#0b1d35] text-white" : "border-[#0b1d35]/40 bg-white text-[#0b1d35] hover:border-[#0b1d35] hover:bg-[#f1f5f9]"}`}
                            >

                                {category}

                            </button>

                        ))}

                    </div>

                </div>

                {/* OVERLAPPING PHOTO CAROUSEL */}

                <div
                    ref={carouselRef}
                    role="region"
                    aria-label="Featured photographs"
                    aria-roledescription="carousel"
                    onMouseEnter={() =>
                        setIsHovered(true)
                    }
                    onMouseLeave={() =>
                        setIsHovered(false)
                    }
                    onFocusCapture={() =>
                        setIsFocused(true)
                    }
                    onBlurCapture={(event) => {
                        if (
                            !event.currentTarget.contains(
                                event.relatedTarget
                            )
                        ) {
                            setIsFocused(false);
                        }
                    }}
                    onTouchStart={(event) => {
                        touchStart.current = {
                            x: event.touches[0].clientX,
                            y: event.touches[0].clientY,
                        };

                        swipeDetected.current = false;

                        setIsTouching(true);
                    }}
                    onTouchEnd={(event) => {
                        const start = touchStart.current;

                        if (start) {
                            const differenceX =
                                start.x -
                                event.changedTouches[0].clientX;

                            const differenceY =
                                start.y -
                                event.changedTouches[0].clientY;

                            if (
                                Math.abs(differenceX) > 50 &&
                                Math.abs(differenceX) >
                                Math.abs(differenceY)
                            ) {
                                swipeDetected.current = true;

                                if (differenceX > 0) {
                                    nextPhoto();
                                } else {
                                    previousPhoto();
                                }
                            }
                        }

                        touchStart.current = null;

                        setIsTouching(false);
                    }}
                    onTouchCancel={() => {
                        touchStart.current = null;
                        setIsTouching(false);
                    }}
                    className="relative mt-8 h-[350px] w-full touch-pan-y overflow-hidden sm:mt-10 sm:h-[460px] lg:h-[530px] xl:h-[590px]"
                >

                    {filteredPhotos.map(
                        (photo, index) => {
                            const distance = getDistance(
                                index,
                                activeIndex,
                                totalPhotos
                            );

                            const isActive =
                                index === activeIndex;

                            const isHidden =
                                Math.abs(distance) > 2;

                            return (

                                <button
                                    key={photo.id}
                                    type="button"
                                    data-index={index}
                                    disabled={isHidden}
                                    aria-hidden={isHidden}
                                    tabIndex={isHidden ? -1 : 0}
                                    aria-label={
                                        isActive
                                            ? `Open ${photo.title}`
                                            : `Select ${photo.title}`
                                    }
                                    onClick={() => {
                                        if (
                                            swipeDetected.current
                                        ) {
                                            swipeDetected.current =
                                                false;

                                            return;
                                        }

                                        if (isActive) {
                                            setSelectedIndex(index);
                                        } else {
                                            setActiveIndex(index);
                                        }
                                    }}
                                    style={{
                                        transform:
                                            "translate(-50%, -50%)",
                                        opacity: isActive ? 1 : 0,
                                    }}
                                    className="carousel-photo group absolute left-1/2 top-1/2 h-[300px] w-[240px] cursor-pointer overflow-hidden rounded-[14px] bg-[#e2e8f0] shadow-[0_10px_30px_rgba(11,29,53,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b1d35] sm:h-[400px] sm:w-[320px] lg:h-[470px] lg:w-[380px] xl:h-[520px] xl:w-[420px]"
                                >

                                    <Image
                                        src={photo.image}
                                        alt={photo.title}
                                        fill
                                        priority={
                                            activeCategory ===
                                            "All Photos" &&
                                            index < 3
                                        }
                                        sizes="(max-width: 639px) 240px, (max-width: 1023px) 320px, (max-width: 1279px) 380px, 420px"
                                        draggable={false}
                                        className="pointer-events-none select-none object-cover object-center"
                                    />

                                    {/* SIDE IMAGE OVERLAY */}

                                    <div
                                        className={`pointer-events-none absolute inset-0 transition-colors duration-500 ${isActive ? "bg-transparent" : "bg-[#071321]/15"}`}
                                    />

                                    {/* ACTIVE IMAGE EXPAND BUTTON */}

                                    {isActive && (

                                        <span className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0b1d35] transition-transform duration-300 group-hover:scale-110 sm:bottom-5 sm:right-5 sm:h-11 sm:w-11">

                                            <ExpandIcon />

                                        </span>

                                    )}

                                </button>

                            );
                        }
                    )}

                </div>

                {/* CAROUSEL CONTROLS */}

                {totalPhotos > 1 && (

                    <div className="mt-6 flex items-center justify-center gap-3 sm:mt-8">

                        <button
                            type="button"
                            onClick={previousPhoto}
                            aria-label="Previous photo"
                            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#0b1d35] bg-white text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white"
                        >

                            <Arrow direction="left" />

                        </button>

                        <button
                            type="button"
                            onClick={nextPhoto}
                            aria-label="Next photo"
                            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#0b1d35] bg-white text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white"
                        >

                            <Arrow direction="right" />

                        </button>

                        {/* PLAY / PAUSE */}

                        <button
                            type="button"
                            onClick={() =>
                                setIsPaused(
                                    (current) => !current
                                )
                            }
                            disabled={reducedMotion}
                            aria-label={
                                isPaused
                                    ? "Play slideshow"
                                    : "Pause slideshow"
                            }
                            className="flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-[#0b1d35]/30 text-[#0b1d35] transition-colors duration-300 hover:bg-[#f1f5f9] disabled:opacity-40"
                        >

                            {isPaused ? (

                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <path d="M8 5L20 12L8 19Z" />
                                </svg>

                            ) : (

                                <svg
                                    width="18"
                                    height="18"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    aria-hidden="true"
                                >
                                    <rect
                                        x="7"
                                        y="5"
                                        width="3"
                                        height="14"
                                    />
                                    <rect
                                        x="14"
                                        y="5"
                                        width="3"
                                        height="14"
                                    />
                                </svg>

                            )}

                        </button>

                    </div>

                )}

                <p className="sr-only">
                    Photo {activeIndex + 1} of {totalPhotos}
                </p>

            </section>

            {/* ====================================== */}
            {/* SECTION 2 — MASONRY PHOTO GALLERY */}
            {/* ====================================== */}

            <section className="border-t border-[#e2e8f0] bg-white py-16 sm:py-20 lg:py-24">

                <div className="mx-auto max-w-[1600px] px-5 sm:px-10 lg:px-16">

                    {/* GALLERY HEADING */}

                    <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end lg:mb-12">

                        <div>

                            <h2 className="text-[30px] font-medium leading-[1.2] tracking-[-0.03em] sm:text-[38px] lg:text-[46px]">

                                Explore Our Gallery

                            </h2>

                            <p className="mt-4 max-w-[480px] text-[15px] leading-[1.8] text-[#475569]">

                                Discover our engineering work,
                                fabrication projects and the
                                people behind every detail.

                            </p>

                        </div>

                        <p className="text-[13px] text-[#64748b]">

                            {totalPhotos}{" "}
                            {totalPhotos === 1
                                ? "photograph"
                                : "photographs"}

                        </p>

                    </div>

                    {/* RESPONSIVE MASONRY LAYOUT */}

                    <div
                        ref={masonryRef}
                        className="columns-1 gap-4 min-[480px]:columns-2 lg:columns-3 xl:columns-4"
                    >

                        {filteredPhotos.map(
                            (photo, index) => (

                                <article
                                    key={photo.id}
                                    className="masonry-photo mb-4 break-inside-avoid"
                                >

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setSelectedIndex(index)
                                        }
                                        aria-label={`View ${photo.title}`}
                                        className="group relative block w-full cursor-pointer overflow-hidden rounded-xl bg-[#f1f5f9] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0b1d35]"
                                    >

                                        {/* NATURAL IMAGE PROPORTIONS */}

                                        <Image
                                            src={photo.image}
                                            alt={photo.title}
                                            width={0}
                                            height={0}
                                            sizes="(max-width: 479px) 100vw, (max-width: 1023px) 50vw, (max-width: 1279px) 33vw, 25vw"
                                            loading="lazy"
                                            unoptimized
                                            className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                                        />

                                        {/* HOVER GRADIENT */}

                                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071321]/90 via-[#071321]/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />

                                        {/* PHOTO INFORMATION */}

                                        <div className="absolute inset-x-0 bottom-0 flex translate-y-3 items-end justify-between gap-3 p-5 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">

                                            <div>

                                                <p className="mb-2 text-[11px] text-white/75">

                                                    {photo.category}

                                                </p>

                                                <h3 className="text-[16px] font-medium leading-[1.4] text-white">

                                                    {photo.title}

                                                </h3>

                                            </div>

                                            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#0b1d35]">

                                                <ExpandIcon />

                                            </span>

                                        </div>

                                    </button>

                                </article>

                            )
                        )}

                    </div>

                    {/* EMPTY CATEGORY STATE */}

                    {totalPhotos === 0 && (

                        <div className="rounded-xl border border-[#e2e8f0] py-20 text-center">

                            <p className="text-[15px] text-[#475569]">

                                No photographs are currently
                                available.

                            </p>

                        </div>

                    )}

                </div>

            </section>

            {/* ====================================== */}
            {/* FULL SCREEN PHOTO LIGHTBOX */}
            {/* ====================================== */}

            {selectedPhoto && (

                <dialog
                    ref={dialogRef}
                    aria-label="Full screen photo viewer"
                    onCancel={(event) => {
                        event.preventDefault();
                        closePopup();
                    }}
                    onClick={(event) => {
                        if (
                            event.target === event.currentTarget
                        ) {
                            closePopup();
                        }
                    }}
                    className="fixed inset-0 m-auto max-h-[96svh] w-[96%] max-w-[1500px] overflow-y-auto border-0 bg-transparent p-0 text-white backdrop:bg-[#071321]/95 backdrop:backdrop-blur-sm"
                >

                    <div className="relative flex flex-col items-center px-11 py-14 sm:px-20">

                        {/* CLOSE BUTTON */}

                        <button
                            type="button"
                            onClick={closePopup}
                            aria-label="Close photo"
                            className="absolute right-2 top-2 z-20 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#0b1d35]"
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

                        {/* PREVIOUS IMAGE */}

                        {totalPhotos > 1 && (

                            <button
                                type="button"
                                onClick={showPrevious}
                                aria-label="Previous photograph"
                                className="absolute left-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#0b1d35] sm:left-3 sm:h-12 sm:w-12"
                            >

                                <Arrow direction="left" />

                            </button>

                        )}

                        {/* FULL IMAGE — NO CROPPING */}

                        <div className="relative h-[55svh] max-h-[800px] w-full sm:h-[70svh]">

                            <Image
                                key={selectedPhoto.id}
                                src={selectedPhoto.image}
                                alt={selectedPhoto.title}
                                fill
                                sizes="90vw"
                                className="object-contain"
                            />

                        </div>

                        {/* PHOTO DETAILS */}

                        <div className="mt-6 text-center">

                            <h2 className="text-[22px] font-medium leading-[1.3] text-white sm:text-[28px]">

                                {selectedPhoto.title}

                            </h2>

                            <p className="mt-2 text-[14px] text-[#cbd5e1]">

                                {selectedPhoto.category}

                            </p>

                            <p className="mt-4 text-[13px] tabular-nums text-[#94a3b8]">

                                {String(
                                    (selectedIndex ?? 0) + 1
                                ).padStart(2, "0")}

                                <span className="mx-2">
                                    /
                                </span>

                                {String(totalPhotos).padStart(
                                    2,
                                    "0"
                                )}

                            </p>

                        </div>

                        {/* NEXT IMAGE */}

                        {totalPhotos > 1 && (

                            <button
                                type="button"
                                onClick={showNext}
                                aria-label="Next photograph"
                                className="absolute right-0 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-white/10 text-white transition-colors hover:bg-white hover:text-[#0b1d35] sm:right-3 sm:h-12 sm:w-12"
                            >

                                <Arrow direction="right" />

                            </button>

                        )}

                    </div>

                </dialog>

            )}

        </main>
    );
}
