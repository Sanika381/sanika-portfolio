
import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.nav
            className="navbar"
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.7 }}
        >
            <a href="#home" className="nav-logo">
                SANIKA<span>®</span>
            </a>

            <div className="nav-links">
                <a href="#about">ABOUT</a>
                <a href="#experience">EXPERIENCE</a>
                <a href="#projects">PROJECTS</a>
                <a href="#contact">CONTACT</a>
            </div>

            <a
                href="#contact"
                className="nav-availability"
            >
                LET'S TALK ↗
            </a>
        </motion.nav>
    );
}
