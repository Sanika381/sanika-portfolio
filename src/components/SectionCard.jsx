

import { useLayoutEffect, useRef, useState } from "react";

const CARD_TOP = 18;
const CARD_HEIGHT = 148;
const CARD_GAP = 12;
const EXIT_DISTANCE = 260;

const CARD_META = {
    about: {
        num: "01",
        tag: "SYSTEM PROFILE",
        title: "Behind the System.",
        subtitle: "Full-Stack Developer · India",
        href: "#about",
    },
    experience: {
        num: "02",
        tag: "CAREER JOURNEY",
        title: "Building through experience.",
        subtitle: "Jr. Backend Dev · 2 Roles",
        href: "#experience",
    },
    skills: {
        num: "03",
        tag: "MY EXPERTISE",
        title: "Everything I can run.",
        subtitle: "36 Skills · Interactive Hex Tree",
        href: "#skills",
    },
    projects: {
        num: "04",
        tag: "CASE STUDIES",
        title: "Selected Work Table.",
        subtitle: "5 Systems · Architecture & Code",
        href: "#projects",
    },
};

const clamp = (value) => Math.min(1, Math.max(0, value));

const lerp = (start, end, progress) =>
    start + (end - start) * progress;

const smoothstep = (t) => t * t * (3 - 2 * t);

