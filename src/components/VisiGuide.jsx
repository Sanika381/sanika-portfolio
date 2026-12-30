import { Component, useEffect, useRef, useState } from "react";
import { Visi, createVisi } from "visi-react";
import "./VisiGuide.css";

const SECTION_REACTIONS = [
    {
        id: "home",
        tag: "00 · INTRO",
        feeling: "warm",
        accent: "soft-nod",
        message: "Hi! I'm Sanika — scroll around or click me.",
    },
    {
        id: "about",
        tag: "01 · ABOUT",
        feeling: "calm",
        accent: "soft-nod",
        message: "Sanika designs reliable backends & AI.",
    },
    {
        id: "experience",
        tag: "02 · WORK",
        feeling: "curious",
        accent: "tilt",
        message: "Node.js, TypeScript, Postgres & AWS.",
    },
    {
        id: "skills",
        tag: "03 · STACK",
        feeling: "curious",
        accent: "glance",
        message: "Try Load skills — or drop Postgres ↘",
    },
    {
        id: "projects",
        tag: "04 · CASES",
        feeling: "delighted",
        accent: "soft-nod",
        message: "Select any row to inspect the build.",
    },
    {
        id: "contact",
        tag: "05 · HELLO",
        feeling: "warm",
        accent: "soft-nod",
        message: "Have a project in mind? Say hello!",
    },
];

const CLICK_MOODS = [
    { feeling: "delighted", accent: "soft-nod", message: "Glad you're exploring Sanika's work!" },
    { feeling: "curious", accent: "tilt", message: "Click Postgres in Skills for a surprise." },
    { feeling: "warm", accent: "soft-nod", message: "Everything here runs on clean craft." },
    { feeling: "calm", accent: "glance", message: "Following your cursor around the page." },
];

class VisiBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="visi-fallback" aria-hidden="true">
                    <span className="visi-fallback-eyes">
                        <i />
                        <i />
                    </span>
                </div>
            );
        }
        return this.props.children;
    }
}

export default function VisiGuide({ postgresDropped, isRestoring }) {
    const [visi] = useState(() =>
        createVisi({
            head: {
                from: "big",
                width: 0.95,
                height: 0.92,
                roundness: 0.58,
            },
            body: "taper",
            restingMood: "warm",
            spikiness: 0.2,
            expressiveness: 0.9,
            followPointer: true,
            eyes: {
                size: 1.12,
                spacing: 0.96,
                colour: "#FFFFFF",
            },
            colours: {
                tint: "#003440",
                feelings: {
                    calm: ["#5BA6B3", "#003440", "#001E25"],
                    warm: ["#7AC2CE", "#0A5C6B", "#002B35"],
                    curious: ["#8BD3DF", "#0F6C7D", "#003440"],
                    delighted: ["#A4E5EE", "#147E91", "#003440"],
                    startled: ["#F0E8D2", "#0B5563", "#00222A"],
                },
            },
        })
    );

    const [minimized, setMinimized] = useState(false);
    const [bubbleOpen, setBubbleOpen] = useState(true);
    const [tag, setTag] = useState("00 · INTRO");
    const [message, setMessage] = useState("Hi! I'm Visi — scroll around or click me.");
    const clickIdxRef = useRef(0);
    const prevDroppedRef = useRef(postgresDropped);
    const prevRestoringRef = useRef(isRestoring);

    // Observe active portfolio section
    useEffect(() => {
        const observers = [];

        SECTION_REACTIONS.forEach((sec) => {
            const el = document.getElementById(sec.id);
            if (!el) return;

            const io = new IntersectionObserver(
                ([entry]) => {
                    if (!entry.isIntersecting) return;
                    setTag(sec.tag);
                    setMessage(sec.message);
                    visi.listen();
                    visi.feel(sec.feeling, { over: 0.65 });
                    try {
                        visi.accent(sec.accent, { size: 0.9 });
                    } catch {
                        // Ignore if activity transitions concurrently
                    }
                },
                { threshold: 0.3 }
            );
            io.observe(el);
            observers.push(io);
        });

        return () => observers.forEach((io) => io.disconnect());
    }, [visi]);

    // React to Postgres dropping into Projects table
    useEffect(() => {
        const wasDropped = prevDroppedRef.current;
        prevDroppedRef.current = postgresDropped;

        if (!wasDropped && postgresDropped) {
            setTag("04 · CONVERTED");
            setMessage("Postgres forged the Projects table!");
            setBubbleOpen(true);
            visi.listen();
            visi.feel("startled", { over: 0.25 });

            const timer = window.setTimeout(() => {
                visi.speak();
                visi.feel("delighted", { over: 0.45, hold: 3.2 });
                try {
                    visi.accent("hard-nod", { size: 1.1 });
                } catch {
                    // Safe guard
                }
            }, 340);

            const settle = window.setTimeout(() => {
                visi.listen();
            }, 1400);

            return () => {
                window.clearTimeout(timer);
                window.clearTimeout(settle);
            };
        }
    }, [postgresDropped, visi]);

    // React to Postgres restoring back to honeycomb
    useEffect(() => {
        const wasRestoring = prevRestoringRef.current;
        prevRestoringRef.current = isRestoring;

        if (!wasRestoring && isRestoring) {
            setTag("03 · RESTORE");
            setMessage("Returning Postgres to the honeycomb…");
            setBubbleOpen(true);
            visi.listen();
            visi.feel("curious", { over: 0.4, hold: 2.6 });
            try {
                visi.accent("tilt");
            } catch {
                // Safe guard
            }
        }
    }, [isRestoring, visi]);

    const handleAvatarClick = () => {
        const mood = CLICK_MOODS[clickIdxRef.current % CLICK_MOODS.length];
        clickIdxRef.current += 1;
        setTag("SANIKA · LIVE");
        setMessage(mood.message);
        setBubbleOpen(true);
        visi.listen();
        visi.feel(mood.feeling, { over: 0.45, hold: 3 });
        try {
            visi.accent(mood.accent, { size: 1.05 });
        } catch {
            // Safe guard
        }
    };

    if (minimized) {
        return (
            <button
                type="button"
                className="visi-pill"
                onClick={() => {
                    setMinimized(false);
                    setBubbleOpen(true);
                    visi.listen();
                    visi.feel("warm", { hold: 2 });
                }}
                aria-label="Open Visi character guide"
            >
                <span className="visi-pill-dot" />
                <span>SANIKA</span>
            </button>
        );
    }

    return (
        <aside className="visi-dock" aria-label="Visi interactive character">
            {bubbleOpen && (
                <div className="visi-bubble">
                    <div className="visi-bubble-head">
                        <span className="visi-bubble-tag">{tag}</span>
                        <button
                            type="button"
                            className="visi-bubble-close"
                            onClick={() => setBubbleOpen(false)}
                            aria-label="Hide message"
                        >
                            ×
                        </button>
                    </div>
                    <p className="visi-bubble-msg">{message}</p>
                </div>
            )}

            <div className="visi-avatar-wrap">
                <button
                    type="button"
                    className="visi-minimize"
                    onClick={() => setMinimized(true)}
                    aria-label="Minimize Visi character"
                    title="Minimize Visi"
                >
                    –
                </button>
                <button
                    type="button"
                    className="visi-avatar-btn"
                    onClick={handleAvatarClick}
                    aria-label="Interact with Visi character"
                >
                    <VisiBoundary>
                        <Visi
                            visi={visi}
                            framing="bust"
                            className="visi-canvas"
                            label="Visi interactive portfolio character"
                        />
                    </VisiBoundary>
                </button>
            </div>
        </aside>
    );
}
