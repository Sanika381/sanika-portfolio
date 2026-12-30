
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
    FiArrowUpRight,
    FiGithub,
    FiLinkedin,
    FiMail,
} from "react-icons/fi";
import "./Contact.css";

const CONTACT_EMAIL = "sanika.psurve@gmail.com";

const SOCIAL_LINKS = {
    github: "https://github.com/Sanika381",
    linkedin: "https://www.linkedin.com/",
};

export default function Contact() {
    const sectionRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start 48%", "end end"],
    });

    // Rise smoothly from the bottom right as the section cards complete docking.
    const contactOpacity = useTransform(
        scrollYProgress,
        [0, 0.14, 0.4],
        [0, 0.65, 1]
    );

    const contactY = useTransform(
        scrollYProgress,
        [0, 0.4],
        [150, 0]
    );

    return (
        <section
            className="contact-scroll-section"
            id="contact"
            ref={sectionRef}
        >
            <div className="contact-sticky-stage">
                <div className="contact-stage-header">
                    <span>05 — LET'S CONNECT</span>
                    <span>THE NEXT CHAPTER STARTS HERE</span>
                </div>

                <div className="contact-scene">
                    <motion.div
                        className="contact-final"
                        style={{
                            opacity: contactOpacity,
                            y: contactY,
                        }}
                    >
                        <div className="contact-final-eyebrow">
                            <span className="contact-status-dot" />
                            AVAILABLE FOR GOOD CONVERSATIONS
                        </div>

                        <p className="contact-final-kicker">
                            Have something in mind?
                        </p>

                        <h2>
                            Let's make
                            <br />
                            <span>it happen.</span>
                        </h2>

                        <p className="contact-final-description">
                            Whether it's an interesting project, an opportunity,
                            or just a conversation about technology — my inbox is open.
                        </p>

                        <a
                            className="contact-email-button"
                            href={`mailto:${CONTACT_EMAIL}`}
                        >
                            <FiMail />
                            <span>{CONTACT_EMAIL}</span>
                            <FiArrowUpRight />
                        </a>

                        <div className="contact-socials">
                            <a
                                href={SOCIAL_LINKS.github}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="GitHub"
                            >
                                <FiGithub />
                                GitHub
                            </a>

                            <a
                                href={SOCIAL_LINKS.linkedin}
                                target="_blank"
                                rel="noreferrer"
                                aria-label="LinkedIn"
                            >
                                <FiLinkedin />
                                LinkedIn
                            </a>
                        </div>

                        <div className="contact-final-bottom">
                            <span>SANIKA SURVE · FULL-STACK DEVELOPER</span>
                            <span>THANKS FOR SCROLLING.</span>
                        </div>
                    </motion.div>
                </div>

                <div className="contact-scroll-hint">
                    <span>SCROLL TO CONNECT</span>
                    <span className="contact-scroll-line" />
                </div>
            </div>
        </section>
    );
}
