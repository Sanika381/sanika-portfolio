import {
    memo,
    useCallback,
    useEffect,
    useMemo,
    useRef,
    useState,
    useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import "./Skills.css";

// =====================================
// SKILL DISCIPLINES & CAPABILITIES
// =====================================

const SKILL_DOMAINS = [
    {
        id: "backend",
        num: "01",
        code: "API",
        title: "Backend & APIs",
        items: [
            { id: "node", label: "Node.js", short: "Node.js", points: 5, shipped: true },
            { id: "express", label: "Express.js", short: "Express", points: 5, shipped: true },
            { id: "rest", label: "REST APIs", short: "REST APIs", points: 5, shipped: true },
            { id: "graphql", label: "GraphQL", short: "GraphQL", points: 4, shipped: true },
            { id: "webhooks", label: "Webhooks", short: "Webhooks", points: 4, shipped: true },
            { id: "ext-api", label: "External API Integration", short: "External APIs", points: 5, shipped: true },
        ],
    },
    {
        id: "web",
        num: "02",
        code: "WEB",
        title: "Web & Tooling",
        items: [
            { id: "ts", label: "TypeScript", short: "TypeScript", points: 5, shipped: true },
            { id: "js", label: "JavaScript", short: "JavaScript", points: 5, shipped: true },
            { id: "nextjs", label: "Next.js", short: "Next.js", points: 5, shipped: true },
            { id: "git", label: "Git", short: "Git", points: 5, shipped: true },
            { id: "github", label: "GitHub", short: "GitHub", points: 5, shipped: true },
            { id: "angular", label: "Angular", short: "Angular", points: 2, shipped: false },
        ],
    },
    {
        id: "ai",
        num: "03",
        code: "AI",
        title: "AI & Retrieval",
        items: [
            { id: "rag", label: "RAG · Retrieval-Augmented Generation", short: "RAG", points: 4, shipped: true },
            { id: "langchain", label: "LangChain", short: "LangChain", points: 4, shipped: true },
            { id: "langgraph", label: "LangGraph", short: "LangGraph", points: 4, shipped: true },
            { id: "embeddings", label: "Embeddings", short: "Embeddings", points: 4, shipped: true },
            { id: "vector", label: "Vector Search", short: "Vector Search", points: 4, shipped: true },
            { id: "finetune", label: "Fine-tuning", short: "Fine-tune", points: 2, shipped: false },
        ],
    },
    {
        id: "data",
        num: "04",
        code: "DATA",
        title: "Data & ORM",
        items: [
            { id: "postgres", label: "PostgreSQL", short: "Postgres", points: 5, shipped: true },
            { id: "mongodb", label: "MongoDB", short: "MongoDB", points: 5, shipped: true },
            { id: "redis", label: "Redis", short: "Redis", points: 5, shipped: true },
            { id: "prisma", label: "Prisma", short: "Prisma", points: 5, shipped: true },
            { id: "sequelize", label: "Sequelize", short: "Sequelize", points: 5, shipped: true },
            { id: "python", label: "Python", short: "Python", points: 2, shipped: false },
        ],
    },
    {
        id: "cloud",
        num: "05",
        code: "OPS",
        title: "AWS & Cloud",
        items: [
            { id: "aws", label: "AWS · Amazon Web Services", short: "AWS", points: 5, shipped: true },
            { id: "s3", label: "Amazon S3", short: "AWS S3", points: 5, shipped: true },
            { id: "lambda", label: "AWS Lambda", short: "Lambda", points: 4, shipped: true },
            { id: "sqs", label: "Amazon SQS", short: "AWS SQS", points: 4, shipped: true },
            { id: "sns", label: "Amazon SNS", short: "AWS SNS", points: 4, shipped: true },
            { id: "cloudfront", label: "Amazon CloudFront", short: "CloudFront", points: 4, shipped: true },
        ],
    },
    {
        id: "arch",
        num: "06",
        code: "SYS",
        title: "Architecture & Auth",
        items: [
            { id: "sysdesign", label: "System Design", short: "System Design", points: 5, shipped: true },
            { id: "microservices", label: "Microservices", short: "Micro-\nservices", points: 5, shipped: true },
            { id: "auth", label: "Authentication", short: "Auth", points: 5, shipped: true },
            { id: "jwt", label: "JWT", short: "JWT", points: 5, shipped: true },
            { id: "oauth", label: "OAuth", short: "OAuth", points: 4, shipped: true },
            { id: "ai-sys", label: "AI Systems & Agents", short: "AI Systems", points: 2, shipped: false },
        ],
    },
];

const TOTAL_POINTS = SKILL_DOMAINS.reduce(
    (sum, domain) => sum + domain.items.reduce((acc, item) => acc + item.points, 0),
    0
);

const COPY = {
    labelNum: "03",
    labelText: "MY EXPERTISE",
    headingLead: "EVERYTHING I",
    headingAccent: "CAN RUN.",
    intro: "Each capability is worth up to five points. A cell opens once a neighbour in its discipline has one. Skills with a blue border are the ones I am actively learning.",
    pointsLeft: "skill points left",
    hint: "Click a cell to spend a point · right-click to refund",
    hintTouch: "Tap a cell to spend a point · press and hold to refund",
    hintKeys: "Arrow keys move · Enter spends a point · Backspace refunds · Esc hides the card",
    load: "Load\nskills",
    loadLabel: "Load skills",
    replay: "Replay",
    running: "Filling…",
    clear: "Clear",
    next: "Next",
    left: "left",
    maxed: "Maxed · 5/5",
    shipped: "shipped in production",
    building: "in build",
    emptyHead: "Unfilled slot",
    emptyBody: "Room to grow. Nothing here yet.",
    board: "Skill tree",
};

// =====================================
// HEXAGON GEOMETRY HELPERS
// =====================================

const round2 = (n) => Math.round(100 * n) / 100;

const axialToPixel = (q, r) => ({
    x: round2(62 * Math.sqrt(3) * (q + r / 2)),
    y: round2(93 * r),
});

const polar = (radius, angleDeg) => ({
    x: round2(radius * Math.cos((angleDeg * Math.PI) / 180)),
    y: round2(-radius * Math.sin((angleDeg * Math.PI) / 180)),
});

function hexPolygon(radius) {
    return Array.from({ length: 6 }, (_, i) => {
        const angle = ((60 * i - 30) * Math.PI) / 180;
        return `${round2(radius * Math.cos(angle))},${round2(radius * Math.sin(angle))}`;
    }).join(" ");
}

const AXIAL_DIRS = [
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, 0],
    [-1, 1],
    [0, 1],
];

const RADIAL_SLOTS = (() => {
    const slots = [];
    for (let unit = 0; unit < 6; unit++) {
        const [dq, dr] = AXIAL_DIRS[unit];
        const [sq, sr] = AXIAL_DIRS[(unit + 2) % 6];
        for (let ring = 1; ring <= 3; ring++) {
            for (let step = 0; step < ring; step++) {
                const q = dq * ring + sq * step;
                const r = dr * ring + sr * step;
                slots.push({ q, r, unit, ...axialToPixel(q, r) });
            }
        }
    }
    return slots;
})();

const STACK_UNIT_WIDTH = 2.5 * Math.sqrt(3) * 62;
const stackAxial = (index) => ({
    q: index % 2,
    r: Math.floor(index / 2),
});

const STAR_POINTS = Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 === 0 ? 7 : 3;
    const angle = ((36 * i - 90) * Math.PI) / 180;
    return `${round2(r * Math.cos(angle))},${round2(r * Math.sin(angle))}`;
}).join(" ");

const GLOW_RADIUS = Math.round(105.4);
const HEX_FACE = hexPolygon(62);
const HEX_RIM = hexPolygon(57);
const HEX_CORE = hexPolygon(53.32);
const HEX_BEVEL = hexPolygon(60.5);
const HEX_HUB_BEVEL = hexPolygon(55.54);
const HEX_EXPAND_RING = hexPolygon(48.36);
const HEX_HUB = hexPolygon(57.04);
const HEX_FOCUS = hexPolygon(66);

