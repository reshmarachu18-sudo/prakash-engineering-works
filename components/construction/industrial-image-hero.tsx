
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

        let disposed = false;
        let currentProgress = 0;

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
        // DRAW CONSTRUCTION IMAGE
        // ======================================

        function drawImageCover(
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

            const scale = Math.max(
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

            drawImageCover(currentImage, 1);

            if (
                nextIndex !== currentIndex &&
                nextImage?.naturalWidth
            ) {
                const easedBlend =
                    blend * blend * (3 - 2 * blend);

                drawImageCover(
                    nextImage,
                    easedBlend
                );
            }
        }

        // ======================================
        // FINAL CONTENT
        // ======================================

        function showFinalContent() {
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

                gsap.set(heroContent, {
                    autoAlpha: 0,
                    y: 25,
                    pointerEvents: "none",
                });

                heroContent.inert = true;

                const reducedMotion = window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

                // Static version for reduced motion.

                if (reducedMotion) {
                    showFinalContent();
                    return;
                }

                // Load the foundation image first.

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

                // Create automatic playback timeline.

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

                // Hold the completed building.

                timeline.to({}, {
                    duration: FINAL_BUILDING_HOLD,
                });

                // Reveal final content.

                timeline.to(heroContent, {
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

                // Start automatically without scrolling.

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

        const resizeObserver = new ResizeObserver(
            handleResize
        );

        resizeObserver.observe(heroSection);

        const navbar = document.querySelector("nav");

        if (navbar) {
            resizeObserver.observe(navbar);
        }

        window.addEventListener(
            "resize",
            handleResize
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

            gsap.killTweensOf(animation);
            gsap.killTweensOf(heroContent);

            images = [];
        };
    }, []);

    // ========================================
    // HERO DESIGN
    // ========================================

    return (
        <section
            ref={sectionRef}
            aria-label="Industrial construction showcase"
            className={`${inter.className} relative isolate w-full overflow-hidden bg-[#e9edf0] antialiased`}
            style={{
                height:
                    "calc(100svh - var(--construction-nav-height, 64px))",
                minHeight: "500px",
            }}
        >

            {/* COMPLETED BUILDING BACKGROUND */}

            <div
                aria-hidden="true"
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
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

            {/* FINAL HERO CONTENT */}

            <div
                ref={contentRef}
                className="invisible absolute inset-x-0 bottom-0 z-10 px-5 pb-6 opacity-0 sm:px-8 sm:pb-8 lg:px-14 lg:pb-12"
            >

                <div className="mx-auto max-w-[1440px]">

                    <div className="max-w-[650px] bg-white p-6 text-[#0b1d35] sm:p-8 lg:p-10">

                        {/* COMPANY NAME */}

                        <p className="mb-4 text-[13px] font-medium leading-[1.5] tracking-normal text-[#475569] sm:text-[14px]">

                            Prakash Engineering Works

                        </p>

                        {/* MAIN HEADING */}

                        <h1 className="mb-5 text-[30px] font-medium leading-[1.2] tracking-normal text-[#0b1d35] sm:text-[38px] lg:text-[48px]">

                            Engineering Excellence.

                            <span className="block">

                                Built to Last.

                            </span>

                        </h1>

                        {/* DESCRIPTION */}

                        <p className="mb-7 max-w-[520px] text-[15px] font-normal leading-[1.8] tracking-normal text-[#475569] sm:text-[16px]">

                            Precision engineering, expert fabrication
                            and roofing solutions built for lasting
                            performance.

                        </p>

                        {/* CTA BUTTONS */}

                        <div className="flex flex-wrap items-center gap-3">

                            <Link
                                href="/contact"
                                className="inline-flex min-h-[48px] items-center justify-center bg-[#0b1d35] px-6 py-3 text-[14px] font-medium leading-normal tracking-normal text-white transition-colors duration-300 hover:bg-[#243c59]"
                            >

                                Get a Roof Estimate

                            </Link>

                            <Link
                                href="/projects"
                                className="inline-flex min-h-[48px] items-center justify-center border border-[#0b1d35] bg-white px-6 py-3 text-[14px] font-medium leading-normal tracking-normal text-[#0b1d35] transition-colors duration-300 hover:bg-[#0b1d35] hover:text-white"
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
