
'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const clamp = (value: number) =>
  Math.max(0, Math.min(1, value));

const smooth = (value: number) => {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
};

// ============================================
// EYE TRACKING COMPONENT
// ============================================

function EyeTracking({
  active,
}: {
  active: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;

    if (!canvas || !active) return;

    const ctx = canvas.getContext('2d');

    if (!ctx) return;

    const image = new Image();

    let ready = false;
    let disposed = false;
    let raf = 0;

    let targetX = 0;
    let targetY = 0;

    let eyeX = 0;
    let eyeY = 0;

    // Estimated eye positions in final portrait.
    const eyes = [
      {
        x: 697,
        y: 312,
        rx: 20,
        ry: 7,
        tilt: 0.12,
      },
      {
        x: 822,
        y: 333,
        rx: 20,
        ry: 7,
        tilt: 0.12,
      },
    ];

    image.onload = () => {
      if (disposed) return;

      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;

      ready = true;
    };

    image.onerror = () => {
      console.warn(
        'Eye tracking portrait could not be loaded.'
      );
    };

    image.src = '/workshop/face-idle-final.webp';

    const handlePointer = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return;

      const rect = canvas.getBoundingClientRect();

      if (!rect.width || !rect.height) return;

      targetX = Math.max(
        -1,
        Math.min(
          1,
          ((event.clientX - rect.left) /
            rect.width) *
          2 -
          1
        )
      );

      targetY = Math.max(
        -1,
        Math.min(
          1,
          ((event.clientY - rect.top) /
            rect.height) *
          2 -
          1
        )
      );
    };

    const reset = () => {
      targetX = 0;
      targetY = 0;
    };

    const render = () => {
      if (disposed) return;

      raf = requestAnimationFrame(render);

      if (!ready) return;

      eyeX += (targetX - eyeX) * 0.08;
      eyeY += (targetY - eyeY) * 0.08;

      ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      const dx = eyeX * 3;
      const dy = eyeY * 1.2;

      if (
        Math.abs(dx) + Math.abs(dy) <
        0.03
      ) {
        return;
      }

      const scaleX = image.naturalWidth / 1246;
      const scaleY = image.naturalHeight / 720;

      for (const eye of eyes) {
        const cx = eye.x * scaleX;
        const cy = eye.y * scaleY;

        const rx = eye.rx * scaleX;
        const ry = eye.ry * scaleY;

        // Local displacement with a gradual boundary.
        for (let i = 10; i >= 1; i--) {
          const radius = i / 10;

          const weight =
            (1 - radius * radius) * 0.9;

          ctx.save();

          ctx.beginPath();

          ctx.ellipse(
            cx,
            cy,
            rx * radius,
            ry * radius,
            eye.tilt,
            0,
            Math.PI * 2
          );

          ctx.clip();

          ctx.drawImage(
            image,
            dx * weight * scaleX,
            dy * weight * scaleY,
            canvas.width,
            canvas.height
          );

          ctx.restore();
        }
      }
    };

    const parent = canvas.parentElement;

    parent?.addEventListener(
      'pointermove',
      handlePointer
    );

    parent?.addEventListener(
      'pointerleave',
      reset
    );

    window.addEventListener('blur', reset);

    raf = requestAnimationFrame(render);

    return () => {
      disposed = true;

      cancelAnimationFrame(raf);

      image.onload = null;
      image.onerror = null;

      parent?.removeEventListener(
        'pointermove',
        handlePointer
      );

      parent?.removeEventListener(
        'pointerleave',
        reset
      );

      window.removeEventListener(
        'blur',
        reset
      );

      ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );
    };
  }, [active]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_50%]"
      style={{
        zIndex: 4,
      }}
    />
  );
}

