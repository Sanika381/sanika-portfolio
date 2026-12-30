
import { useRef } from "react";
import {
    motion,
    useScroll,
    useTransform,
} from "framer-motion";

import {
    FiArrowUpRight,
    FiCalendar,
    FiBriefcase,
    FiActivity,
} from "react-icons/fi";

const experiences = [
    {
        number: "01",
        role: "Software Developer Intern",
        company: "SharpSuit Pvt Ltd",
        duration: "JUN 2025 — NOV 2025",
        type: "INTERNSHIP",
        status: "COMPLETED",
        description:
            "Contributing to software development, backend functionality and application integrations.",
        technologies: [
            "Node.js",
            "TypeScript",
            "Next.js",
            "MongoDB",
        ],
    },
    {
        number: "02",
        role: "Jr. Backend Developer",
        company: "SharpSuit Pvt Ltd",
        duration: "DEC 2025 — PRESENT",
        type: "FULL-TIME",
        status: "CURRENT",
        description:
            "Developing backend services, API integrations and production-ready application features.",
        technologies: [
            "Node.js",
            "TypeScript",
            "PostgreSQL",
            "Sequelize",
            "Express.js",
            "RAG",
            "Langchain ecosystem"
        ],
    },

];

function ExperienceCard({ experience, index }) {
    const cardRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: ["start 85%", "start 20%"],
    });

    const scale = useTransform(
        scrollYProgress,
        [0, 1],
        [0.94, 1]
    );

    const opacity = useTransform(
        scrollYProgress,
        [0, 0.3],
        [0.7, 1]
    );

    return (
        <motion.article
            ref={cardRef}
            className="experience-card"
            style={{
                scale,
                opacity,
                zIndex: index + 2,
            }}
        >
            {/* CARD HEADER */}

            <div className="experience-card-top">

                <span className="experience-number">
                    WORK LOG / {experience.number}
                </span>

                <span className={`experience-status ${experience.status.toLowerCase()}`}>
                    <i />
                    {experience.status}
                </span>

                <a
                    href="#contact"
                    className="experience-arrow"
                    aria-label="Contact Sanika"
                >
                    <FiArrowUpRight size={22} />
                </a>

            </div>

            {/* CARD CONTENT */}

            <div className="experience-card-content">

                <div className="experience-company-label">
                    <FiBriefcase />
                    <span>ORGANIZATION</span>
                </div>

                <span className="experience-company">
                    {experience.company}
                </span>

                <h3>{experience.role}</h3>

                <div className="experience-duration">
                    <FiCalendar size={16} />
                    <span>{experience.duration}</span>
                </div>

                <div className="experience-divider" />

                <div className="experience-description-label">
                    <FiActivity />
                    <span>RESPONSIBILITIES</span>
                </div>

                <p className="experience-description">
                    {experience.description}
                </p>

                <div className="experience-tech-heading">
                    TECHNOLOGIES & TOOLS
                </div>

                <div className="experience-technologies">
                    {experience.technologies.map((technology) => (
                        <span key={technology}>
                            {technology}
                        </span>
                    ))}
                </div>

            </div>

            {/* CARD FOOTER */}

            <div className="experience-card-footer">
                <span>CAREER RECORD / {experience.number}</span>
                <span>SANIKA.SYS</span>
            </div>

        </motion.article>
    );
}

export default function Experience() {
    return (
        <section className="experience-section" id="experience">

            {/* STICKY BACKGROUND WORD */}

            <div className="experience-background-word">
                Experience
            </div>

            {/* SECTION HEADER */}

            <div className="experience-heading">

                <div className="experience-heading-label">
                    <span>02 — CAREER JOURNEY</span>
                    <span>PROFESSIONAL RECORD / 002</span>
                </div>

                <h2>
                    Building through
                    <span> experience.</span>
                </h2>

                <p>
                    Every role, a new system to understand.
                    Every challenge, an opportunity to build.
                </p>

            </div>

            {/* EXPERIENCE CARDS */}

            <div className="experience-cards">

                {experiences.map((experience, index) => (
                    <ExperienceCard
                        key={experience.number}
                        experience={experience}
                        index={index}
                    />
                ))}

            </div>

            <div className="experience-scroll-note">
                <span>SCROLL TO EXPLORE</span>
                <FiArrowUpRight />
            </div>

        </section>
    );
}