const LOCK_BOX_PATH = "M-5 -1h10v7h-10z";
const LOCK_SHACKLE_PATH = "M-3 -1v-2.4a3 3 0 0 1 6 0v2.4";

const axialDistance = (q1, r1, q2, r2) => {
    const dq = q1 - q2;
    const dr = r1 - r2;
    return (Math.abs(dq) + Math.abs(dq + dr) + Math.abs(dr)) / 2;
};

function useMediaQuery(query) {
    const subscribe = useCallback(
        (onChange) => {
            const mq = window.matchMedia(query);
            mq.addEventListener("change", onChange);
            return () => mq.removeEventListener("change", onChange);
        },
        [query]
    );
    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(query).matches,
        () => false
    );
}

function splitShortLabel(text) {
    if (text.includes("\n")) {
        const parts = text.split("\n");
        return [parts[0], parts.slice(1).join(" ")];
    }
    const parts = text.split(" ");
    if (parts.length === 1) return [text, null];
    return [parts[0], parts.slice(1).join(" ")];
}

// =====================================
// SVG DEFS (BRUSHED METAL + GLOWS)
// =====================================

function SkillTreeDefs() {
    return (
        <defs>
            <radialGradient id="sklGlow">
                <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.24" />
                <stop offset="55%" stopColor="var(--color-accent)" stopOpacity="0.06" />
                <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sklFace" x1="0.18" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="var(--skl-face-0)" />
                <stop offset="24%" stopColor="var(--skl-face-1)" />
                <stop offset="56%" stopColor="var(--skl-face-2)" />
                <stop offset="84%" stopColor="var(--skl-face-3)" />
                <stop offset="100%" stopColor="var(--skl-face-4)" />
            </linearGradient>
            <linearGradient id="sklHub" x1="0.18" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="var(--skl-hub-0)" />
                <stop offset="24%" stopColor="var(--skl-hub-1)" />
                <stop offset="56%" stopColor="var(--skl-hub-2)" />
                <stop offset="84%" stopColor="var(--skl-hub-3)" />
                <stop offset="100%" stopColor="var(--skl-hub-4)" />
            </linearGradient>
            <linearGradient id="sklStreak" x1="0" y1="0" x2="0.9" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="27%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="35%" stopColor="#ffffff" stopOpacity="0.14" />
                <stop offset="41%" stopColor="#ffffff" stopOpacity="0.28" />
                <stop offset="47%" stopColor="#ffffff" stopOpacity="0.08" />
                <stop offset="62%" stopColor="#ffffff" stopOpacity="0" />
            </linearGradient>
            <radialGradient id="sklSpec" cx="0.26" cy="0.12" r="0.55">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#ffffff" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sklBevel" x1="0.15" y1="0" x2="0.85" y2="1">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.85" />
                <stop offset="42%" stopColor="#ffffff" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#003440" stopOpacity="0.16" />
            </linearGradient>
            <pattern id="sklGrain" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
                <line x1="0" y1="0" x2="0" y2="5" stroke="#171717" strokeOpacity="0.024" strokeWidth="1" />
            </pattern>
            <pattern id="sklGrainFine" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(28)">
                <line x1="0" y1="0" x2="0" y2="2" stroke="#171717" strokeOpacity="0.015" strokeWidth="0.5" />
            </pattern>
        </defs>
    );
}

// =====================================
// INDIVIDUAL HEX CELL
// =====================================

const SkillCell = memo(function SkillCell({
    cell,
    lvl,
    open,
    on,
    dim,
    deny,
    struck,
    delay,
    tab,
    focus,
    live,
    ariaLabel,
    nextLabel,
    isDropped,
    isFalling,
    isDropTrigger,
    isRestoring,
    onEnter,
    onLeave,
    onSpend,
    onRestore,
}) {
    const skill = cell.skill;
    const cap = skill?.points ?? 0;
    const isMaxed = skill != null && lvl === 5;
    const [line1, line2] = splitShortLabel(skill ? skill.short : "???");

    if (isDropped) {
        return (
            <g
                id={`skl-${cell.key}`}
                transform={`translate(${cell.x} ${cell.y})`}
                className="skl__slot"
                style={{ "--d": `${delay}ms` }}
            >
                <polygon points={HEX_FACE} className="skl__seat skl__seat--far" />
                <polygon
                    points={HEX_FACE}
                    className="skl__pgSocket"
                    role="button"
                    tabIndex={tab ? 0 : -1}
                    aria-label="Postgres dropped to projects table. Click to restore."
                    onClick={onRestore}
                />
                {/* {isFalling && <polygon points={HEX_FACE} className="skl__pgRipple" />} */}


            </g>
        );
    }

    return (
        <g
            id={`skl-${cell.key}`}
            transform={`translate(${cell.x} ${cell.y})`}
            className={`skl__slot${isRestoring && cell.key === "postgres" ? " skl__pgRestored" : ""}`}
            data-on={on ? "" : undefined}
            style={{ "--d": `${delay}ms` }}
        >
            <polygon points={HEX_FACE} className="skl__seat skl__seat--far" />
            <polygon points={HEX_FACE} className="skl__seat" />
            <g
                className="skl__cell"
                data-state={skill ? (open ? "open" : "locked") : "empty"}
                data-maxed={isMaxed ? "" : undefined}
                data-cold={skill && !skill.shipped ? "" : undefined}
                data-on={on ? "" : undefined}
                data-dim={dim ? "" : undefined}
                data-deny={deny ? "" : undefined}
                data-focus={focus ? "" : undefined}
                data-key={cell.key}
                role="button"
                tabIndex={tab ? 0 : -1}
                aria-label={ariaLabel}
                aria-disabled={!live || !skill || !open ? true : undefined}
                onPointerEnter={() => onEnter(cell)}
                onPointerLeave={(e) => onLeave(cell, e.pointerType)}
                onClick={() => onSpend(cell, 1)}
                onContextMenu={(e) => {
                    e.preventDefault();
                    onSpend(cell, -1);
                }}
            >
                <polygon points={HEX_FACE} className="skl__face" />
                <polygon points={HEX_FACE} className="skl__grain" />
                <polygon points={HEX_FACE} className="skl__grainFine" />
                <polygon points={HEX_FACE} className="skl__streak" />
                <polygon points={HEX_FACE} className="skl__spec" />
                <polygon points={HEX_BEVEL} className="skl__bevel" />

                {isMaxed && (
                    <polygon
                        key={lvl}
                        points={HEX_CORE}
                        className="skl__core"
                        data-struck={struck ? "" : undefined}
                    />
                )}

                {skill && lvl > 0 && (
                    <polygon
                        points={HEX_RIM}
                        pathLength={100}
                        className="skl__rim"
                        strokeDasharray={[
                            "18",
                            ...Array.from({ length: lvl - 1 }, () => "2 18"),
                            `${102 - 20 * lvl}`,
                        ].join(" ")}
                    />
                )}

                {skill &&
                    Array.from({ length: 5 }, (_, idx) => (
                        <polygon
                            key={idx}
                            points={HEX_RIM}
                            pathLength={100}
                            className="skl__seg"
                            data-on={idx < lvl ? "" : undefined}
                            data-blocked={idx >= cap ? "" : undefined}
                            data-struck={struck && idx === lvl - 1 ? "" : undefined}
                            style={{
                                strokeDasharray: "18 82",
                                strokeDashoffset: -(20 * idx),
                            }}
                        />
                    ))}

                {isMaxed && <polygon points={HEX_RIM} className="skl__ringMax" />}

                {skill ? (
                    <>
                        {isMaxed && (
                            <polygon
                                points={STAR_POINTS}
                                transform="translate(0 -42)"
                                className="skl__star"
                            />
                        )}
                        {isDropTrigger && (
                            <circle cx="0" cy="-26" r="3" className="skl__pgHintDot" />
                        )}
                        <text
                            y={line2 ? (isMaxed ? 0 : -4) : isMaxed ? 7 : 3}
                            className="skl__label"
                            textAnchor="middle"
                        >
                            {line1}
                        </text>
                        {line2 && (
                            <text
                                y={isMaxed ? 14 : 10}
                                className="skl__label"
                                textAnchor="middle"
                            >
                                {line2}
                            </text>
                        )}
                        {open ? (
                            <text y={40} className="skl__lvl" textAnchor="middle">
                                {lvl}
                                <tspan className="skl__lvlOf">/5</tspan>
                            </text>
                        ) : (
                            <g className="skl__lock" transform="translate(0 36)">
                                <path d={LOCK_SHACKLE_PATH} className="skl__lockShackle" />
                                <path d={LOCK_BOX_PATH} />
                            </g>
                        )}
                    </>
                ) : (
                    <>
                        <text y={-2} className="skl__unknown" textAnchor="middle">
                            ???
                        </text>
                        <text y={40} className="skl__lvl" textAnchor="middle">
                            {nextLabel}
                        </text>
                    </>
                )}

                <polygon points={HEX_FOCUS} className="skl__focus" />
            </g>
        </g>
    );
});