// ============================================
// MAIN HERO COMPONENT
// ============================================

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);

  const weldingRef =
    useRef<HTMLVideoElement>(null);

  const revealRef =
    useRef<HTMLVideoElement>(null);

  const portraitRef =
    useRef<HTMLImageElement>(null);

  const contentRef =
    useRef<HTMLDivElement>(null);

  const [interactive, setInteractive] =
    useState(false);

  const [
    eyeTrackingActive,
    setEyeTrackingActive,
  ] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    const welding = weldingRef.current;
    const reveal = revealRef.current;
    const portrait = portraitRef.current;
    const content = contentRef.current;

    if (
      !section ||
      !pin ||
      !welding ||
      !reveal ||
      !portrait ||
      !content
    ) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    let progress = 0;
    let reducedMotion = false;

    let revealStarted = false;
    let revealFinished = false;
    let revealFailed = false;

    let weldingFailed = false;

    let portraitReady =
      portrait.complete &&
      portrait.naturalWidth > 0;

    let contentActive = false;
    let eyesActive = false;

    let rafId = 0;
    let disposed = false;

    let playbackPending = false;
    let weldingPending = false;

    let revealGeneration = 0;

    // ----------------------------------------
    // NAVBAR HEIGHT
    // ----------------------------------------

    const getNavHeight = () =>
      document
        .querySelector('nav')
        ?.getBoundingClientRect().height ?? 64;

    const updateSize = () => {
      section.style.setProperty(
        '--hero-nav-offset',
        `${getNavHeight()}px`
      );
    };

    updateSize();

    // ----------------------------------------
    // EYE TRACKING ACTIVATION
    // ----------------------------------------

    const updateEyeTracking = (
      enabled: boolean
    ) => {
      if (eyesActive !== enabled) {
        eyesActive = enabled;
        setEyeTrackingActive(enabled);
      }
    };

    // ----------------------------------------
    // ORIGINAL VIDEO CAMERA POSITION
    // ----------------------------------------

    const positionWeldingVideo = (
      zoom: number
    ) => {
      if (
        !welding.videoWidth ||
        !welding.videoHeight
      ) {
        return;
      }

      const viewportWidth = pin.clientWidth;
      const viewportHeight = pin.clientHeight;

      if (
        !viewportWidth ||
        !viewportHeight
      ) {
        return;
      }

      const scale =
        Math.max(
          viewportWidth / welding.videoWidth,
          viewportHeight / welding.videoHeight
        ) * zoom;

      const width =
        welding.videoWidth * scale;

      const height =
        welding.videoHeight * scale;

      const subjectX =
        0.60 +
        0.10 *
        clamp(
          (welding.currentTime - 3) / 6
        );

      const subjectY = 0.48;

      const targetX =
        viewportWidth < 768 ? 0.55 : 0.65;

      const x = Math.min(
        0,
        Math.max(
          viewportWidth - width,
          viewportWidth * targetX -
          width * subjectX
        )
      );

      const y = Math.min(
        0,
        Math.max(
          viewportHeight - height,
          viewportHeight * 0.45 -
          height * subjectY
        )
      );

      welding.style.width = `${width}px`;
      welding.style.height = `${height}px`;

      welding.style.transform =
        `translate3d(${x}px, ${y}px, 0)`;
    };

    // ----------------------------------------
    // VIDEO LAYER VISIBILITY
    // ----------------------------------------

    const showLayer = (
      layer: HTMLElement,
      visible: boolean
    ) => {
      layer.style.visibility = visible
        ? 'visible'
        : 'hidden';
    };

    // ----------------------------------------
    // ORIGINAL WELDING VIDEO
    // ----------------------------------------

    const playWelding = () => {
      if (
        weldingFailed ||
        weldingPending ||
        !welding.paused
      ) {
        return;
      }

      weldingPending = true;

      welding
        .play()
        .then(() => {
          if (
            disposed ||
            reducedMotion ||
            progress >= 0.45
          ) {
            welding.pause();
          }
        })
        .catch(() => {
          // Autoplay may be temporarily blocked.
        })
        .finally(() => {
          weldingPending = false;
        });
    };

    const handleWeldingMetadata = () => {
      if (
        Number.isFinite(welding.duration) &&
        welding.duration > 3
      ) {
        welding.currentTime = 3;
      }
    };

    const handleWeldingTime = () => {
      if (
        progress < 0.45 &&
        !welding.seeking &&
        welding.currentTime >= 8.5
      ) {
        welding.currentTime = 3;
      }
    };

    // ----------------------------------------
    // HELMET REVEAL VIDEO
    // ----------------------------------------

    const prepareReveal = () => {
      if (
        reveal.readyState < 1 ||
        !Number.isFinite(reveal.duration)
      ) {
        return;
      }

      const startTime = Math.min(
        1,
        Math.max(
          0,
          reveal.duration - 0.1
        )
      );

      if (
        !revealStarted &&
        Math.abs(
          reveal.currentTime - startTime
        ) > 0.05
      ) {
        reveal.currentTime = startTime;
      }
    };

    const playReveal = () => {
      if (
        disposed ||
        revealFailed ||
        revealFinished ||
        playbackPending ||
        reveal.readyState < 2 ||
        reveal.seeking
      ) {
        return;
      }

      if (!revealStarted) {
        prepareReveal();

        if (reveal.seeking) {
          return;
        }

        revealStarted = true;
      }

      if (!reveal.paused) {
        return;
      }

      playbackPending = true;

      const generation = revealGeneration;

      reveal
        .play()
        .then(() => {
          if (
            disposed ||
            generation !== revealGeneration ||
            progress < 0.45 ||
            reducedMotion
          ) {
            reveal.pause();
          }
        })
        .catch((error) => {
          console.warn(
            'Helmet reveal playback:',
            error
          );
        })
        .finally(() => {
          playbackPending = false;
        });
    };

    const resetReveal = () => {
      revealGeneration++;

      reveal.pause();

      revealStarted = false;
      revealFinished = false;

      prepareReveal();
    };

    const handleRevealEnded = () => {
      revealFinished = true;
      reveal.pause();
    };

    const handleRevealError = () => {
      revealFailed = true;

      console.error(
        'Unable to load helmet-reveal.mp4'
      );
    };

    const handleWeldingError = () => {
      weldingFailed = true;

      console.error(
        'Unable to load welding.mp4'
      );
    };

    const handlePortraitLoad = () => {
      portraitReady = true;
    };

    const handlePortraitError = () => {
      portraitReady = false;

      console.error(
        'Unable to load face-idle-final.webp'
      );
    };

    // ----------------------------------------
    // HERO CONTENT REVEAL
    // ----------------------------------------

    const updateContent = (
      opacity: number
    ) => {
      const amount = clamp(opacity);

      content.style.opacity =
        String(amount);

      content.style.transform =
        `translate3d(0, ${18 * (1 - amount)
        }px, 0)`;

      const enabled = amount >= 0.95;

      if (enabled !== contentActive) {
        contentActive = enabled;
        setInteractive(enabled);
      }
    };

    // ----------------------------------------
    // MAIN ANIMATION
    // ----------------------------------------

    const update = () => {
      if (disposed) return;

      // Accessibility: reduced motion.

      if (reducedMotion) {
        welding.pause();
        reveal.pause();

        updateEyeTracking(false);

        showLayer(
          welding,
          !portraitReady && !weldingFailed
        );

        showLayer(reveal, false);

        showLayer(
          portrait,
          portraitReady
        );

        updateContent(1);

        return;
      }

      // ======================================
      // STAGE 1 & 2
      // Original video and camera zoom
      // ======================================

      if (
        progress < 0.45 &&
        !weldingFailed
      ) {
        updateEyeTracking(false);

        if (
          revealStarted ||
          revealFinished
        ) {
          resetReveal();
        }

        const zoomProgress = smooth(
          (progress - 0.20) / 0.25
        );

        const zoom =
          1 + 0.35 * zoomProgress;

        positionWeldingVideo(zoom);

        showLayer(welding, true);
        showLayer(reveal, false);
        showLayer(portrait, false);

        playWelding();

        updateContent(0);

        return;
      }

      // ======================================
      // STAGE 3
      // Helmet reveal video
      // ======================================

      const revealReady =
        reveal.readyState >= 2 &&
        !revealFailed &&
        !reveal.seeking;

      if (
        !revealFinished &&
        !revealFailed
      ) {
        updateEyeTracking(false);

        if (
          revealReady ||
          revealStarted
        ) {
          welding.pause();

          showLayer(welding, false);
          showLayer(reveal, true);
          showLayer(portrait, false);

          playReveal();
        } else {
          // Keep the first video visible
          // until the second video is ready.

          showLayer(
            welding,
            !weldingFailed
          );

          showLayer(reveal, false);

          showLayer(
            portrait,
            weldingFailed &&
            portraitReady
          );

          playReveal();
        }

        updateContent(0);

        return;
      }

      // ======================================
      // STAGE 4
      // Final portrait and eye tracking
      // ======================================

      welding.pause();
      reveal.pause();

      if (portraitReady) {
        showLayer(welding, false);
        showLayer(reveal, false);
        showLayer(portrait, true);

        updateEyeTracking(
          revealFinished &&
          !reducedMotion &&
          window.matchMedia(
            '(pointer: fine)'
          ).matches
        );
      } else if (
        !revealFailed &&
        reveal.readyState >= 2
      ) {
        // Keep the last video frame
        // if the portrait is unavailable.

        showLayer(welding, false);
        showLayer(reveal, true);
        showLayer(portrait, false);

        updateEyeTracking(false);
      } else {
        showLayer(
          welding,
          !weldingFailed
        );

        showLayer(reveal, false);
        showLayer(portrait, false);

        updateEyeTracking(false);
      }

      // ======================================
      // STAGE 5
      // Final content reveal: 95–100%
      // ======================================

      const contentOpacity = smooth(
        (progress - 0.95) / 0.05
      );

      updateContent(contentOpacity);
    };

    // ----------------------------------------
    // EVENT LISTENERS
    // ----------------------------------------

    welding.addEventListener(
      'loadedmetadata',
      handleWeldingMetadata
    );

    welding.addEventListener(
      'timeupdate',
      handleWeldingTime
    );

    welding.addEventListener(
      'error',
      handleWeldingError
    );

    reveal.addEventListener(
      'loadedmetadata',
      prepareReveal
    );

    reveal.addEventListener(
      'ended',
      handleRevealEnded
    );

    reveal.addEventListener(
      'error',
      handleRevealError
    );

    portrait.addEventListener(
      'load',
      handlePortraitLoad
    );

    portrait.addEventListener(
      'error',
      handlePortraitError
    );

    if (welding.readyState >= 1) {
      handleWeldingMetadata();
    }

    if (reveal.readyState >= 1) {
      prepareReveal();
    }

    // ----------------------------------------
    // GSAP SCROLLTRIGGER
    // ----------------------------------------

    const mm = gsap.matchMedia();

    mm.add(
      '(prefers-reduced-motion: no-preference)',
      () => {
        reducedMotion = false;

        const trigger = ScrollTrigger.create({
          trigger: pin,

          pin: true,

          pinSpacing: true,

          start: () =>
            `top ${getNavHeight()}px`,

          end: () =>
            `+=${Math.round(
              window.innerHeight * 4
            )}`,

          anticipatePin: 1,

          invalidateOnRefresh: true,

          onUpdate: (self) => {
            progress = self.progress;
          },

          onRefresh: (self) => {
            progress = self.progress;
          },
        });

        progress = trigger.progress;

        return () => {
          trigger.kill();
        };
      }
    );

    mm.add(
      '(prefers-reduced-motion: reduce)',
      () => {
        reducedMotion = true;
        progress = 1;
      }
    );

    // ----------------------------------------
    // ANIMATION LOOP
    // ----------------------------------------

    const tick = () => {
      update();

      rafId =
        window.requestAnimationFrame(tick);
    };

    rafId =
      window.requestAnimationFrame(tick);

    const handleResize = () => {
      updateSize();
      ScrollTrigger.refresh();
    };

    window.addEventListener(
      'resize',
      handleResize
    );

    // ----------------------------------------
    // CLEANUP
    // ----------------------------------------

    return () => {
      disposed = true;

      revealGeneration++;

      window.cancelAnimationFrame(rafId);

      mm.revert();

      welding.pause();
      reveal.pause();

      window.removeEventListener(
        'resize',
        handleResize
      );

      welding.removeEventListener(
        'loadedmetadata',
        handleWeldingMetadata
      );

      welding.removeEventListener(
        'timeupdate',
        handleWeldingTime
      );

      welding.removeEventListener(
        'error',
        handleWeldingError
      );

      reveal.removeEventListener(
        'loadedmetadata',
        prepareReveal
      );

      reveal.removeEventListener(
        'ended',
        handleRevealEnded
      );

      reveal.removeEventListener(
        'error',
        handleRevealError
      );

      portrait.removeEventListener(
        'load',
        handlePortraitLoad
      );

      portrait.removeEventListener(
        'error',
        handlePortraitError
      );
    };
  }, []);

  // ==========================================
  // HERO MARKUP
  // ==========================================

  return (
    <section
      ref={sectionRef}
      aria-label="Prakash Engineering Works welding workshop"
      className="relative w-full bg-blue-950"
    >
      <div
        ref={pinRef}
        className="relative isolate w-full overflow-hidden"
        style={{
          height:
            'calc(100svh - var(--hero-nav-offset, 64px))',

          minHeight: 420,
        }}
      >
        {/* ORIGINAL WELDING VIDEO */}

        <video
          ref={weldingRef}
          src="/workshop/welding.mp4"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute left-0 top-0 h-full w-full max-w-none object-cover"
          style={{
            zIndex: 1,
            transformOrigin: '0 0',
            visibility: 'visible',
          }}
        />

        {/* HELMET REVEAL VIDEO */}

        <video
          ref={revealRef}
          src="/workshop/helmet-reveal.mp4"
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-[70%_50%]"
          style={{
            zIndex: 2,
            visibility: 'hidden',
          }}
        />

        {/* FINAL STATIONARY PORTRAIT */}

        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={portraitRef}
          src="/workshop/face-idle-final.webp"
          alt=""
          aria-hidden="true"
          draggable={false}
          className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[70%_50%]"
          style={{
            zIndex: 3,
            visibility: 'hidden',
          }}
        />

        {/* INTERACTIVE EYE TRACKING */}

        <EyeTracking
          active={eyeTrackingActive}
        />

        {/* FINAL HERO CONTENT */}

        <div className="pointer-events-none relative z-10 mx-auto flex h-full w-full max-w-7xl items-end px-6 pb-10 md:items-center lg:px-10">
          <div
            ref={contentRef}
            aria-hidden={!interactive}
            className="max-w-lg text-white"
            style={{
              opacity: 0,

              transform:
                'translateY(18px)',

              textShadow:
                '0 2px 8px rgba(0,0,0,0.6)',
            }}
          >
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em]">
              Prakash Engineering Works
            </p>

            <h1 className="text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Engineering Excellence.

              <span className="block">
                Built to Last.
              </span>
            </h1>

            <p className="mt-5 max-w-md text-sm leading-relaxed sm:text-base lg:text-lg">
              Precision engineering, expert
              fabrication and roofing solutions
              built for lasting performance.
            </p>

            <div
              className="mt-7 flex flex-wrap gap-4"
              style={{
                pointerEvents: interactive
                  ? 'auto'
                  : 'none',
              }}
            >
              <Link
                href="/contact"
                tabIndex={
                  interactive ? 0 : -1
                }
                className="rounded-lg bg-blue-950 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-blue-900"
              >
                Get a Roof Estimate
              </Link>

              <Link
                href="/projects"
                tabIndex={
                  interactive ? 0 : -1
                }
                className="rounded-lg border border-white px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white hover:text-blue-950"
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
