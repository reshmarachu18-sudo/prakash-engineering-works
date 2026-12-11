"use client";

import { useEffect, useRef } from "react";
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
// CONSTRUCTION IMAGES
// ==========================================

const constructionImages = [
    {
        src: "/industrial-construction-images/01-foundation.png",
        alt: "Concrete footings and foundation beams",
    },
    {
        src: "/industrial-construction-images/02-steel-framework.png",
        alt: "Structural steel columns and horizontal beams",
    },
    {
        src: "/industrial-construction-images/03-floor-slabs.png",
        alt: "Multi-storey concrete floor slabs",
    },
    {
        src: "/industrial-construction-images/04-staircases.png",
        alt: "Industrial steel staircases",
    },
    {
        src: "/industrial-construction-images/05-roof-trusses.png",
        alt: "Detailed steel roof trusses and purlins",
    },
    {
        src: "/industrial-construction-images/06-metal-roofing.png",
        alt: "Industrial metal roofing installation",
    },
    {
        src: "/industrial-construction-images/07-completed-building.png",
        alt: "Fully completed modern industrial building",
    },
];

// ==========================================
// ANIMATION SETTINGS
// ==========================================

const ANIMATION_DURATION = 9;
const FINAL_BUILDING_HOLD = 1;
const CONTENT_DURATION = 1.2;

// ==========================================
// HERO COMPONENT
// ==========================================