// =====================================
// BOARD LAYOUT COMPUTATION
// =====================================

function buildLayout(domains, mode) {
    const cells = [];
    const wedges = [];
    const blocks = [];

    for (let unit = 0; unit < 6; unit++) {
        const domain = domains[unit];
        const count = mode.kind === "radial" ? 6 : domain?.items.length ?? 0;
        if (count === 0) continue;

        if (mode.kind === "radial") {
            RADIAL_SLOTS.filter((slot) => slot.unit === unit).forEach((slot, idx) => {
                if (idx >= count) return;
                const skill = domain?.items[idx] ?? null;
                cells.push({
                    key: skill ? skill.id : `slot-${unit}-${idx}`,
                    unit,
                    index: idx,
                    q: slot.q,
                    r: slot.r,
                    x: slot.x,
                    y: slot.y,
                    skill,
                    gi: domain ? unit : null,
                });
            });

            const p1 = polar(422, 60 * unit - 29);
            const p2 = polar(422, 60 * unit + 29);
            wedges.push({
                unit,
                d: `M 0 0 L ${p1.x} ${p1.y} A 422 422 0 0 0 ${p2.x} ${p2.y} Z`,
                label: polar(452, 60 * unit),
            });
        } else {
            const blockIdx = blocks.length;
            const col = blockIdx % mode.cols;
            const row = Math.floor(blockIdx / mode.cols);
            const originX = col * (STACK_UNIT_WIDTH + 46);
            const originY = 386 * row;

            blocks.push({
                unit,
                x: round2(originX - 62 * Math.sqrt(3) * 0.5),
                y: round2(originY - 62 - 26),
            });

            for (let idx = 0; idx < count; idx++) {
                const { q, r } = stackAxial(idx);
                const pos = axialToPixel(q, r);
                const skill = domain?.items[idx] ?? null;
                cells.push({
                    key: skill ? skill.id : `slot-${unit}-${idx}`,
                    unit,
                    index: idx,
                    q,
                    r,
                    x: round2(originX + pos.x),
                    y: round2(originY + pos.y),
                    skill,
                    gi: domain ? unit : null,
                });
            }
        }
    }

    const neighbours = {};
    cells.forEach((cell) => {
        neighbours[cell.key] = cells
            .filter(
                (other) =>
                    other.key !== cell.key &&
                    other.unit === cell.unit &&
                    axialDistance(cell.q, cell.r, other.q, other.r) === 1
            )
            .map((other) => other.key);
    });

    const byKey = Object.fromEntries(cells.map((cell) => [cell.key, cell]));
    const links = cells.flatMap((cell) =>
        neighbours[cell.key]
            .map((nKey) => byKey[nKey])
            .filter((neighbor) => neighbor.index > cell.index)
            .map((neighbor) => ({
                key: `${cell.key}~${neighbor.key}`,
                from: cell,
                to: neighbor,
            }))
    );

    let view;
    if (mode.kind === "radial") {
        const half = round2(3 * Math.sqrt(3) * 62 + 62 + 150);
        view = { x: -half, y: -half, w: 2 * half, h: 2 * half };
    } else {
        const xs = cells.map((c) => c.x);
        const ys = cells.map((c) => c.y);
        const minX = round2(Math.min(...xs) - 62 * Math.sqrt(3) * 0.5 - 30);
        const minY = round2(Math.min(...ys) - 62 - 46);
        view = {
            x: minX,
            y: minY,
            w: round2(Math.max(...xs) + 62 * Math.sqrt(3) * 0.5 + 30 - minX),
            h: round2(Math.max(...ys) + 62 + 30 - minY),
        };
    }

    return {
        cells,
        neighbours,
        links,
        byKey,
        roots: cells.filter((c) => c.index === 0),
        view,
        wedges: mode.kind === "radial" ? wedges : [],
        blocks: mode.kind === "stack" ? blocks : [],
        hasCore: mode.kind === "radial",
    };
}

// =====================================
// SKILLS SECTION COMPONENT
// =====================================

