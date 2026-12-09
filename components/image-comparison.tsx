"use client";

import Image from "next/image";
import {
    useRef,
    useState,
    type PointerEvent,
    type KeyboardEvent,
} from "react";

interface ImageComparisonProps {
    blueprint: string;
    reality: string;
    blueprintAlt: string;
    realityAlt: string;
    reference?: string;
    initialPosition?: number;
}

export default function ImageComparison({
    blueprint,
    reality,
    blueprintAlt,
    realityAlt,
    initialPosition = 50,
}: ImageComparisonProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const pointerRef = useRef<number | null>(null);

    const [position, setPosition] = useState(initialPosition);
    const [dragging, setDragging] = useState(false);

    function updatePosition(value: number) {
        setPosition(Math.max(0, Math.min(100, value)));
    }

    function updateFromPointer(clientX: number) {
        const container = containerRef.current;

        if (!container) return;

        const rect = container.getBoundingClientRect();

        if (!rect.width) return;

        updatePosition(
            ((clientX - rect.left) / rect.width) * 100
        );
    }

    function handlePointerDown(
        event: PointerEvent<HTMLDivElement>
    ) {
        if (
            pointerRef.current !== null ||
            (event.pointerType === "mouse" && event.button !== 0)
        ) {
            return;
        }

        pointerRef.current = event.pointerId;

        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.focus({ preventScroll: true });

        setDragging(true);
        updateFromPointer(event.clientX);
    }

    function handlePointerMove(
        event: PointerEvent<HTMLDivElement>
    ) {
        if (pointerRef.current !== event.pointerId) return;

        updateFromPointer(event.clientX);
    }

    function handlePointerEnd(
        event: PointerEvent<HTMLDivElement>
    ) {
        if (pointerRef.current !== event.pointerId) return;

        pointerRef.current = null;
        setDragging(false);

        if (
            event.currentTarget.hasPointerCapture(event.pointerId)
        ) {
            event.currentTarget.releasePointerCapture(
                event.pointerId
            );
        }
    }

    function handleKeyboard(
        event: KeyboardEvent<HTMLDivElement>
    ) {
        switch (event.key) {
            case "ArrowLeft":
                updatePosition(position - 5);
                break;

            case "ArrowRight":
                updatePosition(position + 5);
                break;

            case "Home":
                updatePosition(0);
                break;

            case "End":
                updatePosition(100);
                break;

            default:
                return;
        }

        event.preventDefault();
    }

    return (
        <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Blueprint and reality comparison"
            aria-orientation="horizontal"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(position)}
            aria-valuetext={`${Math.round(position)}% reality revealed`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onLostPointerCapture={() => {
                pointerRef.current = null;
                setDragging(false);
            }}
            onKeyDown={handleKeyboard}
            onDragStart={(event) => event.preventDefault()}
            className={`relative isolate mx-auto aspect-[16/9] w-full max-w-[1066px] touch-pan-y select-none overflow-hidden bg-[#e0f1fb] outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${dragging ? "cursor-grabbing" : "cursor-ew-resize"
                }`}
        >
            {/* Blueprint image */}

            <div className="pointer-events-none absolute inset-0">
                <Image
                    src={blueprint}
                    alt={blueprintAlt}
                    fill
                    unoptimized
                    draggable={false}
                    sizes="(max-width: 1066px) 100vw, 1066px"
                    className="object-contain object-center"
                />
            </div>

            {/* Reality image */}

            <div
                style={{
                    clipPath: `inset(0 ${100 - position}% 0 0)`,
                }}
                className="pointer-events-none absolute inset-0"
            >
                <Image
                    src={reality}
                    alt={realityAlt}
                    fill
                    unoptimized
                    draggable={false}
                    sizes="(max-width: 1066px) 100vw, 1066px"
                    className="object-contain object-center"
                />
            </div>

            {/* Thin white divider */}

            <div
                style={{
                    left: `${position}%`,
                }}
                className="pointer-events-none absolute inset-y-0 z-20 w-[3px] -translate-x-1/2 bg-white"
            />

            {/* Minimal slider handle */}

            <div
                style={{
                    left: `clamp(18px, ${position}%, calc(100% - 18px))`,
                }}
                className="pointer-events-none absolute top-1/2 z-30 -translate-x-1/2 -translate-y-1/2"
            >
                <div className="flex h-[36px] w-[36px] items-center justify-center rounded-full bg-white">
                    <svg
                        width="23"
                        height="18"
                        viewBox="0 0 24 20"
                        fill="none"
                        stroke="#0b1d35"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path d="M9 5L4 10L9 15" />
                        <path d="M15 5L20 10L15 15" />
                    </svg>
                </div>
            </div>
        </div>
    );
}