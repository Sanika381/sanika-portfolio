
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { AnimatePresence, motion } from "framer-motion";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/locomotive-scroll.css";

import AgePreloader from "./components/AgePreloader";
import SectionCard from "./components/SectionCard";
import VisiGuide from "./components/VisiGuide";

import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Experience from "./sections/Experience";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Contact from "./sections/Contact";

import "./App.css";

const RESTORE_DELAY = 480;
const RESTORE_DURATION = 3000;

function easeInOutCubic(t) {
  return t < 0.5
    ? 4 * t * t * t
    : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function clamp(value, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function App() {
  const [loading, setLoading] = useState(true);

  // Section card animation
  const [transformProgress, setTransformProgress] = useState(0);
  const [exitProgress, setExitProgress] = useState(0);

  // PostgreSQL animation state
  const [postgresDropped, setPostgresDropped] = useState(false);
  const [convertPulseKey, setConvertPulseKey] = useState(0);

  // PostgreSQL restore animation state
  const [isRestoring, setIsRestoring] = useState(false);
  const [returnHex, setReturnHex] = useState(null);

  const locoScrollRef = useRef(null);
  const returnHexRef = useRef(null);

  const restoreDelayRef = useRef(null);
  const restoreRafRef = useRef(null);

  const isRestoringRef = useRef(false);

  const handleComplete = useCallback(() => {
    setLoading(false);
  }, []);

  // =====================================
  // LOCOMOTIVE SCROLL INITIALIZATION
  // =====================================

  useEffect(() => {
    if (loading) return;

    const scroll = new LocomotiveScroll({
      lenisOptions: {
        lerp: 0.085,
        duration: 1.35,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
      },
    });

    locoScrollRef.current = scroll;

    return () => {
      scroll.destroy();
      locoScrollRef.current = null;
    };
  }, [loading]);

  // =====================================
  // UPDATE LOCOMOTIVE SCROLL DIMENSIONS
  // =====================================

  useEffect(() => {
    if (loading) return;

    locoScrollRef.current?.resize();
  }, [loading, postgresDropped]);

  // =====================================
  // SCROLL TO TARGET
  // =====================================

  const scrollToTarget = useCallback((target, options = {}) => {
    if (locoScrollRef.current) {
      locoScrollRef.current.scrollTo(target, {
        duration: 1.35,
        ...options,
      });

      return;
    }

    const element =
      typeof target === "string"
        ? document.querySelector(target)
        : target;

    element?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, []);

  // =====================================
  // PROGRESSIVE SECTION TRANSFORMATION
  // =====================================

  useEffect(() => {
    if (loading) return;

    let frameId = null;

    const updateSectionProgress = () => {
      if (frameId !== null) return;

      frameId = requestAnimationFrame(() => {
        frameId = null;

        // Start the transformation when Contact begins entering
        // the viewport, not while the user is still reading Projects.
        const contactAnchor = document.querySelector(
          "[data-contact-anchor]"
        );

        if (!contactAnchor) return;

        const rect = contactAnchor.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        const distanceScrolled = vh - rect.top;

        // Complete the 4-card conversion right as Contact reaches ~52% of the
        // viewport—synchronized with Contact ("AVAILABLE FOR GOOD CONVERSATIONS")
        // rising from the bottom.
        const transformDistance = Math.max(360, Math.round(vh * 0.52));
        const holdDistance = Math.round(vh * 0.16);
        const exitDistance = Math.max(300, Math.round(vh * 0.42));

        const nextTransformProgress = clamp(
          distanceScrolled / transformDistance
        );

        const nextExitProgress = clamp(
          (distanceScrolled - transformDistance - holdDistance) / exitDistance
        );

        setTransformProgress(nextTransformProgress);
        setExitProgress(nextExitProgress);
      });
    };

    window.addEventListener("scroll", updateSectionProgress, {
      passive: true,
    });
    window.addEventListener("resize", updateSectionProgress);

    updateSectionProgress();

    return () => {
      window.removeEventListener("scroll", updateSectionProgress);
      window.removeEventListener("resize", updateSectionProgress);

      if (frameId !== null) {
        cancelAnimationFrame(frameId);
      }
    };
  }, [loading]);

  // =====================================
  // POSTGRES RESTORE COMPLETE
  // =====================================

  const handleRestoreComplete = useCallback(() => {
    if (restoreRafRef.current) {
      cancelAnimationFrame(restoreRafRef.current);
      restoreRafRef.current = null;
    }

    if (restoreDelayRef.current) {
      clearTimeout(restoreDelayRef.current);
      restoreDelayRef.current = null;
    }

    isRestoringRef.current = false;

    setReturnHex(null);
    setIsRestoring(false);
    setPostgresDropped(false);
    setConvertPulseKey(0);
  }, []);

  // =====================================
  // POSTGRES RESTORE ANIMATION
  // =====================================

  const handleRestorePostgres = useCallback(() => {
    if (!postgresDropped || isRestoringRef.current) {
      return;
    }

    const table =
      document.querySelector(".projects-seam-badge") ||
      document.querySelector(".projects-seam") ||
      document.querySelector(".prj-table-morph");
    const target = document.querySelector("#skl-postgres");

    if (!table || !target) {
      handleRestoreComplete();
      return;
    }

    const sourceRect = table.getBoundingClientRect();
    const targetRect = target.getBoundingClientRect();

    const startX =
      sourceRect.left + sourceRect.width / 2;

    const startY =
      sourceRect.top + sourceRect.height / 2;

    const hexSize = Math.max(
      34,
      Math.min(targetRect.width, targetRect.height)
    );

    isRestoringRef.current = true;
    setIsRestoring(true);

    setReturnHex({
      x: startX,
      y: startY,
      size: hexSize,
    });

    restoreDelayRef.current = window.setTimeout(() => {
      const hexElement = returnHexRef.current;

      if (!hexElement) {
        handleRestoreComplete();
        return;
      }

      const animationStart = performance.now();

      const animateReturn = (now) => {
        const targetElement =
          document.querySelector("#skl-postgres");

        if (!targetElement || !returnHexRef.current) {
          handleRestoreComplete();
          return;
        }

        const currentTargetRect =
          targetElement.getBoundingClientRect();

        const targetX =
          currentTargetRect.left +
          currentTargetRect.width / 2;

        const targetY =
          currentTargetRect.top +
          currentTargetRect.height / 2;

        const elapsed = now - animationStart;

        const progress = Math.min(
          elapsed / RESTORE_DURATION,
          1
        );

        const easedProgress = easeInOutCubic(progress);

        const currentX =
          startX + (targetX - startX) * easedProgress;

        const currentY =
          startY + (targetY - startY) * easedProgress;

        const rotation = -360 * easedProgress;
        const scale = 1 - 0.1 * easedProgress;

        hexElement.style.left = `${currentX}px`;
        hexElement.style.top = `${currentY}px`;

        hexElement.style.transform = `
          translate(-50%, -50%)
          rotate(${rotation}deg)
          scale(${scale})
        `;

        if (progress < 1) {
          restoreRafRef.current =
            requestAnimationFrame(animateReturn);
        } else {
          handleRestoreComplete();
        }
      };

      restoreRafRef.current =
        requestAnimationFrame(animateReturn);
    }, RESTORE_DELAY);
  }, [
    postgresDropped,
    handleRestoreComplete,
  ]);

  // =====================================
  // RESTORE POSTGRES WHEN SCROLLING UP
  // =====================================

  useEffect(() => {
    // Never restore while in Contact / SectionCard mode—only restore
    // once the user scrolls back up past Projects into the Skills section.
    if (!postgresDropped || isRestoring || transformProgress > 0) return;

    let previousScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const scrollingUp = currentScrollY < previousScrollY;
      previousScrollY = currentScrollY;

      if (!scrollingUp) return;

      const skillsSpacer = document.querySelector('[data-section-spacer="skills"]');
      const postgresSlot = document.querySelector("#skl-postgres");
      if (!skillsSpacer || !postgresSlot) return;

      const spacerRect = skillsSpacer.getBoundingClientRect();
      const pgRect = postgresSlot.getBoundingClientRect();
      const triggerLine = window.innerHeight * 0.55;

      // Only restore once Skills (in normal document flow) has scrolled back
      // into view and the Postgres socket itself is visible again.
      if (
        spacerRect.top < triggerLine &&
        spacerRect.bottom > triggerLine &&
        pgRect.bottom > 60
      ) {
        handleRestorePostgres();
      }
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [
    postgresDropped,
    isRestoring,
    transformProgress,
    handleRestorePostgres,
  ]);

  // =====================================
  // POSTGRES DROP
  // =====================================

  const handlePostgresDrop = useCallback(
    (shouldScroll = true) => {
      setPostgresDropped(true);

      setConvertPulseKey((key) => key + 1);

      if (shouldScroll) {
        window.setTimeout(() => {
          scrollToTarget("#projects", {
            duration: 1.35,
          });
        }, 100);
      }
    },
    [scrollToTarget]
  );

  // =====================================
  // CLEANUP
  // =====================================

  useEffect(() => {
    return () => {
      if (restoreDelayRef.current) {
        clearTimeout(restoreDelayRef.current);
      }

      if (restoreRafRef.current) {
        cancelAnimationFrame(restoreRafRef.current);
      }

    };
  }, []);

  // =====================================
  // RENDER
  // =====================================

  return (
    <>
      <AnimatePresence>
        {loading && (
          <AgePreloader onComplete={handleComplete} />
        )}
      </AnimatePresence>

      {!loading && (
        <motion.main
          className="portfolio"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7 }}
        >
          <Navbar />

          <Hero />

          {/* =================================
              PROGRESSIVE SECTION TRANSFORMATION
          ================================= */}

          <div className="section-card-sequence">

            {/* CARD 01 — ABOUT */}

            <SectionCard
              index={0}
              name="about"
              transformProgress={transformProgress}
              exitProgress={exitProgress}
              onCardClick={scrollToTarget}
            >
              <About />
            </SectionCard>

            {/* CARD 02 — EXPERIENCE */}

            <SectionCard
              index={1}
              name="experience"
              transformProgress={transformProgress}
              exitProgress={exitProgress}
              onCardClick={scrollToTarget}
            >
              <Experience />
            </SectionCard>

            {/* CARD 03 — SKILLS */}

            <SectionCard
              index={2}
              name="skills"
              transformProgress={transformProgress}
              exitProgress={exitProgress}
              onCardClick={scrollToTarget}
            >
              <Skills
                postgresDropped={postgresDropped}
                isRestoring={isRestoring}
                isCardMode={transformProgress >= 1}
                onPostgresDrop={handlePostgresDrop}
                onRestorePostgres={handleRestorePostgres}
                onScrollTo={scrollToTarget}
              />
            </SectionCard>

            {/* CARD 04 — PROJECTS */}

            <SectionCard
              index={3}
              name="projects"
              transformProgress={transformProgress}
              exitProgress={exitProgress}
              onCardClick={scrollToTarget}
            >
              <Projects
                postgresDropped={postgresDropped}
                convertPulseKey={convertPulseKey}
                isRestoring={isRestoring}
                onRestorePostgres={handleRestorePostgres}
                onScrollTo={scrollToTarget}
              />
            </SectionCard>

          </div>

          {/* =================================
              FINAL CONTACT SECTION
          ================================= */}

          <div data-contact-anchor>
            <Contact />
          </div>

          <VisiGuide
            postgresDropped={postgresDropped}
            isRestoring={isRestoring}
          />

          {/* =================================
              POSTGRES RETURNING HEXAGON
          ================================= */}

          {returnHex && (
            <div
              ref={returnHexRef}
              className="postgres-return-hex"
              style={{
                "--hex-size": `${returnHex.size}px`,
                left: `${returnHex.x}px`,
                top: `${returnHex.y}px`,
              }}
              aria-hidden="true"
            >
              <span>POSTGRES</span>
            </div>
          )}

        </motion.main>
      )}
    </>
  );
}

export default App;
