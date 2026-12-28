
import { FiLock } from "react-icons/fi";
import "./Skills.css";

// =====================================
// OPEN SKILLS
// =====================================

const openSkills = [
    "Node.js",
    "Next.js",
    "Express.js",
    "GraphQL",
    "PostgreSQL",
    "MongoDB",
    "RAG",
    "LangChain",
    "LangGraph",
    "External API Integration",
    "TypeScript",
    "JavaScript",
    "REST APIs",
    "JWT",
    "OAuth",
    "Webhooks",
    "Sequelize",
    "Prisma",
    "Redis",
    "AWS",
    "S3",
    "Lambda",
    "SQS",
    "SNS",
    "CloudFront",
    "Git",
    "GitHub",
    "Microservices",
    "System Design",
    "Embeddings",
    "Vector Search",
    "Authentication",
];

// =====================================
// LOCKED SKILLS
// =====================================

const lockedSkills = [
    "Angular",
    "Python",
    "Fine-tuning",
    "AI",
];

// =====================================
// HONEYCOMB COORDINATES
// =====================================

// Radius 3 creates exactly 37 hexagonal positions.
// 36 skills + 1 central LOAD SKILLS cell.

const createHoneycomb = () => {
    const cells = [];

    for (let r = -3; r <= 3; r++) {
        const qMin = Math.max(-3, -r - 3);
        const qMax = Math.min(3, -r + 3);

        for (let q = qMin; q <= qMax; q++) {
            cells.push({ q, r });
        }
    }

    return cells;
};

const honeycombCells = createHoneycomb();

// Pointy-top hexagon dimensions
const HEX_WIDTH = 92;
const HEX_HEIGHT = 106.2;

// =====================================
// PREPARE SKILLS
// =====================================

const allSkills = [
    ...openSkills.map((name) => ({
        name,
        status: "open",
    })),

    ...lockedSkills.map((name) => ({
        name,
        status: "locked",
    })),
];

// =====================================
// SKILLS COMPONENT
// =====================================

const Skills = () => {
    let skillIndex = 0;

    const positionedCells = honeycombCells.map(({ q, r }) => {

        // Axial coordinates converted to pixel coordinates.
        const x = HEX_WIDTH * (q + r / 2);
        const y = HEX_HEIGHT * 0.75 * r;

        // Centre position is reserved for LOAD SKILLS.
        if (q === 0 && r === 0) {
            return {
                type: "center",
                x,
                y,
            };
        }

        const skill = allSkills[skillIndex++];

        return {
            type: "skill",
            x,
            y,
            ...skill,
        };
    });

    return (
        <section className="skills-section" id="skills">

            {/* SECTION LABEL */}

            <div className="skills-top-label">
                <span>03 — MY EXPERTISE</span>
            </div>

            {/* HEADING */}

            <div className="skills-heading">
                <h2>
                    MY SKILL
                    <span>SET.</span>
                </h2>

                <p>
                    Technologies I use, explore and continue to grow with.
                </p>
            </div>

            {/* HONEYCOMB MAP */}

            <div className="skills-map">

                {/* CATEGORY LABELS */}

                <div className="skills-category category-ai">
                    <span>03</span> — AI
                </div>

                <div className="skills-category category-web">
                    <span>02</span> — WEB
                </div>

                <div className="skills-category category-backend">
                    <span>04</span> — BACKEND
                </div>

                <div className="skills-category category-database">
                    <span>01</span> — DATABASE
                </div>

                {/* COORDINATE-BASED HONEYCOMB */}

                <div className="skills-honeycomb">

                    {positionedCells.map((cell, index) => {

                        const position = {
                            left: `calc(50% + ${cell.x}px)`,
                            top: `calc(50% + ${cell.y}px)`,
                        };

                        // CENTRAL HEXAGON
                        if (cell.type === "center") {
                            return (
                                <div
                                    key="load-skills"
                                    className="load-skills-hex"
                                    style={position}
                                >
                                    <span>LOAD</span>
                                    <span>SKILLS</span>
                                </div>
                            );
                        }

                        // SKILL HEXAGON
                        return (
                            <div
                                key={cell.name}
                                className={`skill-hex ${cell.status}`}
                                style={position}
                            >

                                <span className="skill-name">
                                    {cell.name}
                                </span>

                                {cell.status === "locked" ? (
                                    <FiLock className="skill-lock" />
                                ) : (
                                    <span className="skill-status">
                                        OPEN
                                    </span>
                                )}

                            </div>
                        );
                    })}

                </div>

            </div>

            {/* FOOTER */}

            <div className="skills-footer">
                <span>36 TECHNOLOGIES</span>
                <span>CONTINUOUSLY LEARNING</span>
            </div>

        </section>
    );
};

export default Skills;
