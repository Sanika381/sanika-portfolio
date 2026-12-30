import { useState } from "react";
import { FiArrowUpRight, FiGithub, FiLayers } from "react-icons/fi";
import { PROJECTS } from "../data/projectsData";
import "./Projects.css";

const SHUTTER_BARS = Array.from({ length: 8 }, (_, i) => i);

const Projects = ({
    postgresDropped,
    convertPulseKey,
    isRestoring = false,
    onRestorePostgres,
    onScrollTo,
}) => {
    const [activeId, setActiveId] = useState(PROJECTS[0].id);
    const [rowHoverDir, setRowHoverDir] = useState({});

    const activeProject = PROJECTS.find((p) => p.id === activeId) ?? PROJECTS[0];

    const handleMouseEnter = (id, e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const fromBottom = e.clientY - rect.top > rect.height / 2;
        setRowHoverDir((prev) => ({ ...prev, [id]: fromBottom ? "bottom" : "top" }));
    };

    const handleMouseLeave = (id, e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const toBottom = e.clientY - rect.top > rect.height / 2;
        setRowHoverDir((prev) => ({ ...prev, [id]: toBottom ? "bottom" : "top" }));
    };

    return (
        <section
            className="projects-section"
            id="projects"
            data-converted={postgresDropped ? "true" : undefined}
            data-converting={convertPulseKey > 0 ? "true" : undefined}
            data-restoring={isRestoring ? "true" : undefined}
        >
            <div className="projects-shell">
                {/* SECTION HEADER / POSTGRES -> TABLE INDICATOR */}
                <div className="projects-seam" data-scroll>
                    <div className="projects-seam-left">
                        <span className="projects-seam-num">04</span>
                        <span className="projects-seam-rule" aria-hidden="true" />
                        <span>SELECTED WORK · CASE STUDIES</span>
                    </div>

                    <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                        {postgresDropped && (
                            <>
                                <span className="projects-seam-badge">
                                    <i />
                                    FORGED FROM POSTGRES HEX
                                </span>
                                {onRestorePostgres && (
                                    <button
                                        type="button"
                                        className="projects-restore-btn"
                                        onClick={onRestorePostgres}
                                    >
                                        Restore Postgres ↺
                                    </button>
                                )}
                            </>
                        )}
                    </div>
                </div>

                {/* SPLIT EDITORIAL LAYOUT */}
                <div className="prj-grid">
                    {/* LEFT COLUMN: STICKY KYRYLO-STYLE PROJECT TABLE */}
                    <div className="prj-table-col">
                        <div className="prj-table-topbar">
                            <span className="prj-topbar-brand">Project Table</span>
                            <span className="prj-topbar-meta">Backend · AI · Systems</span>
                            <span className="prj-topbar-count">
                                0{PROJECTS.length} PROJECTS
                            </span>
                        </div>

                        <div
                            className="prj-table-morph"
                            key={convertPulseKey > 0 ? `prj-morph-${convertPulseKey}` : "prj-morph-base"}
                        >
                            <table className="prj-table" aria-label="Projects table">
                                <thead>
                                    <tr>
                                        <th scope="col">No.</th>
                                        <th scope="col">Project Name</th>
                                        <th scope="col">Stack Used</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {PROJECTS.map((project, index) => {
                                        const isActive = project.id === activeProject.id;
                                        return (
                                            <tr
                                                key={project.id}
                                                tabIndex={0}
                                                aria-selected={isActive}
                                                className="prj-tr"
                                                data-active={isActive ? "true" : "false"}
                                                data-dir={rowHoverDir[project.id] ?? "top"}
                                                style={{ "--row-i": index }}
                                                onMouseEnter={(e) => handleMouseEnter(project.id, e)}
                                                onMouseLeave={(e) => handleMouseLeave(project.id, e)}
                                                onClick={() => setActiveId(project.id)}
                                                onKeyDown={(e) => {
                                                    if (e.key === "Enter" || e.key === " ") {
                                                        e.preventDefault();
                                                        setActiveId(project.id);
                                                    }
                                                }}
                                            >
                                                <td className="prj-td prj-td--num">{project.number}</td>
                                                <td className="prj-td prj-td--name">{project.name}</td>
                                                <td className="prj-td prj-td--stack">{project.stack}</td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div className="prj-table-foot">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="prj-foot-link"
                            >
                                GitHub <FiArrowUpRight />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="prj-foot-link"
                            >
                                LinkedIn <FiArrowUpRight />
                            </a>
                            <a
                                href="#skills"
                                className="prj-foot-link"
                                onClick={(e) => {
                                    if (onScrollTo) {
                                        e.preventDefault();
                                        onScrollTo("#skills", { duration: 1.3 });
                                    }
                                }}
                            >
                                Skill Honeycomb ↑
                            </a>
                        </div>
                    </div>

                    {/* RIGHT COLUMN: ACTIVE PROJECT CASE STUDY */}
                    <article className="prj-detail-col" key={activeProject.id}>
                        <div className="prj-detail-header">
                            <h3 className="prj-detail-title">{activeProject.name}</h3>
                            <span className="prj-detail-tag">
                                Case Study · No. {activeProject.number}
                            </span>
                        </div>

                        {/* HERO VISUAL WITH 8-STRIP SHUTTER REVEAL */}
                        <div className="prj-hero-frame">
                            <div className="prj-hero-top">
                                <span>{activeProject.category}</span>
                                <span>
                                    {activeProject.year} · {activeProject.role}
                                </span>
                            </div>

                            <div className="prj-hero-center">
                                {activeProject.diagram.nodes.map((node) => (
                                    <div key={node} className="prj-hero-node">
                                        {node}
                                    </div>
                                ))}
                            </div>

                            <div className="prj-hero-bottom">
                                <p className="prj-hero-tagline">{activeProject.tagline}</p>
                                <span className="prj-hero-caption">
                                    {activeProject.diagram.caption}
                                </span>
                            </div>

                            <div className="prj-shutter" aria-hidden="true">
                                {SHUTTER_BARS.map((barIdx) => (
                                    <div
                                        key={`${activeProject.id}-${barIdx}`}
                                        className="prj-shutter-bar"
                                        style={{
                                            top: `${barIdx * 12.5}%`,
                                            height: "calc(12.5% + 1px)",
                                            "--bar-i": barIdx,
                                        }}
                                    />
                                ))}
                            </div>
                        </div>

                        {/* KEY METRICS */}
                        <div className="prj-metrics">
                            {activeProject.metrics.map((metric) => (
                                <div key={metric.label} className="prj-metric-item">
                                    <span className="prj-metric-val">{metric.value}</span>
                                    <span className="prj-metric-label">{metric.label}</span>
                                </div>
                            ))}
                        </div>

                        {/* ALL 9 CASE STUDY POINTS */}
                        <div className="prj-sections">
                            <div className="prj-block">
                                <h4 className="prj-block-title">
                                    <span className="prj-block-index">01</span>
                                    Project Overview
                                </h4>
                                <p className="prj-block-body">{activeProject.overview}</p>
                            </div>

                            <div className="prj-block">
                                <h4 className="prj-block-title">
                                    <span className="prj-block-index">02</span>
                                    Problem Statement
                                </h4>
                                <p className="prj-block-body">{activeProject.problemStatement}</p>
                            </div>

                            <div className="prj-block">
                                <h4 className="prj-block-title">
                                    <span className="prj-block-index">03</span>
                                    Proposed Solution
                                </h4>
                                <p className="prj-block-body">{activeProject.proposedSolution}</p>
                            </div>

                            <div className="prj-block">
                                <h4 className="prj-block-title">
                                    <span className="prj-block-index">04</span>
                                    Architecture &amp; Technology Stack
                                </h4>
                                <ul className="prj-block-list">
                                    {activeProject.architectureStack.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="prj-block">
                                <h4 className="prj-block-title">
                                    <span className="prj-block-index">05</span>
                                    Key Features
                                </h4>
                                <ul className="prj-block-list">
                                    {activeProject.keyFeatures.map((feat) => (
                                        <li key={feat}>{feat}</li>
                                    ))}
                                </ul>
                            </div>

                            <div className="prj-block">
                                <h4 className="prj-block-title">
                                    <span className="prj-block-index">06</span>
                                    Technical Implementation
                                </h4>
                                <p className="prj-block-body">
                                    {activeProject.technicalImplementation}
                                </p>
                            </div>

                            <div className="prj-block">
                                <h4 className="prj-block-title">
                                    <span className="prj-block-index">07</span>
                                    Challenges &amp; Solutions
                                </h4>
                                <div className="prj-challenge-list">
                                    {activeProject.challengesSolutions.map((pair) => (
                                        <div key={pair.challenge} className="prj-challenge-item">
                                            <strong>Challenge: {pair.challenge}</strong>
                                            <span>Solution: {pair.solution}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="prj-block">
                                <h4 className="prj-block-title">
                                    <span className="prj-block-index">08</span>
                                    Results &amp; Learnings
                                </h4>
                                <p className="prj-block-body">{activeProject.resultsLearnings}</p>
                            </div>

                            <div className="prj-block">
                                <h4 className="prj-block-title">
                                    <span className="prj-block-index">09</span>
                                    Project Links &amp; Media
                                </h4>
                                <div className="prj-links-row">
                                    <a
                                        href={activeProject.links.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="prj-link-btn"
                                    >
                                        <FiGithub /> Source Code <FiArrowUpRight />
                                    </a>
                                    <a
                                        href={activeProject.links.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="prj-link-btn"
                                    >
                                        Live / Docs <FiArrowUpRight />
                                    </a>
                                    <span className="prj-media-pill">
                                        <FiLayers /> {activeProject.links.mediaLabel}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </article>
                </div>
            </div>
        </section>
    );
};

export default Projects;
