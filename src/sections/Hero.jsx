
import { motion } from "framer-motion";
import FloatingTechIcons from "../components/FloatingTechIcons";

export default function Hero() {
    return (
        <section className="hero" id="home">

            <FloatingTechIcons />

            <div className="hero-content">

                <motion.p
                    className="hero-eyebrow"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    FULL-STACK DEVELOPER
                    <span>BASED IN INDIA</span>
                </motion.p>

                <div className="hero-heading">
                    <motion.h1
                        initial={{ opacity: 0, y: 70 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.9 }}
                    >
                        I BUILD
                    </motion.h1>

                    <motion.h1
                        initial={{ opacity: 0, y: 70 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.7, duration: 0.9 }}
                    >
                        EXPERIENCES.
                    </motion.h1>

                    <motion.h1
                        className="accent-heading"
                        initial={{ opacity: 0, y: 70 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.9, duration: 0.9 }}
                    >
                        AND SYSTEMS.
                    </motion.h1>
                </div>

                <motion.div
                    className="hero-bottom"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.3 }}
                >
                    <p>
                        Turning ideas into meaningful digital
                        experiences and scalable software.
                    </p>

                    <a href="#projects" data-scroll-to data-scroll-to-duration="1.35">
                        EXPLORE MY WORK <span>↗</span>
                    </a>
                </motion.div>

            </div>

            <div className="hero-index">
                <span>PORTFOLIO — 2026</span>
                <span>01 / 06</span>
            </div>

        </section>
    );
}