const Skills = ({
    postgresDropped = false,
    isRestoring = false,
    isCardMode = false,
    onPostgresDrop,
    onRestorePostgres,
    onScrollTo,
}) => {
    const isStack = useMediaQuery("(max-width: 899px)");
    const isSingleCol = useMediaQuery("(max-width: 619px)");

    const layoutMode = useMemo(
        () => (isStack ? { kind: "stack", cols: isSingleCol ? 1 : 2 } : { kind: "radial" }),
        [isStack, isSingleCol]
    );

    const layout = useMemo(() => buildLayout(SKILL_DOMAINS, layoutMode), [layoutMode]);
    const allSkills = useMemo(() => SKILL_DOMAINS.flatMap((d) => d.items), []);

    const [levels, setLevels] = useState(() =>
        Object.fromEntries(SKILL_DOMAINS.flatMap((d) => d.items).map((s) => [s.id, 0]))
    );
    const [isFilling, setIsFilling] = useState(false);
    const [phase, setPhase] = useState("wait");
    const [labelShown, setLabelShown] = useState(false);
    const [hoveredCell, setHoveredCell] = useState(null);
    const [deniedKey, setDeniedKey] = useState(null);
    const [struckKey, setStruckKey] = useState(null);
    const [focusedKey, setFocusedKey] = useState(null);
    const [tabKey, setTabKey] = useState(null);
    const [dismissedTipKey, setDismissedTipKey] = useState(null);
    const [pgFalling, setPgFalling] = useState(false);
    const [fallingHex, setFallingHex] = useState(null);
    const [pgRestoring, setPgRestoring] = useState(false);
    const wasPostgresDroppedRef = useRef(postgresDropped);
    const [liveAnnouncement, setLiveAnnouncement] = useState({ text: "", n: 0 });

    const announce = useCallback(
        (text) => setLiveAnnouncement((prev) => ({ text, n: prev.n + 1 })),
        []
    );

    const svgRef = useRef(null);
    const stageRef = useRef(null);
    const loadBtnRef = useRef(null);
    const fallingHexRef = useRef(null);
    const trail1Ref = useRef(null);
    const trail2Ref = useRef(null);
    const levelsRef = useRef(levels);
    const fillCursorRef = useRef(0);
    const enterTimerRef = useRef(null);
    const pgTimerRef = useRef(null);
    const fallRafRef = useRef(null);
    const fallScrollTimerRef = useRef(null);
    const hasSeenPostgresRef = useRef(false);
    const focusAfterLoadRef = useRef(false);
    const [stageWidth, setStageWidth] = useState(0);

    // Keep the ref and React state in sync whenever skill levels change.
    // This callback is declared before triggerPostgresDrop because that
    // callback includes updateLevels in its dependency array.
    const updateLevels = useCallback((next) => {
        levelsRef.current = next;
        setLevels(next);
    }, []);

    // Measure stage width for dynamic proportional height & tooltip positioning
    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const ro = new ResizeObserver(([entry]) => setStageWidth(entry.contentRect.width));
        ro.observe(el);
        return () => ro.disconnect();
    }, []);

    // Trigger entrance wave when scrolled into view
    useEffect(() => {
        const el = stageRef.current;
        if (!el) return;
        const io = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                io.disconnect();
                setLabelShown(true);
                if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                    setPhase("armed");
                    return;
                }
                setPhase("enter");
                enterTimerRef.current = window.setTimeout(() => setPhase("armed"), 2600);
            },
            { threshold: 0.2 }
        );
        io.observe(el);
        return () => io.disconnect();
    }, []);

    useEffect(
        () => () => {
            if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
            if (pgTimerRef.current) window.clearTimeout(pgTimerRef.current);
            if (fallScrollTimerRef.current) window.clearTimeout(fallScrollTimerRef.current);
            if (fallRafRef.current) window.cancelAnimationFrame(fallRafRef.current);
        },
        []
    );

    const triggerPostgresDrop = useCallback(
        (shouldScroll = true) => {
            if (pgFalling || postgresDropped) return;
            setHoveredCell(null);
            setFocusedKey(null);
            if (phase !== "done") {
                if (enterTimerRef.current) window.clearTimeout(enterTimerRef.current);
                setPhase("done");
                setIsFilling(false);
                updateLevels(Object.fromEntries(allSkills.map((s) => [s.id, s.points])));
            } else if (isFilling) {
                setIsFilling(false);
                updateLevels(Object.fromEntries(allSkills.map((s) => [s.id, s.points])));
            }
            announce("Postgres detached from honeycomb — falling into projects table.");

            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                setPgFalling(false);
                onPostgresDrop?.(shouldScroll);
                return;
            }

            const pgEl = svgRef.current?.querySelector("#skl-postgres");
            if (!pgEl) {
                onPostgresDrop?.(shouldScroll);
                return;
            }

            const startRect = pgEl.getBoundingClientRect();
            const startX = startRect.left + startRect.width / 2;
            const startY = startRect.top + startRect.height / 2;
            const hexSize = Math.max(76, Math.min(startRect.width, startRect.height));

            setPgFalling(true);
            setFallingHex({ x: startX, y: startY, size: hexSize });

            if (shouldScroll) {
                if (fallScrollTimerRef.current) window.clearTimeout(fallScrollTimerRef.current);
                fallScrollTimerRef.current = window.setTimeout(() => {
                    onScrollTo?.("#projects", { duration: 1.15 });
                }, 120);
            }

            // Real-time gravity simulation (vy += G * dt, bounce + flatten into table)
            let x = startX;
            let y = startY;
            let vy = -260;
            let rot = 0;
            let vr = -145;
            const G = 3200;
            let bounces = 0;
            let settling = false;
            let settleStart = 0;
            let didConvert = false;
            let lastTime = performance.now();
            const simStart = lastTime;

            const stepGravity = (now) => {
                const dt = Math.min((now - lastTime) / 1000, 0.032);
                lastTime = now;

                const hexNode = fallingHexRef.current;
                if (!hexNode) {
                    if (now - simStart < 120) {
                        fallRafRef.current = window.requestAnimationFrame(stepGravity);
                        return;
                    }
                    setPgFalling(false);
                    setFallingHex(null);
                    if (!didConvert) {
                        didConvert = true;
                        onPostgresDrop?.(false);
                    }
                    return;
                }

                const seamEl =
                    document.querySelector(".projects-seam") ||
                    document.getElementById("projects");
                const seamRect = seamEl?.getBoundingClientRect();
                const targetX = seamRect
                    ? seamRect.left + seamRect.width / 2
                    : startX;
                const floorY = seamRect
                    ? Math.max(seamRect.bottom - 2, startY + 180)
                    : startY + 520;

                let sx = 1;
                let sy = 1;
                let opacity = 1;

                if (!settling) {
                    vy += G * dt;
                    y += vy * dt;

                    const span = Math.max(floorY - startY, 180);
                    const progress = Math.min(Math.max((y - startY) / span, 0), 1);
                    x =
                        startX +
                        (targetX - startX) * (progress * progress) -
                        26 * Math.sin(progress * Math.PI);
                    rot += vr * dt;

                    const stretch = 1 + Math.min(Math.max(vy, 0) / 4600, 0.16);
                    sx = 1 / Math.sqrt(stretch);
                    sy = stretch;

                    if ((y >= floorY && vy > 0) || now - simStart > 1450) {
                        y = floorY;
                        if (bounces === 0 && now - simStart <= 1350) {
                            bounces = 1;
                            vy = -Math.min(vy * 0.24, 340);
                            vr = 55;
                            sx = 1.26;
                            sy = 0.66;
                        } else {
                            settling = true;
                            settleStart = now;
                            if (!didConvert) {
                                didConvert = true;
                                onPostgresDrop?.(false);
                            }
                        }
                    }
                } else {
                    const st = Math.min((now - settleStart) / 220, 1);
                    y = floorY;
                    x = targetX;
                    rot = 0;
                    sx = 1.15 + st * 2.5;
                    sy = Math.max(0.08, 0.65 * (1 - st));
                    opacity = 1 - st;

                    if (st >= 1) {
                        fallRafRef.current = null;
                        setFallingHex(null);
                        setPgFalling(false);
                        return;
                    }
                }

                hexNode.style.left = `${x}px`;
                hexNode.style.top = `${y}px`;
                hexNode.style.opacity = `${opacity}`;
                hexNode.style.transform = `translate(-50%, -50%) rotate(${rot}deg) scale(${sx}, ${sy})`;

                if (trail1Ref.current) {
                    trail1Ref.current.style.left = `${x - (targetX - startX) * 0.02}px`;
                    trail1Ref.current.style.top = `${y - Math.max(vy, 0) * 0.024}px`;
                    trail1Ref.current.style.opacity = settling ? "0" : "0.42";
                    trail1Ref.current.style.transform = `translate(-50%, -50%) rotate(${rot * 0.85}deg) scale(${sx * 0.96}, ${sy * 0.96})`;
                }

                if (trail2Ref.current) {
                    trail2Ref.current.style.left = `${x - (targetX - startX) * 0.04}px`;
                    trail2Ref.current.style.top = `${y - Math.max(vy, 0) * 0.048}px`;
                    trail2Ref.current.style.opacity = settling ? "0" : "0.2";
                    trail2Ref.current.style.transform = `translate(-50%, -50%) rotate(${rot * 0.7}deg) scale(${sx * 0.91}, ${sy * 0.91})`;
                }

                fallRafRef.current = window.requestAnimationFrame(stepGravity);
            };

            fallRafRef.current = window.requestAnimationFrame(stepGravity);
        },
        [
            pgFalling,
            postgresDropped,
            phase,
            isFilling,
            allSkills,
            updateLevels,
            onPostgresDrop,
            onScrollTo,
            announce,
        ]
    );

    // Start the fall only when the user actually scrolls DOWN through Skills
    // and pushes the visible PostgreSQL hexagon past the top edge.
    useEffect(() => {
        if (postgresDropped || pgFalling || isRestoring || isCardMode) {
            hasSeenPostgresRef.current = false;
            return;
        }

        let frameId = null;
        let previousScrollY = window.scrollY;

        const checkPostgresPosition = () => {
            if (frameId !== null) return;

            frameId = window.requestAnimationFrame(() => {
                frameId = null;

                if (postgresDropped || pgFalling || isRestoring || isCardMode) {
                    hasSeenPostgresRef.current = false;
                    return;
                }

                const currentScrollY = window.scrollY;
                const scrollingDown = currentScrollY > previousScrollY;
                previousScrollY = currentScrollY;

                const postgresCell = svgRef.current?.querySelector("#skl-postgres");
                const skillsSection = stageRef.current?.closest("#skills");
                if (!postgresCell || !skillsSection) return;

                const rect = postgresCell.getBoundingClientRect();
                const skillsRect = skillsSection.getBoundingClientRect();
                const vh = window.innerHeight || 900;

                // Latch only after Postgres has genuinely been visible in viewport
                if (rect.top > 24 && rect.bottom < vh - 24) {
                    hasSeenPostgresRef.current = true;
                }

                if (
                    scrollingDown &&
                    hasSeenPostgresRef.current &&
                    rect.top <= 2 &&
                    skillsRect.bottom > 180
                ) {
                    hasSeenPostgresRef.current = false;
                    triggerPostgresDrop(false);
                }
            });
        };

        window.addEventListener("scroll", checkPostgresPosition, { passive: true });
        checkPostgresPosition();

        return () => {
            window.removeEventListener("scroll", checkPostgresPosition);
            if (frameId !== null) window.cancelAnimationFrame(frameId);
        };
    }, [postgresDropped, pgFalling, isRestoring, isCardMode, triggerPostgresDrop]);

    // Play a short return animation when the parent restores PostgreSQL.
    useEffect(() => {
        const wasDropped = wasPostgresDroppedRef.current;
        wasPostgresDroppedRef.current = postgresDropped;

        if (wasDropped && !postgresDropped) {
            setPgRestoring(true);
            const timer = window.setTimeout(() => setPgRestoring(false), 700);
            return () => window.clearTimeout(timer);
        }
    }, [postgresDropped]);

    const strikeTimerRef = useRef(null);
    const triggerStrike = useCallback((idAndLevel) => {
        setStruckKey(idAndLevel);
        if (strikeTimerRef.current) window.clearTimeout(strikeTimerRef.current);
        strikeTimerRef.current = window.setTimeout(() => setStruckKey(null), 380);
    }, []);

    useEffect(
        () => () => {
            if (strikeTimerRef.current) window.clearTimeout(strikeTimerRef.current);
        },
        []
    );

    const spentPoints = Object.values(levels).reduce((sum, val) => sum + val, 0);
    const pointsLeft = TOTAL_POINTS - spentPoints;

    const fillAllImmediate = useCallback(() => {
        updateLevels(Object.fromEntries(allSkills.map((s) => [s.id, s.points])));
    }, [updateLevels, allSkills]);

    const handleReplay = useCallback(() => {
        if (isFilling) return;
        fillCursorRef.current = 0;
        setPhase("done");
        updateLevels(Object.fromEntries(allSkills.map((s) => [s.id, 0])));
        setIsFilling(true);
    }, [updateLevels, allSkills, isFilling]);

    const handleClear = useCallback(() => {
        if (!Object.values(levelsRef.current).some(Boolean)) return;
        setIsFilling(false);
        fillCursorRef.current = 0;
        updateLevels(Object.fromEntries(allSkills.map((s) => [s.id, 0])));
        announce(`Cleared. ${TOTAL_POINTS} points left.`);
    }, [updateLevels, allSkills, announce]);

    // 24ms staggered progressive wave fill
    useEffect(() => {
        if (!isFilling) return;
        const timer = window.setInterval(() => {
            const current = levelsRef.current;
            let cursor = fillCursorRef.current;
            while (cursor < allSkills.length && current[allSkills[cursor].id] >= allSkills[cursor].points) {
                cursor++;
            }
            fillCursorRef.current = cursor;
            if (cursor >= allSkills.length) {
                setIsFilling(false);
                announce(`All ${TOTAL_POINTS} points spent.`);
                return;
            }
            const targetSkill = allSkills[cursor];
            const nextLevel = current[targetSkill.id] + 1;
            updateLevels({ ...current, [targetSkill.id]: nextLevel });
            triggerStrike(`${targetSkill.id}:${nextLevel}`);
        }, 24);
        return () => window.clearInterval(timer);
    }, [isFilling, allSkills, updateLevels, triggerStrike, announce]);

    const triggerLoad = useCallback(
        (source) => {
            if (phase !== "armed") return;
            focusAfterLoadRef.current = source === "keyboard";
            setPhase("done");
            if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
                fillAllImmediate();
                return;
            }
            fillCursorRef.current = 0;
            setIsFilling(true);
        },
        [phase, fillAllImmediate]
    );

    const onLoadClick = useCallback(
        (e) => triggerLoad(e.detail === 0 ? "keyboard" : "pointer"),
        [triggerLoad]
    );

    // Auto-load in stack mode if user scrolls past the load button
    useEffect(() => {
        const btn = loadBtnRef.current;
        if (phase !== "armed" || !btn) return;
        const io = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) return;
            const rootTop = entry.rootBounds?.top ?? 0;
            if (entry.boundingClientRect.bottom <= rootTop + 1) {
                triggerLoad("scroll");
            }
        });
        io.observe(btn);
        return () => io.disconnect();
    }, [phase, triggerLoad]);

    const isCellOpen = useCallback(
        (cell) =>
            cell.skill !== null &&
            (cell.index === 0 ||
                layout.neighbours[cell.key].some(
                    (nKey) => (levels[layout.byKey[nKey]?.skill?.id ?? ""] ?? 0) > 0
                )),
        [levels, layout]
    );

    const triggerDeny = (key) => {
        setDeniedKey(key);
        window.setTimeout(() => setDeniedKey((cur) => (cur === key ? null : cur)), 460);
    };

    const spendPoint = (cell, delta) => {
        if (cell.key === "postgres" && delta === 1 && !postgresDropped && !pgFalling) {
            triggerPostgresDrop(true);
            return;
        }
        if (isFilling || phase !== "done") return;
        const skill = cell.skill;
        if (!skill) {
            triggerDeny(cell.key);
            announce(`${COPY.emptyHead}. ${COPY.emptyBody}`);
            return;
        }
        if (!isCellOpen(cell)) {
            triggerDeny(cell.key);
            const code = SKILL_DOMAINS[cell.gi ?? 0].code;
            announce(`${skill.label}. Locked. Spend a point on a neighbouring ${code} capability to open it.`);
            return;
        }
        const curLevel = levels[skill.id];
        if (delta === 1 && curLevel >= skill.points) {
            triggerDeny(cell.key);
            announce(`${skill.label} is capped at ${skill.points}.`);
            return;
        }
        const nextLevel = Math.max(0, curLevel + delta);
        const nextLevels = { ...levelsRef.current, [skill.id]: nextLevel };
        updateLevels(nextLevels);
        if (delta === 1) triggerStrike(`${skill.id}:${nextLevel}`);
        if (nextLevel === curLevel) {
            announce(`${skill.label} has no points to refund.`);
        } else {
            const left = TOTAL_POINTS - Object.values(nextLevels).reduce((a, b) => a + b, 0);
            announce(`${skill.label}: ${nextLevel} of ${skill.points}. ${left} ${left === 1 ? "point" : "points"} left.`);
        }
    };

    const spendRef = useRef(spendPoint);
    useEffect(() => {
        spendRef.current = spendPoint;
    });

    // Touch long-press to refund
    const pointerTypeRef = useRef("mouse");
    const longPressRef = useRef(null);
    const longPressedRef = useRef(false);

    const clearLongPress = useCallback(() => {
        if (longPressRef.current) {
            window.clearTimeout(longPressRef.current.timer);
            longPressRef.current = null;
        }
    }, []);

    const fireLongPress = useCallback((key) => {
        const pending = longPressRef.current;
        if (pending && pending.cell.key === key) {
            window.clearTimeout(pending.timer);
            longPressRef.current = null;
            longPressedRef.current = true;
            setDismissedTipKey(null);
            spendRef.current(pending.cell, -1);
        }
    }, []);

    useEffect(() => clearLongPress, [clearLongPress]);

    const handleCellEnter = useCallback((cell) => {
        setHoveredCell(cell);
        setDismissedTipKey(null);
    }, []);

    const handleCellLeave = useCallback((cell, pointerType) => {
        if (pointerType !== "touch") {
            setHoveredCell((cur) => (cur?.key === cell.key ? null : cur));
        }
    }, []);

    const handleCellSpend = useCallback(
        (cell, delta) => {
            if (delta === -1 && pointerTypeRef.current === "touch") {
                fireLongPress(cell.key);
                return;
            }
            if (delta === 1 && longPressedRef.current) {
                longPressedRef.current = false;
                return;
            }
            if (delta === 1) setHoveredCell(cell);
            setDismissedTipKey(null);
            spendRef.current(cell, delta);
        },
        [fireLongPress]
    );

    const activeTabKey = tabKey && layout.byKey[tabKey] ? tabKey : layout.cells[0]?.key ?? null;
    const isInteractive = phase === "done";
    const programmaticFocusRef = useRef(false);

    const focusCellByKey = useCallback((key) => {
        const el = svgRef.current?.querySelector(`[data-key="${CSS.escape(key)}"]`);
        if (el) {
            programmaticFocusRef.current = true;
            el.focus();
            programmaticFocusRef.current = false;
        }
    }, []);

    const horizBiasRef = useRef(0);
    const findNeighborInDirection = (cell, dx, dy) => {
        const isVertical = dx === 0;
        const preferSign = horizBiasRef.current > 0 ? -1 : 1;
        let best = null;
        let bestScore = Infinity;

        for (const candidate of layout.cells) {
            if (candidate.key === cell.key) continue;
            const vx = candidate.x - cell.x;
            const vy = candidate.y - cell.y;
            const dist = Math.hypot(vx, vy);
            const dot = (vx * dx + vy * dy) / dist;
            if (dot < 0.49) continue;
            const score = dist * (2 - dot);
            if (score < bestScore - 1 || (Math.abs(score - bestScore) <= 1 && isVertical && Math.sign(vx) === preferSign)) {
                best = candidate;
                bestScore = Math.min(score, bestScore);
            }
        }
        if (best) {
            horizBiasRef.current = isVertical ? Math.sign(best.x - cell.x) : 0;
        }
        return best;
    };

    useEffect(() => {
        if (phase === "done" && focusAfterLoadRef.current && activeTabKey) {
            focusAfterLoadRef.current = false;
            focusCellByKey(activeTabKey);
        }
    }, [phase, activeTabKey, focusCellByKey]);

    const focusedCell = focusedKey ? layout.byKey[focusedKey] ?? null : null;
    const activeCell = hoveredCell ?? focusedCell;
    const visibleTipCell = activeCell && activeCell.key !== dismissedTipKey ? activeCell : null;
    const visibleTipKey = visibleTipCell?.key ?? null;

    useEffect(() => {
        if (!visibleTipKey) return;
        const onKeyDown = (e) => {
            if (e.key === "Escape") setDismissedTipKey(visibleTipKey);
        };
        window.addEventListener("keydown", onKeyDown);
        return () => window.removeEventListener("keydown", onKeyDown);
    }, [visibleTipKey]);

    const hasHovered = hoveredCell != null;
    useEffect(() => {
        if (!hasHovered) return;
        const onPointerDownOutside = (e) => {
            if (!stageRef.current?.contains(e.target)) setHoveredCell(null);
        };
        window.addEventListener("pointerdown", onPointerDownOutside, true);
        return () => window.removeEventListener("pointerdown", onPointerDownOutside, true);
    }, [hasHovered]);

    const tipData = visibleTipCell?.skill
        ? {
            skill: visibleTipCell.skill,
            group: SKILL_DOMAINS[visibleTipCell.gi ?? 0],
            open: isCellOpen(visibleTipCell),
            level: levels[visibleTipCell.skill.id],
        }
        : null;

    const { view } = layout;
    const svgDisplayWidth = Math.min(stageWidth || 860, 860);
    const stageHeight = Math.round(svgDisplayWidth * (view.h / view.w));
    const cellDelay = (cell) => 1020 + (6 * cell.index + cell.unit) * 30;

    const tipPosition = (() => {
        if (!visibleTipCell || !stageWidth) return null;
        const scale = svgDisplayWidth / view.w;
        const cx = stageWidth / 2 + (visibleTipCell.x - (view.x + view.w / 2)) * scale;
        const cy = stageHeight / 2 + (visibleTipCell.y - (view.y + view.h / 2)) * scale;
        const offset = 62 * scale + 16;
        const tipWidth = Math.min(290, stageWidth - 20);
        const estHeight = tipData?.open ? 68 : 132;

        if (isStack) {
            return {
                x: (stageWidth - tipWidth) / 2,
                y: Math.min(cy + offset, stageHeight - estHeight - 8),
                w: tipWidth,
                side: 0,
            };
        }
        const flipLeft = cx + offset + tipWidth > stageWidth;
        return {
            x: flipLeft ? cx - offset - tipWidth : cx + offset,
            y: Math.max(8, Math.min(cy - estHeight / 2, stageHeight - estHeight - 8)),
            w: tipWidth,
            side: flipLeft ? -1 : 1,
        };
    })();

    return (
        <section className="skills-section" id="skills">
            <div className="skills-container">
                <p
                    className="skl-section-label"
                    data-shown={labelShown ? "" : undefined}
                >
                    <span className="skl-section-label-num">{COPY.labelNum}</span>
                    <span className="skl-section-label-rule" aria-hidden="true" />
                    <span className="skl-section-label-text">{COPY.labelText}</span>
                </p>

                <h2 className="skl-heading">
                    {COPY.headingLead} <span>{COPY.headingAccent}</span>
                </h2>

                <p className="skl-intro">{COPY.intro}</p>

                <div className="skl" data-phase={phase}>
                    <div className="skl__bar">
                        <span
                            className="skl__num"
                            data-full={pointsLeft === 0 ? "" : undefined}
                        >
                            {String(pointsLeft).padStart(3, "0")}
                            <i>/{TOTAL_POINTS}</i>
                        </span>
                        <span className="skl__barLabel">{COPY.pointsLeft}</span>

                        {phase === "armed" && !layout.hasCore && (
                            <span className="skl__actions">
                                <button
                                    ref={loadBtnRef}
                                    type="button"
                                    className="skl__btn"
                                    onClick={onLoadClick}
                                >
                                    {COPY.loadLabel}
                                </button>
                            </span>
                        )}

                        {phase === "done" && (
                            <>
                                <span className="skl__hint skl__hint--pointer">{COPY.hint}</span>
                                <span className="skl__hint skl__hint--touch">{COPY.hintTouch}</span>
                                <span className="skl__hint skl__hint--keys" id="skl-keys">
                                    {COPY.hintKeys}
                                </span>
                                <span className="skl__actions">
                                    <button
                                        type="button"
                                        className="skl__btn"
                                        onClick={handleReplay}
                                        aria-disabled={isFilling ? true : undefined}
                                    >
                                        {isFilling ? COPY.running : COPY.replay}
                                    </button>
                                    <button
                                        type="button"
                                        className="skl__btn skl__btn--ghost"
                                        onClick={handleClear}
                                        aria-disabled={spentPoints === 0 ? true : undefined}
                                    >
                                        {COPY.clear}
                                    </button>
                                    {postgresDropped ? (
                                        <button
                                            type="button"
                                            className="skl__btn"
                                            onClick={onRestorePostgres}
                                        >
                                            Restore Postgres ↺
                                        </button>
                                    ) : (
                                        <button
                                            type="button"
                                            className="skl__btn"
                                            onClick={() => triggerPostgresDrop(true)}
                                            aria-disabled={pgFalling ? true : undefined}
                                        >
                                            {pgFalling ? "Dropping…" : "Drop Postgres ↘"}
                                        </button>
                                    )}
                                </span>
                            </>
                        )}
                    </div>

                    <div
                        className="skl__stage"
                        ref={stageRef}
                        style={{ height: `${stageHeight}px` }}
                        onPointerDown={(e) => {
                            pointerTypeRef.current = e.pointerType;
                            longPressedRef.current = false;
                            clearLongPress();
                            if (e.pointerType !== "touch" || phase !== "done" || isFilling) return;
                            const key = e.target.closest?.("[data-key]")?.getAttribute("data-key");
                            const cell = key ? layout.byKey[key] : undefined;
                            if (!cell?.skill) return;
                            const timer = window.setTimeout(() => fireLongPress(cell.key), 460);
                            longPressRef.current = { cell, x: e.clientX, y: e.clientY, timer };
                        }}
                        onPointerMove={(e) => {
                            const pending = longPressRef.current;
                            if (pending && Math.hypot(e.clientX - pending.x, e.clientY - pending.y) > 10) {
                                clearLongPress();
                            }
                        }}
                        onPointerUp={clearLongPress}
                        onPointerLeave={(e) => {
                            if (e.pointerType !== "touch") setHoveredCell(null);
                        }}
                        onPointerCancel={() => {
                            clearLongPress();
                            setHoveredCell(null);
                        }}
                    >
                        {phase === "armed" && layout.hasCore && (
                            <button
                                type="button"
                                className="skl__loadHit"
                                onClick={onLoadClick}
                                aria-label={COPY.loadLabel}
                            />
                        )}

                        <svg
                            ref={svgRef}
                            viewBox={`${view.x} ${view.y} ${view.w} ${view.h}`}
                            className="skl__svg"
                            data-mode={layoutMode.kind}
                            data-wave-skip=""
                            role="group"
                            aria-label={COPY.board}
                            aria-describedby="skl-keys"
                            onKeyDown={(e) => {
                                if (e.altKey || e.metaKey) return;
                                const key = e.target.dataset?.key;
                                const cell = key ? layout.byKey[key] : undefined;
                                if (!cell) return;

                                const moveTo = (target) => {
                                    e.preventDefault();
                                    setFocusedKey(cell.key);
                                    if (target) focusCellByKey(target.key);
                                };
                                const act = (delta) => {
                                    e.preventDefault();
                                    setFocusedKey(cell.key);
                                    if (!e.repeat) {
                                        setDismissedTipKey(null);
                                        spendPoint(cell, delta);
                                    }
                                };

                                switch (e.key) {
                                    case "ArrowRight":
                                        return moveTo(findNeighborInDirection(cell, 1, 0));
                                    case "ArrowLeft":
                                        return moveTo(findNeighborInDirection(cell, -1, 0));
                                    case "ArrowUp":
                                        return moveTo(findNeighborInDirection(cell, 0, -1));
                                    case "ArrowDown":
                                        return moveTo(findNeighborInDirection(cell, 0, 1));
                                    case "Home":
                                    case "End": {
                                        const scope = e.ctrlKey
                                            ? layout.cells
                                            : layout.cells.filter((c) => c.unit === cell.unit);
                                        return moveTo(e.key === "Home" ? scope[0] : scope[scope.length - 1]);
                                    }
                                    case "Enter":
                                    case " ":
                                        return act(e.shiftKey ? -1 : 1);
                                    case "Backspace":
                                    case "Delete":
                                        return act(-1);
                                    default:
                                        return;
                                }
                            }}
                            onFocus={(e) => {
                                const el = e.target;
                                const key = el.dataset?.key;
                                if (!key) return;
                                setTabKey(key);
                                setDismissedTipKey(null);
                                let visible = true;
                                try {
                                    visible = programmaticFocusRef.current || el.matches(":focus-visible");
                                } catch {
                                    visible = true;
                                }
                                setFocusedKey(visible ? key : null);
                            }}
                            onBlur={(e) => {
                                const next = e.relatedTarget;
                                if (!(next instanceof SVGElement && next.dataset.key && svgRef.current?.contains(next))) {
                                    setFocusedKey(null);
                                }
                            }}
                        >
                            <SkillTreeDefs />

                            {/* RADIAL WEDGES */}
                            {layout.wedges.map((wedge) => {
                                const domain = SKILL_DOMAINS[wedge.unit];
                                return (
                                    <g
                                        key={wedge.unit}
                                        className="skl__wedge"
                                        aria-hidden="true"
                                        data-on={activeCell?.unit === wedge.unit ? "" : undefined}
                                        data-dim={activeCell != null && activeCell.unit !== wedge.unit ? "" : undefined}
                                        data-empty={domain ? undefined : ""}
                                        style={{
                                            "--d": `${300 + 80 * wedge.unit}ms`,
                                            "--dc": `${780 + 60 * wedge.unit}ms`,
                                        }}
                                    >
                                        <path d={wedge.d} className="skl__wedgeFill" />
                                        <text
                                            x={wedge.label.x}
                                            y={wedge.label.y}
                                            className="skl__wedgeCode"
                                            textAnchor="middle"
                                            dominantBaseline="central"
                                        >
                                            {domain ? `${domain.num} · ${domain.code}` : "???"}
                                        </text>
                                    </g>
                                );
                            })}

                            {/* STACK HEADERS (MOBILE / TABLET) */}
                            {layout.blocks.map((block) => {
                                const domain = SKILL_DOMAINS[block.unit];
                                return (
                                    <g
                                        key={block.unit}
                                        className="skl__block"
                                        aria-hidden="true"
                                        data-on={activeCell?.unit === block.unit ? "" : undefined}
                                        data-dim={activeCell != null && activeCell.unit !== block.unit ? "" : undefined}
                                        data-empty={domain ? undefined : ""}
                                        style={{
                                            "--d": `${300 + 80 * block.unit}ms`,
                                            "--dc": `${780 + 60 * block.unit}ms`,
                                        }}
                                    >
                                        <text x={block.x} y={block.y} className="skl__blockCode">
                                            {domain ? `${domain.num} · ${domain.code}` : "???"}
                                        </text>
                                        <text x={block.x} y={block.y + 18} className="skl__blockTitle">
                                            {domain ? domain.title : COPY.emptyHead}
                                        </text>
                                    </g>
                                );
                            })}

                            {/* CORE TO ROOT LINKS */}
                            {layout.hasCore &&
                                layout.roots.map((root) => (
                                    <line
                                        key={`core-${root.key}`}
                                        x1="0"
                                        y1="0"
                                        x2={root.x}
                                        y2={root.y}
                                        className="skl__link"
                                        data-on={root.skill ? "" : undefined}
                                        data-dim={activeCell != null && activeCell.unit !== root.unit ? "" : undefined}
                                        style={{ "--d": `${cellDelay(root)}ms` }}
                                    />
                                ))}

                            {/* INTRA-DISCIPLINE LINKS */}
                            {layout.links.map(({ key, from, to }) => (
                                <line
                                    key={key}
                                    x1={from.x}
                                    y1={from.y}
                                    x2={to.x}
                                    y2={to.y}
                                    className="skl__link"
                                    data-on={from.skill && levels[from.skill.id] > 0 ? "" : undefined}
                                    data-dim={activeCell != null && activeCell.unit !== from.unit ? "" : undefined}
                                    style={{ "--d": `${cellDelay(to)}ms` }}
                                />
                            ))}

                            {/* SKILL HEX CELLS */}
                            {layout.cells.map((cell) => {
                                const lvl = cell.skill ? levels[cell.skill.id] : 0;
                                const open = isCellOpen(cell);
                                const ariaLabel = cell.skill
                                    ? open
                                        ? `${cell.skill.label}, rank ${lvl} of ${cell.skill.points}, ${cell.skill.shipped ? COPY.shipped : COPY.building
                                        }`
                                        : `${cell.skill.label}, locked`
                                    : COPY.emptyHead;

                                return (
                                    <SkillCell
                                        key={cell.key}
                                        cell={cell}
                                        lvl={lvl}
                                        open={open}
                                        on={activeCell?.key === cell.key}
                                        dim={activeCell != null && activeCell.unit !== cell.unit}
                                        deny={deniedKey === cell.key}
                                        struck={cell.skill != null && struckKey === `${cell.skill.id}:${lvl}`}
                                        delay={cellDelay(cell)}
                                        tab={isInteractive && cell.key === activeTabKey}
                                        focus={focusedKey === cell.key}
                                        live={isInteractive}
                                        ariaLabel={ariaLabel}
                                        nextLabel={COPY.next}
                                        isDropped={cell.key === "postgres" && (pgFalling || postgresDropped)}
                                        isFalling={cell.key === "postgres" && pgFalling}
                                        isDropTrigger={
                                            cell.key === "postgres" &&
                                            !postgresDropped &&
                                            !pgFalling
                                        }
                                        isRestoring={cell.key === "postgres" && pgRestoring}
                                        onEnter={handleCellEnter}
                                        onLeave={handleCellLeave}
                                        onSpend={handleCellSpend}
                                        onRestore={onRestorePostgres}
                                    />
                                );
                            })}

                            {/* ELEVATE ACTIVE HOVERED/FOCUSED CELL ABOVE NEIGHBOURS */}
                            {activeCell && !(activeCell.key === "postgres" && (pgFalling || postgresDropped)) && (
                                <use
                                    href={`#skl-${activeCell.key}`}
                                    className="skl__front"
                                    pointerEvents="none"
                                    aria-hidden="true"
                                />
                            )}

                            {/* SOCKET DETACH SPARK BURST */}
                            {pgFalling && layout.byKey.postgres && (
                                <g
                                    aria-hidden="true"
                                    className="skl__pgFallGroup"
                                    transform={`translate(${layout.byKey.postgres.x} ${layout.byKey.postgres.y})`}
                                >
                                    {[
                                        { sx: "-48px", sy: "-28px" },
                                        { sx: "48px", sy: "-24px" },
                                        { sx: "-58px", sy: "22px" },
                                        { sx: "58px", sy: "24px" },
                                        { sx: "-22px", sy: "54px" },
                                        { sx: "24px", sy: "58px" },
                                    ].map((sp, i) => (
                                        <circle
                                            key={i}
                                            r="3.2"
                                            className="skl__pgSpark"
                                            style={{ "--sx": sp.sx, "--sy": sp.sy }}
                                        />
                                    ))}
                                </g>
                            )}

                            {/* CENTER CORE HUB */}
                            {layout.hasCore && (
                                <g className="skl__coreWrap" aria-hidden="true">
                                    <g className="skl__coreScale">
                                        <circle r={GLOW_RADIUS} fill="url(#sklGlow)" className="skl__coreGlow" />
                                        <polygon points={HEX_FACE} className="skl__seat skl__seat--far" />
                                        <polygon points={HEX_FACE} className="skl__seat" />
                                        <polygon points={HEX_HUB} className="skl__hub" />
                                        <polygon points={HEX_HUB} className="skl__grain" />
                                        <polygon points={HEX_HUB} className="skl__grainFine" />
                                        <polygon points={HEX_HUB} className="skl__streak" />
                                        <polygon points={HEX_HUB} className="skl__spec" />
                                        <polygon points={HEX_HUB_BEVEL} className="skl__bevel" />
                                        <polygon points={HEX_EXPAND_RING} className="skl__expandRing" />
                                        <polygon points={HEX_EXPAND_RING} className="skl__expandPulse" />

                                        <g className="skl__coreIdle">
                                            {COPY.load.split("\n").map((line, i) => (
                                                <text
                                                    key={line}
                                                    y={17 * i - 8}
                                                    className="skl__expandLabel"
                                                    textAnchor="middle"
                                                    dominantBaseline="central"
                                                >
                                                    {line}
                                                </text>
                                            ))}
                                        </g>

                                        <g className="skl__coreLive">
                                            <text
                                                y="-10"
                                                className="skl__hubNum"
                                                textAnchor="middle"
                                                dominantBaseline="central"
                                            >
                                                {pointsLeft}
                                            </text>
                                            <text
                                                y="16"
                                                className="skl__hubLabel"
                                                textAnchor="middle"
                                                dominantBaseline="central"
                                            >
                                                {COPY.left}
                                            </text>
                                        </g>
                                    </g>
                                </g>
                            )}
                        </svg>

                        {/* FLOATING HOVER / FOCUS TOOLTIP */}
                        {tipPosition && visibleTipCell && (
                            <div
                                className="skl__tip"
                                style={{
                                    left: `${tipPosition.x}px`,
                                    top: `${tipPosition.y}px`,
                                    width: `${tipPosition.w}px`,
                                }}
                                data-side={tipPosition.side}
                                aria-hidden="true"
                            >
                                {tipData?.skill ? (
                                    <>
                                        <p className="skl__tipHead">
                                            {tipData.group.code} · {tipData.skill.label}
                                        </p>
                                        {
                                            tipData.skill.id === "postgres" && !postgresDropped && (
                                                <p className="skl__tipBody">
                                                    Click Postgres to drop it into the Projects table ↘
                                                </p>
                                            )
                                        }
                                        {!tipData.open && (
                                            <p className="skl__tipBody">
                                                Locked. Spend a point on a neighbouring {tipData.group.code} capability to open it.
                                            </p>
                                        )}
                                        <p className="skl__tipFoot">
                                            <span
                                                className="skl__tipPips"
                                                data-cold={!tipData.skill.shipped ? "" : undefined}
                                            >
                                                {Array.from({ length: 5 }, (_, idx) => (
                                                    <i
                                                        key={idx}
                                                        data-on={idx < tipData.level ? "" : undefined}
                                                        data-cap={idx < tipData.skill.points ? "" : undefined}
                                                    />
                                                ))}
                                            </span>
                                            <span
                                                className="skl__tipState"
                                                data-cold={!tipData.skill.shipped ? "" : undefined}
                                            >
                                                {tipData.level === 5 ? (
                                                    COPY.maxed
                                                ) : tipData.open ? (
                                                    `${tipData.level}/5 · ${tipData.skill.shipped ? COPY.shipped : COPY.building
                                                    }`
                                                ) : (
                                                    <svg
                                                        className="skl__tipLock"
                                                        viewBox="-6 -7 12 14"
                                                        aria-hidden="true"
                                                    >
                                                        <path
                                                            d={LOCK_SHACKLE_PATH}
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="1.4"
                                                        />
                                                        <path d={LOCK_BOX_PATH} fill="currentColor" />
                                                    </svg>
                                                )}
                                            </span>
                                        </p>
                                    </>
                                ) : (
                                    <>
                                        <p className="skl__tipHead">??? · {COPY.emptyHead}</p>
                                        <p className="skl__tipBody">{COPY.emptyBody}</p>
                                        <p className="skl__tipFoot">
                                            <span className="skl__tipState">{COPY.next}</span>
                                        </p>
                                    </>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* ACCESSIBLE SUMMARY LIST */}
                <ul className="sr-only">
                    {SKILL_DOMAINS.map((domain) => (
                        <li key={domain.id}>
                            {domain.title}
                            <ul>
                                {domain.items.map((item) => (
                                    <li key={item.id}>
                                        {item.label} — {item.points} of 5 skill points —{" "}
                                        {item.shipped ? COPY.shipped : COPY.building}.
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ul>

                <p className="sr-only" role="status" aria-live="polite">
                    {liveAnnouncement.text}
                    {liveAnnouncement.n % 2 ? "\u00A0" : ""}
                </p>
            </div>

            {fallingHex &&
                createPortal(
                    <>
                        <div
                            ref={trail2Ref}
                            className="postgres-fall-trail"
                            style={{
                                "--hex-size": `${fallingHex.size}px`,
                                left: `${fallingHex.x}px`,
                                top: `${fallingHex.y}px`,
                            }}
                            aria-hidden="true"
                        />
                        <div
                            ref={trail1Ref}
                            className="postgres-fall-trail"
                            style={{
                                "--hex-size": `${fallingHex.size}px`,
                                left: `${fallingHex.x}px`,
                                top: `${fallingHex.y}px`,
                            }}
                            aria-hidden="true"
                        />
                        <div
                            ref={fallingHexRef}
                            className="postgres-fall-hex"
                            style={{
                                "--hex-size": `${fallingHex.size}px`,
                                left: `${fallingHex.x}px`,
                                top: `${fallingHex.y}px`,
                            }}
                            aria-hidden="true"
                        >
                            <span className="postgres-fall-star">★</span>
                            <span className="postgres-fall-label">Postgres</span>
                            <span className="postgres-fall-lvl">5/5</span>
                        </div>
                    </>,
                    document.body
                )}
        </section>
    );
};

export default Skills;