export default function SectionCard({
    children,
    index,
    name,
    transformProgress = 0,
    exitProgress = 0,
    onCardClick,
}) {
    const spacerRef = useRef(null);
    const contentRef = useRef(null);

    const [sectionHeight, setSectionHeight] = useState(0);
    const [originRect, setOriginRect] = useState(null);

    const progress = clamp(transformProgress);
    const exit = clamp(exitProgress);

    const isMorphing = progress > 0;
    const isProjectsCard = index === 3;

    /*
     * Capture the original section geometry BEFORE switching
     * the section to position: fixed.
     *
     * This geometry remains unchanged throughout the animation.
     */
    useLayoutEffect(() => {
        if (progress > 0 && !originRect) {
            const element = contentRef.current;

            if (!element) return;

            const rect = element.getBoundingClientRect();

            setOriginRect({
                top: rect.top,
                left: rect.left,
                width: rect.width,
                height: rect.height,
            });
        }

        // Reset after the reverse animation is completely finished.
        if (progress === 0 && originRect) {
            setOriginRect(null);
        }
    }, [progress, originRect]);

    /*
     * Measure the original section height while it is still
     * in normal document flow.
     *
     * Freeze this height during the transformation so the
     * document does not collapse.
     */
    useLayoutEffect(() => {
        const content = contentRef.current;

        if (!content || isMorphing) return;

        const measure = () => {
            if (contentRef.current) {
                setSectionHeight(contentRef.current.offsetHeight);
            }
        };

        measure();

        const observer = new ResizeObserver(measure);
        observer.observe(content);

        return () => observer.disconnect();
    }, [isMorphing]);

    const viewportWidth =
        typeof window !== "undefined" ? window.innerWidth : 1200;

    const isMobile = viewportWidth <= 720;

    const cols = isMobile ? 2 : 4;
    const col = index % cols;
    const row = isMobile ? Math.floor(index / cols) : 0;

    const cardHeight = isMobile ? 96 : CARD_HEIGHT;
    const gap = isMobile ? 8 : CARD_GAP;

    const cardWidth = Math.max(
        0,
        (viewportWidth - gap * (cols + 1)) / cols
    );

    const cardLeft = gap + col * (cardWidth + gap);
    const targetTop = CARD_TOP + row * (cardHeight + gap);

    /*
     * The card becomes fixed only after its original geometry
     * has been captured.
     */
    const isFixed = isMorphing && originRect !== null;

    const t = smoothstep(progress);
    const exitT = smoothstep(exit);

    let top = 0;
    let left = 0;
    let width = "100%";
    let height = "auto";

    let cardOpacity = 1;
    let innerScale = 1;

    if (isFixed) {
        // Same interpolation is used while scrolling down and up.
        top = lerp(originRect.top, targetTop, t);
        left = lerp(originRect.left, cardLeft, t);

        width = lerp(originRect.width, cardWidth, t);
        height = lerp(originRect.height, cardHeight, t);

        // Move the complete card stack upward to reveal Contact.
        top -= exitT * EXIT_DISTANCE;

        cardOpacity = 1 - exitT;

        /*
         * Keep the Projects content at its original width while
         * its outer container shrinks.
         *
         * This prevents its layout from reflowing during reverse
         * scrolling.
         */
        if (isProjectsCard) {
            innerScale = width / Math.max(originRect.width, 1);
        }
    }

    const meta = CARD_META[name] ?? {
        num: `0${index + 1}`,
        tag: name.toUpperCase(),
        title: name,
        subtitle: "",
        href: `#${name}`,
    };

    /*
     * Crossfade between original section content and card summary.
     * Both values are derived from the same progress.
     */
    const summaryOpacity = isFixed
        ? clamp((progress - 0.15) / 0.55)
        : 0;

    const fullContentOpacity = isFixed
        ? 1 - clamp((progress - 0.45) / 0.35)
        : 1;

    return (
        <div
            ref={spacerRef}
            className="section-card-spacer"
            data-section-spacer={name}
            style={{
                height:
                    isMorphing && sectionHeight
                        ? `${sectionHeight}px`
                        : undefined,
            }}
        >
            <div
                ref={contentRef}
                className="section-card-content"
                data-section-card={name}
                style={{
                    position: isFixed ? "fixed" : "relative",

                    top,
                    left,
                    width,
                    height,

                    opacity: isFixed ? cardOpacity : 1,

                    borderRadius: isFixed ? t * 12 : 0,

                    zIndex: isFixed ? 80 + index : "auto",

                    transformOrigin: "top left",

                    overflow: isFixed ? "hidden" : "visible",

                    boxSizing: "border-box",

                    background: isFixed
                        ? "#F8F7F1"
                        : "#E5E4DB",

                    boxShadow: isFixed
                        ? `0 16px 38px rgba(0, 32, 40, ${t * 0.14})`
                        : "none",

                    border: isFixed
                        ? `1px solid rgba(0, 52, 64, ${t * 0.24})`
                        : "none",

                    pointerEvents:
                        isFixed && exit >= 1 ? "none" : "auto",
                }}
            >
                {/* Original section content */}
                <div
                    className="section-card-full"
                    style={{
                        width:
                            isFixed && isProjectsCard
                                ? `${originRect.width}px`
                                : "100%",

                        opacity: fullContentOpacity,

                        transformOrigin: "top left",

                        transform:
                            isFixed && isProjectsCard
                                ? `scale(${innerScale})`
                                : undefined,

                        pointerEvents: isFixed ? "none" : "auto",
                    }}
                >
                    {children}
                </div>

                {/* Compact card summary */}
                {isFixed && (
                    <button
                        type="button"
                        className="section-card-summary"
                        style={{
                            opacity: summaryOpacity,
                        }}
                        onClick={() => onCardClick?.(meta.href)}
                        aria-label={`Jump to ${meta.title}`}
                    >
                        <div className="section-card-summary-top">
                            <span className="section-card-summary-num">
                                {meta.num}
                            </span>

                            <span className="section-card-summary-tag">
                                {meta.tag}
                            </span>

                            <span
                                className="section-card-summary-arrow"
                                aria-hidden="true"
                            >
                                ↗
                            </span>
                        </div>

                        <h3 className="section-card-summary-title">
                            {meta.title}
                        </h3>

                        <p className="section-card-summary-sub">
                            {meta.subtitle}
                        </p>
                    </button>
                )}
            </div>
        </div>
    );
}