export default function IndustrialImageHero() {
    const sectionRef = useRef<HTMLElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const section = sectionRef.current;
        const canvas = canvasRef.current;
        const content = contentRef.current;

        if (!section || !canvas || !content) return;

        const ctx = canvas.getContext("2d");

        if (!ctx) {
            content.style.visibility = "visible";
            content.style.opacity = "1";
            return;
        }

        const heroSection = section;
        const heroCanvas = canvas;
        const heroContent = content;
        const context = ctx;

        const mobileMedia = window.matchMedia(
            "(max-width: 767px)"
        );

        let disposed = false;
        let currentProgress = 0;
        let contentRevealed = false;

        let images: HTMLImageElement[] = [];

        let timeline: gsap.core.Timeline | null = null;

        const animation = {
            progress: 0,
        };

        // ======================================
        // NAVBAR HEIGHT
        // ======================================

        function updateNavbarHeight() {
            const navbar = document.querySelector("nav");

            const navbarHeight =
                navbar?.getBoundingClientRect().height ?? 0;

            heroSection.style.setProperty(
                "--construction-nav-height",
                `${navbarHeight}px`
            );
        }

        // ======================================
        // RESPONSIVE CONTENT VISIBILITY
        // ======================================

        function updateContentVisibility() {
            const shouldShow =
                mobileMedia.matches || contentRevealed;

            heroContent.inert = !shouldShow;

            gsap.set(heroContent, {
                autoAlpha: shouldShow ? 1 : 0,
                y: shouldShow ? 0 : 25,
                pointerEvents: shouldShow ? "auto" : "none",
            });
        }

        // ======================================
        // RESPONSIVE CANVAS
        // ======================================

        function resizeCanvas() {
            const bounds =
                heroCanvas.getBoundingClientRect();

            const dpr = Math.min(
                window.devicePixelRatio || 1,
                2
            );

            heroCanvas.width = Math.max(
                1,
                Math.round(bounds.width * dpr)
            );

            heroCanvas.height = Math.max(
                1,
                Math.round(bounds.height * dpr)
            );

            context.imageSmoothingEnabled = true;
            context.imageSmoothingQuality = "high";

            renderFrame(currentProgress);
        }

        // ======================================
        // RESPONSIVE IMAGE DRAWING
        // ======================================

        function drawConstructionImage(
            image: HTMLImageElement,
            opacity = 1
        ) {
            if (
                !image.complete ||
                !image.naturalWidth ||
                !image.naturalHeight
            ) {
                return;
            }

            const width = heroCanvas.width;
            const height = heroCanvas.height;

            const imageWidth = image.naturalWidth;
            const imageHeight = image.naturalHeight;

            // Mobile: complete image without cropping.
            // Desktop: original full-screen cover layout.

            const scale = mobileMedia.matches
                ? Math.min(
                    width / imageWidth,
                    height / imageHeight
                )
                : Math.max(
                    width / imageWidth,
                    height / imageHeight
                );

            const drawWidth = imageWidth * scale;
            const drawHeight = imageHeight * scale;

            const x = (width - drawWidth) / 2;
            const y = (height - drawHeight) / 2;

            context.save();

            context.globalAlpha = opacity;

            context.drawImage(
                image,
                x,
                y,
                drawWidth,
                drawHeight
            );

            context.restore();
        }

        // ======================================
        // VIDEO-STYLE FRAME RENDERING
        // ======================================

        function renderFrame(progress: number) {
            currentProgress = progress;

            if (!images.length) return;

            const safeProgress = Math.max(
                0,
                Math.min(1, progress)
            );

            const frame =
                safeProgress * (images.length - 1);

            const currentIndex = Math.floor(frame);

            const nextIndex = Math.min(
                currentIndex + 1,
                images.length - 1
            );

            const blend = frame - currentIndex;

            const currentImage = images[currentIndex];
            const nextImage = images[nextIndex];

            if (!currentImage?.naturalWidth) return;

            context.clearRect(
                0,
                0,
                heroCanvas.width,
                heroCanvas.height
            );

            context.fillStyle = "#e9edf0";

            context.fillRect(
                0,
                0,
                heroCanvas.width,
                heroCanvas.height
            );

            drawConstructionImage(currentImage, 1);

            if (
                nextIndex !== currentIndex &&
                nextImage?.naturalWidth
            ) {
                const easedBlend =
                    blend * blend * (3 - 2 * blend);

                drawConstructionImage(
                    nextImage,
                    easedBlend
                );
            }
        }

        // ======================================
        // FINAL CONTENT
        // ======================================

        function showFinalContent() {
            contentRevealed = true;

            heroContent.inert = false;

            gsap.set(heroContent, {
                autoAlpha: 1,
                y: 0,
                pointerEvents: "auto",
            });
        }

        // ======================================
        // PRELOAD IMAGES
        // ======================================

        function preloadImage(src: string) {
            return new Promise<HTMLImageElement>(
                (resolve, reject) => {
                    const image = new Image();

                    image.onload = () => resolve(image);

                    image.onerror = () =>
                        reject(
                            new Error(`Unable to load ${src}`)
                        );

                    image.src = src;
                }
            );
        }

        // ======================================
        // AUTOMATIC CONSTRUCTION ANIMATION
        // ======================================

        async function initialise() {
            try {
                updateNavbarHeight();

                // Mobile content appears immediately.
                // Desktop content remains hidden until
                // the construction animation finishes.

                updateContentVisibility();

                const reducedMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                if (reducedMotion) {
                    showFinalContent();
                    return;
                }

                // Load foundation image.

                const firstImage = await preloadImage(
                    constructionImages[0].src
                );

                if (disposed) return;

                images = [firstImage];

                resizeCanvas();
                renderFrame(0);

                // Load remaining construction stages.

                const remainingImages = await Promise.all(
                    constructionImages
                        .slice(1)
                        .map((item) => preloadImage(item.src))
                );

                if (disposed) return;

                images = [
                    firstImage,
                    ...remainingImages,
                ];

                resizeCanvas();

                // Create animation timeline.

                timeline = gsap.timeline({
                    paused: true,
                });

                timeline.to(animation, {
                    progress: 1,
                    duration: ANIMATION_DURATION,
                    ease: "none",

                    onUpdate: () => {
                        if (disposed) return;

                        renderFrame(animation.progress);
                    },

                    onComplete: () => {
                        renderFrame(1);
                    },
                });

                // Hold completed building.

                timeline.to({}, {
                    duration: FINAL_BUILDING_HOLD,
                });

                // Reveal desktop content.
                // Mobile content is already visible.

                timeline.call(() => {
                    if (disposed) return;

                    contentRevealed = true;

                    if (mobileMedia.matches) {
                        showFinalContent();
                        return;
                    }

                    gsap.to(heroContent, {
                        autoAlpha: 1,
                        y: 0,
                        duration: CONTENT_DURATION,
                        ease: "power3.out",

                        onComplete: () => {
                            if (disposed) return;

                            heroContent.inert = false;

                            gsap.set(heroContent, {
                                pointerEvents: "auto",
                            });
                        },
                    });
                });

                // Start animation automatically.

                timeline.play(0);

            } catch (error) {
                console.error(
                    "Construction animation loading failed:",
                    error
                );

                if (disposed) return;

                images = [];

                context.clearRect(
                    0,
                    0,
                    heroCanvas.width,
                    heroCanvas.height
                );

                showFinalContent();
            }
        }

        // ======================================
        // RESPONSIVE RESIZE
        // ======================================

        function handleResize() {
            updateNavbarHeight();
            resizeCanvas();
        }

        function handleBreakpointChange() {
            gsap.killTweensOf(heroContent);

            updateContentVisibility();
            handleResize();
        }

        const resizeObserver = new ResizeObserver(
            handleResize
        );

        resizeObserver.observe(heroSection);
        resizeObserver.observe(heroCanvas);

        const navbar = document.querySelector("nav");

        if (navbar) {
            resizeObserver.observe(navbar);
        }

        window.addEventListener(
            "resize",
            handleResize
        );

        mobileMedia.addEventListener(
            "change",
            handleBreakpointChange
        );

        initialise();

        // ======================================
        // SAFE CLEANUP
        // ======================================

        return () => {
            disposed = true;

            if (timeline) {
                timeline.kill();
                timeline = null;
            }

            resizeObserver.disconnect();

            window.removeEventListener(
                "resize",
                handleResize
            );

            mobileMedia.removeEventListener(
                "change",
                handleBreakpointChange
            );

            gsap.killTweensOf(animation);
            gsap.killTweensOf(heroContent);

            images = [];
        };

    }, []);

    // ========================================
    // RESPONSIVE HERO DESIGN
    // ========================================

    return (
        <section
            ref={sectionRef}
            aria-label="Industrial construction showcase"
            className={`${inter.className} relative isolate w-full min-w-0 overflow-hidden bg-white antialiased md:h-[calc(100svh-var(--construction-nav-height,64px))] md:min-h-[500px] md:bg-[#e9edf0]`}
        >

            {/* CONSTRUCTION IMAGE AREA */}

            <div className="relative aspect-video w-full overflow-hidden bg-[#e9edf0] md:absolute md:inset-0 md:aspect-auto md:h-full">

                {/* COMPLETED BUILDING BACKGROUND */}

                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-contain bg-center bg-no-repeat md:bg-cover"
                    style={{
                        backgroundImage:
                            "url('/industrial-construction-images/07-completed-building.png')",
                    }}
                />

                {/* CONSTRUCTION ANIMATION */}

                <canvas
                    ref={canvasRef}
                    role="img"
                    aria-label="Industrial building construction from foundation to completion"
                    className="absolute inset-0 block h-full w-full"
                />

            </div>

            {/* FINAL HERO CONTENT */}

            <div
                ref={contentRef}
                className="visible relative z-10 w-full min-w-0 px-5 py-6 opacity-100 sm:px-8 md:invisible md:absolute md:inset-x-0 md:bottom-0 md:py-0 md:pb-8 md:opacity-0 lg:px-14 lg:pb-12"
            >

                <div className="mx-auto w-full max-w-[1440px]">

                    <div className="w-full min-w-0 max-w-[650px] bg-white text-[#0b1d35] md:p-8 lg:p-10">

                        {/* COMPANY NAME */}

                        <p className="mb-3 text-[12px] font-medium leading-[1.5] tracking-normal text-[#475569] sm:text-[14px] md:mb-4">

                            Prakash Engineering Works

                        </p>

                        {/* MAIN HEADING */}

                        <h1 className="mb-4 break-words text-[28px] font-medium leading-[1.2] tracking-normal text-[#0b1d35] sm:text-[32px] md:mb-5 md:text-[38px] lg:text-[48px]">

                            Engineering Excellence.

                            <span className="block">

                                Built to Last.

                            </span>

                        </h1>

                        {/* DESCRIPTION */}

                        <p className="mb-5 max-w-[520px] text-[14px] font-normal leading-[1.8] tracking-normal text-[#475569] md:mb-7 md:text-[16px]">

                            Precision engineering, expert fabrication
                            and roofing solutions built for lasting
                            performance.

                        </p>

                        {/* CTA BUTTONS */}

                        <div className="flex w-full flex-col gap-3 min-[480px]:flex-row min-[480px]:flex-wrap md:items-center">

                            <Link
                                href="/contact"
                                className="inline-flex min-h-[46px] w-full items-center justify-center bg-[#0b1d35] px-5 py-3 text-center text-[14px] font-medium leading-normal tracking-normal text-white transition-colors duration-300 hover:bg-[#243c59] min-[480px]:w-auto md:min-h-[48px] md:px-6"
                            >

                                Get a Roof Estimate

                            </Link>

                            <Link
                                href="/projects"
                                className="inline-flex min-h-[46px] w-full items-center justify-center border border-[#0b1d35] bg-white px-5 py-3 text-center text-[14px] font-medium leading-normal tracking-normal text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white min-[480px]:w-auto md:min-h-[48px] md:px-6"
                            >

                                View Our Projects

                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}